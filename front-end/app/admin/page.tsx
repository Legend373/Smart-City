"use client";
import { useEffect } from "react";
import { useAuthStore } from "@/stores/auth.store"; // <-- your Zustand store
import { AdminLayout } from "../../components/analytics/AdminLayout";
import SummaryCards from "../../components/analytics/SummaryCards";
import UserGrowthChart from "../../components/analytics/UserGrowthChart";
import ReportsByCategoryChart from "../../components/analytics/ReportsByCategoryChart";
import EventAttendanceChart from "../../components/analytics/EventAttendanceChart";
import TransportUsageChart from "../../components/analytics/TransportUsageChart";
import UtilityConsumptionChart from "../../components/analytics/UtilityConsumptionChart";
import TopEvents from "../../components/analytics/TopEvents";
import ActiveUsers from "../../components/analytics/ActiveUsers";
import SystemHealth from "../../components/analytics/SystemHealth";
import "../globals.css";

export default function AdminPage() {
  const { user, loading, initialize } = useAuthStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Welcome section */}
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold text-balance">
            Welcome back, {user?.name || "Admin"}
          </h1>
          <p className="text-muted-foreground text-balance">
            Manage the city services and monitor analytics from the admin panel.
          </p>
        </div>

        {/* Summary / key stats cards */}
        <SummaryCards />

        {/* Main analytics grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <UserGrowthChart />
            <ReportsByCategoryChart />
            <EventAttendanceChart />
            <TransportUsageChart />
            <UtilityConsumptionChart />
          </div>

          <div className="space-y-6">
            <TopEvents />
            <ActiveUsers />
            <SystemHealth />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
