"use client";

import type React from "react";
import { useState } from "react";
import { CreditCard, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useUtilityStore } from "@/stores/use-utility.store";
import type { Bill } from "@/types/utility.types";
import apiClient from "@/lib/api-client"; // ✅ centralized axios instance
import { CardTitle } from "../ui/card";

interface PaymentDialogProps {
  bill: Bill;
}

export function PaymentDialog({ bill }: PaymentDialogProps) {
  const [open, setOpen] = useState(false);
  const [processing, setProcessing] = useState(false);
  const { payBill } = useUtilityStore();

  // ✅ Chapa payment input fields
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };
  const normalizedPhone = form.phone_number
    .replace(/\s+/g, "") // remove spaces
    .replace(/^\+251/, "0") // replace +251 with 0
    .trim();
  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    try {
      const tx_ref = `smartcity-${Date.now()}`;
      const callback_url = `${window.location.origin}/api/payment/verify`;
      const return_url = `${window.location.origin}/payment-success`;

      const payload = {
        amount: bill.amount.toString(),
        currency: "ETB",
        email: form.email,
        first_name: form.first_name,
        last_name: form.last_name,
        phone_number: normalizedPhone,
        tx_ref,
        callback_url,
        return_url,
        title: `Pay ${bill.utilityType}`,
        description: `Payment of ETB ${bill.amount} for your ${bill.utilityType} service.`,
      };

      const res = await apiClient.post("/initialize", payload);
      console.log(res.data);
      const checkoutUrl = res.data?.checkout_url; // <-- correct path

      if (checkoutUrl) {
        // await payBill(bill.id, {
        //   paymentMethod: "Chapa",
        //   paymentRef: tx_ref,
        // });

        // Redirect to Chapa’s secure checkout page
        window.location.href = checkoutUrl;
      } else {
        alert("Failed to initialize payment. Please try again.");
      }
    } catch (error) {
      console.error("Payment initialization failed:", error);
      alert("Payment failed to initialize. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <CreditCard className="mr-2 h-4 w-4" />
          Pay Now
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Pay with Chapa</DialogTitle>
          <DialogDescription>
            Complete your {bill.utilityType} bill payment securely using Chapa.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Bill Info */}
          <div className="rounded-lg bg-muted p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">
                Utility Type
              </span>
              <span className="font-medium capitalize">{bill.utilityType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Amount Due</span>
              <span className="text-2xl font-bold">
                ETB {bill.amount.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Due Date</span>
              <span className="font-medium">
                {new Date(bill.dueDate).toLocaleDateString()}
              </span>
            </div>
          </div>

          {/* Chapa Payment Form */}
          <form onSubmit={handlePayment} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="first_name">First Name</Label>
              <Input
                id="first_name"
                placeholder="Bilen"
                value={form.first_name}
                onChange={handleChange}
                required
                disabled={processing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="last_name">Last Name</Label>
              <Input
                id="last_name"
                placeholder="Gizachew"
                value={form.last_name}
                onChange={handleChange}
                required
                disabled={processing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="bilen@example.com"
                value={form.email}
                onChange={handleChange}
                required
                disabled={processing}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone_number">Phone Number</Label>
              <Input
                id="phone_number"
                type="tel"
                placeholder="0912345678"
                value={form.phone_number}
                onChange={handleChange}
                title="Phone number must be in 09xxxxxxxx or 07xxxxxxxx format"
                required
                disabled={processing}
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={processing}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={processing}>
                {processing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  `Pay ETB ${bill.amount.toFixed(2)}`
                )}
              </Button>
            </div>
          </form>

          <p className="text-xs text-muted-foreground text-center">
            Powered by Chapa — Secure Payments for Ethiopia 🇪🇹
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
