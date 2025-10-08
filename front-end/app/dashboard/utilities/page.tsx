"use client";

import { useEffect } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { UtilityOverview } from "@/components/utilities/utility-overview";
import { BillsAndPayments } from "@/components/utilities/bills-and-payments";
import { UsageCharts } from "@/components/utilities/usage-charts";
import { UtilityAlerts } from "@/components/utilities/utility-alerts";
import { BillsList } from "@/components/utilities/bills-list";
import { useUtilityStore } from "@/stores/use-utility.store";

export default function UtilitiesPage() {
  const { startPolling, stopPolling } = useUtilityStore();

  // Mock user ID - In production, get from auth context
  const userId = "user123";

  useEffect(() => {
    startPolling(userId);
    return () => stopPolling();
  }, [startPolling, stopPolling]);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold">Utility Management</h1>
          <p className="text-muted-foreground">
            Track your utility usage, manage bills, and monitor consumption
            patterns
          </p>
        </div>

        {/* Overview cards */}
        <UtilityOverview />

        {/* Main grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <UsageCharts />
            <BillsAndPayments />
            <BillsList /> {/* Added from second snippet */}
          </div>
          <div>
            <UtilityAlerts />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
