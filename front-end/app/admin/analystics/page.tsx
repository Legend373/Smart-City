"use client";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import SummaryCards from "@/components/analytics/SummaryCards";
// Ensure the file exists at the specified path or update the import path if necessary
import UserGrowthChart from "@/components/analytics/UserGrowthChart";
import ReportsByCategoryChart from "@/components/analytics/ReportsByCategoryChart";
import EventAttendanceChart from "@/components/analytics/EventAttendanceChart";
import TransportUsageChart from "@/components/analytics/TransportUsageChart";
import UtilityConsumptionChart from "@/components/analytics/UtilityConsumptionChart";
import TopEvents from "@/components/analytics/TopEvents";
import ActiveUsers from "@/components/analytics/ActiveUsers";
import SystemHealth from "@/components/analytics/SystemHealth";

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("6m");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Analytics Dashboard
          </h1>
          <p className="text-muted-foreground">
            Comprehensive insights and statistics
          </p>
        </div>
        <Tabs value={timeRange} onValueChange={setTimeRange}>
          <TabsList className="bg-muted">
            {["1m", "3m", "6m", "1y"].map((range) => (
              <TabsTrigger
                key={range}
                value={range}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {range.toUpperCase()}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <SummaryCards />

      <div className="grid gap-6 md:grid-cols-2">
        <UserGrowthChart />
        <ReportsByCategoryChart />
        <EventAttendanceChart />
        <TransportUsageChart />
      </div>

      <UtilityConsumptionChart />

      <div className="grid gap-6 md:grid-cols-3">
        <TopEvents />
        <ActiveUsers />
        <SystemHealth />
      </div>
    </div>
  );
}
