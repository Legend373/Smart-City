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
import { Event } from "@/lib/mock-data";

interface EventDetailDialogProps {
  event: Event | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  getStatusColor: (status: string) => string;
}

export default function EventDetailDialog({
  event,
  isOpen,
  onOpenChange,
  getStatusColor,
}: EventDetailDialogProps) {
  if (!event) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-border max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-foreground">Event Details</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            View event information
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-muted-foreground">Title</Label>
            <p className="text-foreground font-medium text-lg">{event.title}</p>
          </div>
          <div className="space-y-2">
            <Label className="text-muted-foreground">Description</Label>
            <p className="text-foreground">{event.description}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-muted-foreground">Category</Label>
              <p className="text-foreground">{event.category}</p>
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">Status</Label>
              <Badge variant="outline" className={getStatusColor(event.status)}>
                {event.status}
              </Badge>
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-muted-foreground">Location</Label>
            <div className="rounded-lg border border-border bg-background p-3">
              <p className="text-foreground font-medium">
                {event.location.venue}
              </p>
              <p className="text-muted-foreground text-sm">
                {event.location.address}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-muted-foreground">Start Date</Label>
              <p className="text-foreground">{event.startDate}</p>
            </div>
            <div className="space-y-2">
              <Label className="text-muted-foreground">End Date</Label>
              <p className="text-foreground">{event.endDate}</p>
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
