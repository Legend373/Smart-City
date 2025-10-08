"use client";

import { Calendar, DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PaymentDialog } from "./payment-dialog";
import { useUtilityStore } from "@/stores/use-utility.store";

export function BillsList() {
  const { bills } = useUtilityStore();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "overdue":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getUtilityIcon = (type: string) => {
    // Return appropriate icon based on utility type
    return "⚡"; // Placeholder
  };

  return (
    <div className="space-y-4">
      {bills.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            No bills found. You're all caught up!
          </CardContent>
        </Card>
      ) : (
        bills.map((bill) => (
          <Card key={bill.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">
                    {getUtilityIcon(bill.utilityType)}
                  </div>
                  <div>
                    <CardTitle className="capitalize">
                      {bill.utilityType}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {new Date(bill.billingPeriod.start).toLocaleDateString()}{" "}
                      - {new Date(bill.billingPeriod.end).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <Badge className={getStatusColor(bill.status)}>
                  {bill.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <DollarSign className="h-4 w-4" />
                    <span className="text-2xl font-bold text-foreground">
                      ${bill.amount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>
                      Due: {new Date(bill.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                  {bill.usage && (
                    <p className="text-sm text-muted-foreground">
                      Usage: {bill.usage} {bill.unit}
                    </p>
                  )}
                </div>
                {bill.status === "pending" && <PaymentDialog bill={bill} />}
                {bill.status === "paid" && (
                  <div className="text-sm text-muted-foreground">
                    Paid on {new Date(bill.paidAt!).toLocaleDateString()}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
