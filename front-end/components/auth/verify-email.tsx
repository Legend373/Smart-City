"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, ShieldCheck } from "lucide-react";
import { useAuthStore } from "@/stores/auth.store";

export function VerifyEmailForm() {
  const { verifyOtp } = useAuthStore(); // ✅ We'll add this to the store
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await verifyOtp(formData.email, formData.otp);
      alert("Email verified successfully!");
      window.location.href = "/"; // ✅ Redirect after success
    } catch (error: any) {
      console.error(error);
      alert(error?.message || "Verification failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header */}
      <div className="space-y-2 text-center">
        <h2 className="text-xl font-semibold">Verify your email</h2>
        <p className="text-sm text-muted-foreground">
          Enter the 6-digit code we sent to your email address
        </p>
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email">Email address</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className="pl-10"
            required
          />
        </div>
      </div>

      {/* OTP */}
      <div className="space-y-2">
        <Label htmlFor="otp">Verification Code (OTP)</Label>
        <div className="relative">
          <ShieldCheck className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="otp"
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="Enter 6-digit code"
            value={formData.otp}
            onChange={(e) => handleChange("otp", e.target.value)}
            className="pl-10 tracking-widest text-center font-semibold"
            required
          />
        </div>
      </div>

      {/* Submit */}
      <div className="space-y-4">
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Verifying..." : "Verify Email"}
        </Button>

        <p className="text-sm text-muted-foreground text-center">
          Didn’t receive the code?{" "}
          <a
            href="#"
            className="text-primary hover:underline"
            onClick={(e) => {
              e.preventDefault();
              alert("Resend OTP feature coming soon!");
            }}
          >
            Resend code
          </a>
        </p>
      </div>
    </form>
  );
}
