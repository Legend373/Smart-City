"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { TransportRoute } from "@/types/transport.types";
import ScheduleManagement from "./ScheduleManagement";
import type { Schedule } from "@/types/transport.types";

interface RouteDetailsDialogProps {
  route: TransportRoute | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onAddSchedule: (routeId: string, schedule: Omit<Schedule, "id">) => void;
  onDeleteSchedule: (routeId: string, scheduleId: string) => void;
}

export default function RouteDetailsDialog({
  route,
  isOpen,
  onOpenChange,
  onAddSchedule,
  onDeleteSchedule,
}: RouteDetailsDialogProps) {
  if (!route) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {route.routeName} ({route.routeId})
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-4">
          <ScheduleManagement
            route={route}
            onAddSchedule={(schedule) => onAddSchedule(route.id, schedule)}
            onDeleteSchedule={(scheduleId) =>
              onDeleteSchedule(route.id, scheduleId)
            }
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
