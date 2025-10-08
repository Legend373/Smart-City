"use client";

import { useEffect, useState } from "react";
import { Train, Bus, TramFront } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAdminTransportStore } from "@/stores/use-admin-transport-store";
import type { TransportRoute, Schedule } from "@/types/transport.types";
import SummaryCard from "@/components/admin-transport/SummaryCards";
import TransportTabs from "@/components/admin-transport/TransportTabs";
import TransportTable from "@/components/admin-transport/TransportTable";
import ServiceAlerts from "@/components/admin-transport/ServiceAlerts";
import AddRouteDialog from "@/components/admin-transport/AddRouteDialog";
import RouteDetailsDialog from "@/components/admin-transport/RouteDetailsDialog";
import { AdminLayout } from "@/components/analytics/AdminLayout";

export default function TransportPage() {
  const {
    routes,
    loading,
    fetchRoutes,
    createRoute,
    updateRoute,
    deleteRoute,
    updateRouteStatus,
    addAlert,
    clearAlerts,
    addSchedule,
    deleteSchedule,
  } = useAdminTransportStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<TransportRoute | null>(
    null
  );
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [newRoute, setNewRoute] = useState<Partial<TransportRoute>>({
    routeId: "",
    routeName: "",
    type: "bus",
  });

  useEffect(() => {
    fetchRoutes();

    const interval = setInterval(() => {
      fetchRoutes();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchRoutes]);

  const filteredRoutes = routes.filter((route) => {
    const matchesSearch =
      route.routeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      route.routeId.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === "all") return matchesSearch;
    return matchesSearch && route.type === activeTab;
  });

  const handleUpdateStatus = async (
    id: string,
    status: TransportRoute["status"]
  ) => {
    await updateRouteStatus(id, status);
  };

  const handleAddAlert = async (id: string) => {
    await addAlert(id, "Service alert added");
  };

  const handleClearAlerts = async (id: string) => {
    await clearAlerts(id);
  };

  const handleEdit = (route: TransportRoute) => {
    setSelectedRoute(route);
    setNewRoute(route);
    setIsAddDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this route?")) {
      await deleteRoute(id);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-500 border-green-500/30";
      case "delayed":
        return "bg-yellow-500/20 text-yellow-500 border-yellow-500/30";
      case "suspended":
        return "bg-red-500/20 text-red-500 border-red-500/30";
      default:
        return "";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "subway":
        return <Train className="h-4 w-4" />;
      case "bus":
        return <Bus className="h-4 w-4" />;
      case "commuter_rail":
      case "train":
        return <TramFront className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const totalAlerts = routes.reduce((sum, r) => sum + r.alerts, 0);
  const activeRoutes = routes.filter((r) => r.status === "active").length;
  const delayedRoutes = routes.filter((r) => r.status === "delayed").length;

  const handleAddRoute = async () => {
    try {
      if (selectedRoute?.id) {
        await updateRoute(selectedRoute.id, newRoute);
      } else {
        await createRoute({
          ...newRoute,
          status: "active",
          alerts: 0,
          favorites: 0,
        });
      }
      setIsAddDialogOpen(false);
      setNewRoute({ routeId: "", routeName: "", type: "bus" });
      setSelectedRoute(null);
    } catch (error) {
      console.error("Failed to save route:", error);
    }
  };

  const handleOpenSchedules = (route: TransportRoute) => {
    setSelectedRoute(route);
    setIsDetailsDialogOpen(true);
  };

  const handleAddSchedule = async (
    routeId: string,
    schedule: Omit<Schedule, "id">
  ) => {
    await addSchedule(routeId, schedule);
  };

  const handleDeleteSchedule = async (routeId: string, scheduleId: string) => {
    await deleteSchedule(routeId, scheduleId);
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold text-foreground">
            Transport Management
          </h1>
          <p className="text-muted-foreground">
            Monitor and manage public transportation routes
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-6 md:grid-cols-4">
          <SummaryCard title="Total Routes" value={routes.length} />
          <SummaryCard
            title="Active"
            value={activeRoutes}
            colorClass="text-green-500"
          />
          <SummaryCard
            title="Delayed"
            value={delayedRoutes}
            colorClass="text-yellow-500"
          />
          <SummaryCard
            title="Active Alerts"
            value={totalAlerts}
            colorClass="text-red-500"
          />
        </div>

        {/* Tabs & Search */}
        <div className="flex justify-between items-center">
          <TransportTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          <Button onClick={() => setIsAddDialogOpen(true)}>Add Route</Button>
        </div>

        {/* Transport Table */}
        <TransportTable
          routes={filteredRoutes}
          handleUpdateStatus={handleUpdateStatus}
          handleAddAlert={handleAddAlert}
          handleClearAlerts={handleClearAlerts}
          getStatusColor={getStatusColor}
          getTypeIcon={getTypeIcon}
          onOpenSchedules={handleOpenSchedules}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* Service Alerts */}
        <ServiceAlerts routes={routes} getStatusColor={getStatusColor} />

        {/* Dialogs */}
        <AddRouteDialog
          isOpen={isAddDialogOpen}
          onOpenChange={setIsAddDialogOpen}
          newRoute={newRoute}
          setNewRoute={setNewRoute}
          handleAddRoute={handleAddRoute}
        />

        <RouteDetailsDialog
          route={selectedRoute}
          isOpen={isDetailsDialogOpen}
          onOpenChange={setIsDetailsDialogOpen}
          onAddSchedule={handleAddSchedule}
          onDeleteSchedule={handleDeleteSchedule}
        />
      </div>
    </AdminLayout>
  );
}
