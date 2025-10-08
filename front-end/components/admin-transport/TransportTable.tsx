"use client";

import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, AlertTriangle, Heart, Calendar } from "lucide-react";
import type { TransportRoute } from "@/types/transport.types";
import type { JSX } from "react"; // Declared JSX here to fix the lint error

interface TransportTableProps {
  routes?: TransportRoute[];
  handleUpdateStatus: (id: string, status: TransportRoute["status"]) => void;
  handleAddAlert: (id: string) => void;
  handleClearAlerts: (id: string) => void;
  getStatusColor: (status: string) => string;
  getTypeIcon: (type: string) => JSX.Element | null;
  onOpenSchedules: (route: TransportRoute) => void;
  onEdit: (route: TransportRoute) => void;
  onDelete: (id: string) => void;
}

export default function TransportTable({
  routes = [],
  handleUpdateStatus,
  handleAddAlert,
  handleClearAlerts,
  getStatusColor,
  getTypeIcon,
  onOpenSchedules,
  onEdit,
  onDelete,
}: TransportTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border hover:bg-muted/50">
          <TableHead className="text-muted-foreground">Route</TableHead>
          <TableHead className="text-muted-foreground">Type</TableHead>
          <TableHead className="text-muted-foreground">Status</TableHead>
          <TableHead className="text-muted-foreground">Alerts</TableHead>
          <TableHead className="text-muted-foreground">Schedules</TableHead>
          <TableHead className="text-muted-foreground">Favorites</TableHead>
          <TableHead className="text-right text-muted-foreground">
            Actions
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {routes.map((route) => (
          <TableRow key={route.id} className="border-border hover:bg-muted/50">
            <TableCell>
              <p className="font-medium text-foreground">{route.routeName}</p>
              <p className="text-sm text-muted-foreground">{route.routeId}</p>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <div className="text-primary">{getTypeIcon(route.type)}</div>
                <span className="capitalize">
                  {route.type.replace("_", " ")}
                </span>
              </div>
            </TableCell>
            <TableCell>
              <Badge variant="outline" className={getStatusColor(route.status)}>
                {route.status}
              </Badge>
            </TableCell>
            <TableCell>
              {route.alerts > 0 ? (
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                  <span className="text-red-500 font-medium">
                    {route.alerts}
                  </span>
                </div>
              ) : (
                <span className="text-muted-foreground">None</span>
              )}
            </TableCell>
            <TableCell>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onOpenSchedules(route)}
              >
                <Calendar className="h-4 w-4 mr-2" />
                {route.schedules?.length || 0}
              </Button>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-primary" />
                <span>{route.favorites || 0}</span>
              </div>
            </TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="bg-card border-border"
                >
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => onEdit(route)}>
                    Edit Route
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onDelete(route.id)}
                    className="text-red-600"
                  >
                    Delete Route
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => handleUpdateStatus(route.id, "active")}
                  >
                    Mark Active
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleUpdateStatus(route.id, "delayed")}
                  >
                    Mark Delayed
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleUpdateStatus(route.id, "suspended")}
                  >
                    Suspend Route
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => handleAddAlert(route.id)}>
                    Add Alert
                  </DropdownMenuItem>
                  {route.alerts > 0 && (
                    <DropdownMenuItem
                      onClick={() => handleClearAlerts(route.id)}
                    >
                      Clear Alerts
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
