"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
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
import {
  MoreHorizontal,
  Bell,
  BellOff,
  Zap,
  Droplet,
  Flame,
} from "lucide-react";
import { type Utility } from "@/lib/mock-data";

interface UtilityTableProps {
  utilities: Utility[];
  onToggleStatus: (id: string) => void;
  onToggleAlerts: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function UtilityTable({
  utilities,
  onToggleStatus,
  onToggleAlerts,
  onDelete,
}: UtilityTableProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "electricity":
        return <Zap className="h-4 w-4" />;
      case "water":
        return <Droplet className="h-4 w-4" />;
      case "gas":
        return <Flame className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "electricity":
        return "text-yellow-500";
      case "water":
        return "text-blue-500";
      case "gas":
        return "text-orange-500";
      default:
        return "text-primary";
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border hover:bg-muted/50">
          <TableHead className="text-muted-foreground">User</TableHead>
          <TableHead className="text-muted-foreground">Type</TableHead>
          <TableHead className="text-muted-foreground">Provider</TableHead>
          <TableHead className="text-muted-foreground">
            Account Number
          </TableHead>
          <TableHead className="text-muted-foreground">Status</TableHead>
          <TableHead className="text-muted-foreground">Last Reading</TableHead>
          <TableHead className="text-muted-foreground">Alerts</TableHead>
          <TableHead className="text-right text-muted-foreground">
            Actions
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {utilities.map((utility) => (
          <TableRow
            key={utility.id}
            className="border-border hover:bg-muted/50"
          >
            <TableCell className="font-medium text-foreground">
              {utility.userName}
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <div className={getTypeColor(utility.utilityType)}>
                  {getTypeIcon(utility.utilityType)}
                </div>
                <span className="text-foreground capitalize">
                  {utility.utilityType}
                </span>
              </div>
            </TableCell>
            <TableCell className="text-foreground">
              {utility.provider}
            </TableCell>
            <TableCell className="text-foreground font-mono text-sm">
              {utility.accountNumber}
            </TableCell>
            <TableCell>
              <Badge
                variant="outline"
                className={
                  utility.status === "active"
                    ? "bg-green-500/20 text-green-500 border-green-500/30"
                    : "bg-gray-500/20 text-gray-500 border-gray-500/30"
                }
              >
                {utility.status}
              </Badge>
            </TableCell>
            <TableCell className="text-foreground">
              {utility.lastReading}
            </TableCell>
            <TableCell>
              {utility.alerts ? (
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-primary" />
                  <span className="text-primary font-medium">Enabled</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <BellOff className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Disabled</span>
                </div>
              )}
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
                  <DropdownMenuLabel className="text-foreground">
                    Actions
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem className="text-foreground hover:bg-muted">
                    View Details
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-foreground hover:bg-muted">
                    View Usage
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem
                    onClick={() => onToggleStatus(utility.id)}
                    className="text-foreground hover:bg-muted"
                  >
                    {utility.status === "active" ? "Deactivate" : "Activate"}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onToggleAlerts(utility.id)}
                    className="text-foreground hover:bg-muted"
                  >
                    {utility.alerts ? "Disable Alerts" : "Enable Alerts"}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem
                    onClick={() => onDelete(utility.id)}
                    className="text-destructive hover:bg-muted"
                  >
                    Delete Account
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
