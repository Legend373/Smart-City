"use client";

import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/analytics/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MoreHorizontal, RefreshCw } from "lucide-react";
import { useCivicStore } from "@/stores/use-civic.store";
import type { CivicReport } from "@/services/civic.service";

export default function AdminCivicReportsPage() {
  const {
    reports,
    loading,
    stats,
    fetchAllReports,
    fetchReportStats,
    updateReportStatus,
    deleteReport,
  } = useCivicStore();
  const [selectedReport, setSelectedReport] = useState<CivicReport | null>(
    null
  );
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [newStatus, setNewStatus] = useState("");
  const [adminNotes, setAdminNotes] = useState("");

  useEffect(() => {
    fetchAllReports();
    fetchReportStats();

    // Poll for updates every 30 seconds
    const interval = setInterval(() => {
      fetchAllReports();
      fetchReportStats();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleStatusUpdate = async () => {
    if (!selectedReport) return;

    try {
      await updateReportStatus(selectedReport.id, newStatus, adminNotes);
      setStatusDialogOpen(false);
      setSelectedReport(null);
      setAdminNotes("");
    } catch (error) {
      alert("Failed to update status");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this report?")) return;

    try {
      await deleteReport(id);
    } catch (error) {
      alert("Failed to delete report");
    }
  };

  const openStatusDialog = (report: CivicReport, status: string) => {
    setSelectedReport(report);
    setNewStatus(status);
    setStatusDialogOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "border-yellow-500 text-yellow-700";
      case "in-progress":
        return "border-blue-500 text-blue-700";
      case "resolved":
        return "border-green-500 text-green-700";
      case "closed":
        return "border-gray-500 text-gray-700";
      case "rejected":
        return "border-red-500 text-red-700";
      default:
        return "border-gray-500 text-gray-700";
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
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Civic Reports Management</h1>
            <p className="text-muted-foreground">
              Manage and respond to community reports
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              fetchAllReports();
              fetchReportStats();
            }}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Statistics Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-4">
              <div className="text-sm text-muted-foreground">Total Reports</div>
              <div className="text-2xl font-bold">{stats.total}</div>
            </Card>
            <Card className="p-4">
              <div className="text-sm text-muted-foreground">Pending</div>
              <div className="text-2xl font-bold text-yellow-600">
                {stats.pending}
              </div>
            </Card>
            <Card className="p-4">
              <div className="text-sm text-muted-foreground">In Progress</div>
              <div className="text-2xl font-bold text-blue-600">
                {stats.inProgress}
              </div>
            </Card>
            <Card className="p-4">
              <div className="text-sm text-muted-foreground">Resolved</div>
              <div className="text-2xl font-bold text-green-600">
                {stats.resolved}
              </div>
            </Card>
          </div>
        )}

        {/* Reports Table */}
        <Card className="p-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Reporter</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading && reports.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center">
                    Loading reports...
                  </TableCell>
                </TableRow>
              ) : reports.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center">
                    No reports found
                  </TableCell>
                </TableRow>
              ) : (
                reports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell className="font-medium">
                      {report.title}
                    </TableCell>
                    <TableCell>{report.category}</TableCell>
                    <TableCell>{report.userName}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getPriorityColor(report.priority)}
                      >
                        {report.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getStatusColor(report.status)}
                      >
                        {report.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {new Date(report.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() =>
                              openStatusDialog(report, "in-progress")
                            }
                          >
                            Mark In Progress
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => openStatusDialog(report, "resolved")}
                          >
                            Mark Resolved
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => openStatusDialog(report, "closed")}
                          >
                            Close Report
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => openStatusDialog(report, "rejected")}
                          >
                            Reject Report
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => handleDelete(report.id)}
                            className="text-destructive"
                          >
                            Delete Report
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>

        {/* Status Update Dialog */}
        <Dialog open={statusDialogOpen} onOpenChange={setStatusDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Update Report Status</DialogTitle>
              <DialogDescription>
                Update the status of this report and add admin notes
              </DialogDescription>
            </DialogHeader>
            {selectedReport && (
              <div className="space-y-4">
                <div>
                  <Label>Report</Label>
                  <p className="text-sm font-medium">{selectedReport.title}</p>
                </div>
                <div>
                  <Label>New Status</Label>
                  <Badge
                    variant="outline"
                    className={getStatusColor(newStatus)}
                  >
                    {newStatus}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="admin-notes">Admin Notes (Optional)</Label>
                  <Textarea
                    id="admin-notes"
                    placeholder="Add notes about this status update..."
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    rows={3}
                  />
                </div>
              </div>
            )}
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setStatusDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={handleStatusUpdate}>Update Status</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
