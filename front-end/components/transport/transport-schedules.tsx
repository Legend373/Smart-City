"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, RefreshCw } from "lucide-react";
import { useTransportStore } from "@/stores/use-transport.store"; // <-- zustand store

// --- Mock schedule data (kept as-is)
const mockSchedules = [
  {
    route: "Route 42",
    destination: "Downtown Hub",
    times: ["2:15 PM", "2:30 PM", "2:45 PM", "3:00 PM"],
    status: "On Time",
    statusColor: "bg-green-500",
  },
  {
    route: "Route 15",
    destination: "University District",
    times: ["2:18 PM", "2:33 PM", "2:48 PM", "3:03 PM"],
    status: "Delayed 3 min",
    statusColor: "bg-yellow-500",
  },
  {
    route: "Blue Line",
    destination: "Airport Terminal",
    times: ["2:20 PM", "2:35 PM", "2:50 PM", "3:05 PM"],
    status: "On Time",
    statusColor: "bg-green-500",
  },
  {
    route: "Route 8",
    destination: "Shopping Center",
    times: ["2:25 PM", "2:40 PM", "2:55 PM", "3:10 PM"],
    status: "Service Alert",
    statusColor: "bg-red-500",
  },
];

export function TransportSchedules() {
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { routes, loading, error, fetchRoutes } = useTransportStore();

  useEffect(() => {
    fetchRoutes();
  }, [fetchRoutes]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchRoutes();
    setLastUpdated(new Date());
    setIsRefreshing(false);
  };

  // merge mock + fetched routes
  const combinedSchedules = [
    ...mockSchedules,
    ...routes.map((r) => ({
      route: r.routeName,
      destination: r.stopName || "Unknown",
      times: r.schedules?.flatMap((s) => s.times) || [],
      status: r.status || "active",
      statusColor:
        r.status === "active"
          ? "bg-green-500"
          : r.status === "delayed"
          ? "bg-yellow-500"
          : "bg-red-500",
    })),
  ];

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold">Live Schedules</h2>
          <p className="text-sm text-muted-foreground">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          disabled={isRefreshing}
        >
          <RefreshCw
            className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      {loading && (
        <p className="text-sm text-muted-foreground">Loading schedules...</p>
      )}
      {error && <p className="text-sm text-red-500">⚠ {error}</p>}

      <div className="space-y-4">
        {combinedSchedules.map((schedule, index) => (
          <Card key={index} className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-primary font-semibold text-sm">
                    {schedule.route.includes("Route")
                      ? schedule.route.split(" ")[1]
                      : schedule.route.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="font-medium">{schedule.route}</h3>
                  <p className="text-sm text-muted-foreground flex items-center">
                    <MapPin className="h-3 w-3 mr-1" />
                    {schedule.destination}
                  </p>
                </div>
              </div>
              <Badge
                variant="secondary"
                className={`${schedule.statusColor} text-white`}
              >
                {schedule.status}
              </Badge>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {schedule.times.length > 0 ? (
                schedule.times.map((time, timeIndex) => (
                  <div
                    key={timeIndex}
                    className={`text-center p-2 rounded-lg ${
                      timeIndex === 0
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    <Clock className="h-3 w-3 mx-auto mb-1" />
                    <span className="text-sm font-medium">{time}</span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground col-span-4 text-center">
                  No times available
                </p>
              )}
            </div>
          </Card>
        ))}
      </div>
    </Card>
  );
}
