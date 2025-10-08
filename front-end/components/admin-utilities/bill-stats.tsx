"use client";

import { DollarSign, FileText, CheckCircle, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useUtilityStore } from "@/stores/use-utility.store";

export function BillStats() {
  const { stats } = useUtilityStore();

  if (!stats) return null;

  const statsData = [
    {
      title: "Total Bills",
      value: stats.totalBills,
      icon: FileText,
      color: "text-blue-600",
    },
    {
      title: "Pending Bills",
      value: stats.pendingBills,
      icon: AlertTriangle,
      color: "text-yellow-600",
    },
    {
      title: "Paid Bills",
      value: stats.paidBills,
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      title: "Total Amount",
      value: `$${stats.totalAmount.toFixed(2)}`,
      icon: DollarSign,
      color: "text-purple-600",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statsData.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
