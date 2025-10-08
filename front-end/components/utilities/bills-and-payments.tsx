"use client";

import type React from "react";
import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, DollarSign, Download, CreditCard } from "lucide-react";
import { useUtilityStore } from "@/stores/use-utility.store";
import { PaymentDialog } from "./payment-dialog";

// Mock bills (used as fallback/loading UI)
const mockBills = [
  {
    id: 1,
    utility: "Electricity",
    amount: 127.5,
    dueDate: "2024-03-15",
    status: "pending",
    period: "Feb 2024",
    userEmail: "user@example.com",
  },
  {
    id: 2,
    utility: "Water",
    amount: 45.2,
    dueDate: "2024-03-18",
    status: "pending",
    period: "Feb 2024",
    userEmail: "user@example.com",
  },
];

const mockPaymentHistory = [
  {
    id: 1,
    utility: "Electricity",
    amount: 135.2,
    date: "2024-02-15",
    status: "paid",
  },
];

interface BillsAndPaymentsProps {
  userId: string;       // currently signed-in user ID
  userEmail: string;    // currently signed-in user email
}

export function BillsAndPayments({ userId, userEmail }: BillsAndPaymentsProps) {
  const { bills, fetchUserBills } = useUtilityStore();

  useEffect(() => {
    if (userId) {
      fetchUserBills(userId); // fetch only the signed-in user's bills
    }
  }, [userId, fetchUserBills]);

  // Filter bills that belong to signed-in email
  const userBills = bills.length
    ? bills.filter((b) => b.userEmail === userEmail)
    : mockBills;

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Current Bills</h2>
          <Button>
            <CreditCard className="h-4 w-4 mr-2" />
            Pay All Bills
          </Button>
        </div>

        <div className="space-y-4">
          {userBills.map((bill) => (
            <div
              key={bill.id}
              className="flex items-center justify-between p-4 border border-border rounded-lg"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <DollarSign className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">{bill.utilityType || bill.utility}</h3>
                  <p className="text-sm text-muted-foreground">
                    {bill.billingPeriod?.start
                      ? new Date(bill.billingPeriod.start).toLocaleDateString("en-US", {
                          month: "short",
                          year: "numeric",
                        })
                      : bill.period}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="font-semibold">${bill.amount.toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    Due{" "}
                    {bill.dueDate
                      ? new Date(bill.dueDate).toLocaleDateString()
                      : "N/A"}
                  </p>
                </div>

                <Badge
                  variant={bill.status === "autopay" ? "default" : "secondary"}
                >
                  {bill.status === "autopay" ? "Auto Pay" : "Pending"}
                </Badge>

                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                  {bill.status === "pending" && <PaymentDialog bill={bill} />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-6">Payment History</h2>

        <div className="space-y-3">
          {mockPaymentHistory.map((payment) => (
            <div
              key={payment.id}
              className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <DollarSign className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">{payment.utility}</p>
                  <p className="text-xs text-muted-foreground">{payment.date}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <span className="font-medium">${payment.amount.toFixed(2)}</span>
                <Badge
                  variant="outline"
                  className="border-green-500 text-green-600"
                >
                  Paid
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
