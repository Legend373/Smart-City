"use client";
import { useEffect } from "react";
import { useAuthStore } from "@/stores/auth.store"; // <-- your Zustand store
import { DashboardLayout } from "../../components/dashboard/dashboard-layout";
import { AIAssistant } from "../../components/dashboard/ai-assistant";
import { ServiceCards } from "../../components/dashboard/service-cards";
import { QuickStats } from "../../components/dashboard/quick-stats";
import "../globals.css";

export default function DashboardPage() {
  const { user, loading, initialize } = useAuthStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold text-balance">
            Welcome back, {user?.name}
          </h1>
          <p className="text-muted-foreground text-balance">
            Your personalized city services dashboard. Ask me anything or
            explore your services below.
          </p>
        </div>

        <QuickStats />

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <AIAssistant />
          </div>
          <div className="space-y-6">
            <ServiceCards />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
