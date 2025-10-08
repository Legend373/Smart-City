"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Calendar, MapPin, Users } from "lucide-react";
import { Event } from "@/lib/mock-data";

interface EventCardProps {
  event: Event;
  getStatusColor: (status: string) => string;
  onViewDetails: (event: Event) => void;
  onUpdateStatus: (id: string, status: Event["status"]) => void;
  onDeleteEvent: (id: string) => void;
}

export default function EventCard({
  event,
  getStatusColor,
  onViewDetails,
  onUpdateStatus,
  onDeleteEvent,
}: EventCardProps) {
  return (
    <Card className="bg-background border-border">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg text-foreground">
              {event.title}
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {event.category}
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-card border-border">
              <DropdownMenuLabel className="text-foreground">
                Actions
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-border" />
              <DropdownMenuItem
                onClick={() => onViewDetails(event)}
                className="text-foreground hover:bg-muted"
              >
                View Details
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-border" />
              <DropdownMenuItem
                onClick={() => onUpdateStatus(event.id, "ongoing")}
                className="text-foreground hover:bg-muted"
              >
                Mark Ongoing
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onUpdateStatus(event.id, "completed")}
                className="text-foreground hover:bg-muted"
              >
                Mark Completed
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onUpdateStatus(event.id, "cancelled")}
                className="text-foreground hover:bg-muted"
              >
                Cancel Event
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-border" />
              <DropdownMenuItem
                onClick={() => onDeleteEvent(event.id)}
                className="text-destructive hover:bg-muted"
              >
                Delete Event
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4 text-primary" />
          <span className="text-foreground">{event.startDate}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-primary" />
          <span className="text-foreground">{event.location.venue}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4 text-primary" />
          <span className="text-foreground">{event.attendees} attendees</span>
        </div>
        <div className="flex items-center justify-between pt-2">
          <Badge variant="outline" className={getStatusColor(event.status)}>
            {event.status}
          </Badge>
          {event.isFree && (
            <Badge
              variant="outline"
              className="bg-green-500/20 text-green-500 border-green-500/30"
            >
              Free
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
