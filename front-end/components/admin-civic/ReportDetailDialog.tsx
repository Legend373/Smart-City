"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import { CivicReport } from "@/lib/mock-data";

interface ReportDetailDialogProps {
  report: CivicReport | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  getStatusColor: (status: string) => string;
  getPriorityColor: (priority: string) => string;
}

export default function ReportDetailDialog({
  report,
  isOpen,
  onOpenChange,
  getStatusColor,
  getPriorityColor,
}: ReportDetailDialogProps) {
  if (!report) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-border max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-foreground">Report Details</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            View and manage civic report information
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-muted-foreground">Title</Label>
              <p className="text-foreground font-medium">{report.title}</p>
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">Category</Label>
              <p className="text-foreground font-medium">{report.category}</p>
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-muted-foreground">Description</Label>
            <p className="text-foreground">{report.description}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-muted-foreground">Reporter</Label>
              <p className="text-foreground">{report.userName}</p>
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">Priority</Label>
              <Badge
                variant="outline"
                className={getPriorityColor(report.priority)}
              >
                {report.priority}
              </Badge>
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-muted-foreground">Location</Label>
            <div className="flex items-start gap-2 rounded-lg border border-border bg-background p-3">
              <MapPin className="h-4 w-4 text-primary mt-0.5" />
              <div>
                <p className="text-foreground text-sm">
                  {report.location.address}
                </p>
                <p className="text-muted-foreground text-xs">
                  {report.location.latitude}, {report.location.longitude}
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-muted-foreground">Status</Label>
              <Badge
                variant="outline"
                className={getStatusColor(report.status)}
              >
                {report.status}
              </Badge>
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">Created</Label>
              <p className="text-foreground text-sm">{report.createdAt}</p>
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">Updated</Label>
              <p className="text-foreground text-sm">{report.updatedAt}</p>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="border-border"
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
