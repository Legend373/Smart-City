"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Clock } from "lucide-react";
import type { TransportRoute, Schedule } from "@/types/transport.types";
import AddScheduleDialog from "./AddScheduleDialog";
import { useState } from "react";

interface ScheduleManagementProps {
  route: TransportRoute;
  onAddSchedule: (schedule: Omit<Schedule, "id">) => void;
  onDeleteSchedule: (scheduleId: string) => void;
}

export default function ScheduleManagement({
  route,
  onAddSchedule,
  onDeleteSchedule,
}: ScheduleManagementProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  return (
    <>
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Schedules</CardTitle>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsAddDialogOpen(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Schedule
          </Button>
        </CardHeader>
        <CardContent>
          {!route.schedules || route.schedules.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No schedules added yet
            </p>
          ) : (
            <div className="space-y-3">
              {route.schedules.map((schedule) => (
                <div
                  key={schedule.id}
                  className="flex items-start justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-medium">{schedule.day}</h4>
                      <Badge
                        variant={schedule.isActive ? "default" : "secondary"}
                      >
                        {schedule.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {schedule.times.map((time, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-background rounded text-sm"
                        >
                          <Clock className="h-3 w-3" />
                          {time}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDeleteSchedule(schedule.id!)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <AddScheduleDialog
        isOpen={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAddSchedule={onAddSchedule}
      />
    </>
  );
}
