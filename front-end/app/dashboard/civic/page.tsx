"use client";

import { useEffect } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { ReportIssue } from "@/components/civic/report-issue";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock } from "lucide-react";
import { useCivicStore } from "@/stores/use-civic.store";

export default function CivicPage() {
  const { reports, loading, fetchUserReports } = useCivicStore();

  useEffect(() => {
    // Replace with actual user ID from auth
    fetchUserReports("user-123");

    // Poll for updates every 30 seconds
    const interval = setInterval(() => {
      fetchUserReports("user-123");
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500 text-white";
      case "in-progress":
        return "bg-blue-500 text-white";
      case "resolved":
        return "bg-green-500 text-white";
      case "closed":
        return "bg-gray-500 text-white";
      case "rejected":
        return "bg-red-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low":
        return "border-green-500 text-green-700";
      case "medium":
        return "border-yellow-500 text-yellow-700";
      case "high":
        return "border-orange-500 text-orange-700";
      case "urgent":
        return "border-red-500 text-red-700";
      default:
        return "border-gray-500 text-gray-700";
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold">Civic Reporting</h1>
          <p className="text-muted-foreground">
            Report local issues, track progress, and help improve your community
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ReportIssue />
          </div>

          <div>
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">My Reports</h2>
              {loading && reports.length === 0 ? (
                <p className="text-sm text-muted-foreground">Loading...</p>
              ) : reports.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No reports yet. Submit your first report!
                </p>
              ) : (
                <div className="space-y-4">
                  {reports.slice(0, 5).map((report) => (
                    <Card
                      key={report.id}
                      className="p-4 border-l-4 border-l-primary"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between">
                          <h3 className="font-medium text-sm">
                            {report.title}
                          </h3>
                          <Badge className={getStatusColor(report.status)}>
                            {report.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {report.description}
                        </p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {report.location.address}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {new Date(report.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        {report.images && report.images.length > 0 && (
                          <div className="flex gap-2 mt-2">
                            {report.images.slice(0, 3).map((img, idx) => (
                              <div
                                key={idx}
                                className="w-16 h-16 bg-muted rounded overflow-hidden"
                              >
                                <img
                                  src={img || "/placeholder.svg"}
                                  alt={`Report ${idx + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
