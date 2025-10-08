"use client";

import { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { mockUtilities, type Utility } from "@/lib/mock-data";

import UtilityStats from "@/components/admin-utilities/UtilityStats";
import UtilityTypeCards from "@/components/admin-utilities/UtilityTypeCards";
import UtilityTable from "@/components/admin-utilities/UtilityTable";
import ActiveAlerts from "@/components/admin-utilities/ActiveAlerts";

import { AdminLayout } from "@/components/analytics/AdminLayout";
import { CSVUploadDialog } from "@/components/admin-utilities/csv-upload-dialog";
import { BillStats } from "@/components/admin-utilities/bill-stats";
import { BillsTable } from "@/components/admin-utilities/bills-table";
import { useUtilityStore } from "@/stores/use-utility.store";

export default function AdminUtilitiesPage() {
  const { startPolling, stopPolling } = useUtilityStore();

  const [utilities, setUtilities] = useState<Utility[]>(mockUtilities);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    startPolling();
    return () => stopPolling();
  }, [startPolling, stopPolling]);

  // Filtering logic
  const filteredUtilities = utilities.filter((u) => {
    const matchesSearch =
      u.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.accountNumber.toLowerCase().includes(searchQuery.toLowerCase());
    return activeTab === "all"
      ? matchesSearch
      : matchesSearch && u.utilityType === activeTab;
  });

  // Handlers
  const handleToggleStatus = (id: string) =>
    setUtilities(
      utilities.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "active" ? "inactive" : "active" }
          : u
      )
    );

  const handleToggleAlerts = (id: string) =>
    setUtilities(
      utilities.map((u) => (u.id === id ? { ...u, alerts: !u.alerts } : u))
    );

  const handleDeleteUtility = (id: string) =>
    setUtilities(utilities.filter((u) => u.id !== id));

  const typeCounts = {
    all: utilities.length,
    electricity: utilities.filter((u) => u.utilityType === "electricity")
      .length,
    water: utilities.filter((u) => u.utilityType === "water").length,
    gas: utilities.filter((u) => u.utilityType === "gas").length,
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Utilities Management
            </h1>
            <p className="text-muted-foreground">
              Monitor and manage utility accounts, bills, and alerts
            </p>
          </div>
          <CSVUploadDialog />
        </div>

        {/* Utility stats */}
        <UtilityStats
          total={typeCounts.all}
          active={utilities.filter((u) => u.status === "active").length}
          alerts={utilities.filter((u) => u.alerts).length}
          providers={new Set(utilities.map((u) => u.provider)).size}
        />

        <UtilityTypeCards
          electricity={typeCounts.electricity}
          water={typeCounts.water}
          gas={typeCounts.gas}
        />

        {/* Utility accounts section */}
        <div className="bg-card border-border p-4 rounded-xl space-y-4">
          <div className="flex items-center justify-between mb-4">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="bg-muted">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="electricity">Electricity</TabsTrigger>
                <TabsTrigger value="water">Water</TabsTrigger>
                <TabsTrigger value="gas">Gas</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search accounts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background border-border"
              />
            </div>
          </div>

          <UtilityTable
            utilities={filteredUtilities}
            onToggleStatus={handleToggleStatus}
            onToggleAlerts={handleToggleAlerts}
            onDelete={handleDeleteUtility}
          />
        </div>

        {/* Alerts */}
        <ActiveAlerts
          utilities={utilities}
          onToggleAlerts={handleToggleAlerts}
        />

        {/* Bills section */}
        <div className="space-y-6">
          <BillStats />
          <div>
            <h2 className="text-xl font-semibold">All Bills</h2>
            <BillsTable />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
