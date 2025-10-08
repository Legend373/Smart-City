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
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { CivicReport } from "@/lib/mock-data";

interface ReportTableProps {
  reports: CivicReport[];
  onViewDetails: (report: CivicReport) => void;
  onUpdateStatus: (id: string, status: CivicReport["status"]) => void;
  onDeleteReport: (id: string) => void;
  getStatusColor: (status: string) => string;
  getPriorityColor: (priority: string) => string;
}

export default function ReportTable({
  reports,
  onViewDetails,
  onUpdateStatus,
  onDeleteReport,
  getStatusColor,
  getPriorityColor,
}: ReportTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-border hover:bg-muted/50">
          <TableHead className="text-muted-foreground">Title</TableHead>
          <TableHead className="text-muted-foreground">Category</TableHead>
          <TableHead className="text-muted-foreground">Reporter</TableHead>
          <TableHead className="text-muted-foreground">Priority</TableHead>
          <TableHead className="text-muted-foreground">Status</TableHead>
          <TableHead className="text-muted-foreground">Created</TableHead>
          <TableHead className="text-right text-muted-foreground">
            Actions
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {reports.map((report) => (
          <TableRow key={report.id} className="border-border hover:bg-muted/50">
            <TableCell className="font-medium text-foreground">
              {report.title}
            </TableCell>
            <TableCell className="text-foreground">{report.category}</TableCell>
            <TableCell className="text-foreground">{report.userName}</TableCell>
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
            <TableCell className="text-foreground">
              {report.createdAt}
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
                  <DropdownMenuItem
                    onClick={() => onViewDetails(report)}
                    className="text-foreground hover:bg-muted"
                  >
                    View Details
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem
                    onClick={() => onUpdateStatus(report.id, "in-progress")}
                    className="text-foreground hover:bg-muted"
                  >
                    Mark In Progress
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onUpdateStatus(report.id, "resolved")}
                    className="text-foreground hover:bg-muted"
                  >
                    Mark Resolved
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onUpdateStatus(report.id, "closed")}
                    className="text-foreground hover:bg-muted"
                  >
                    Close Report
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem
                    onClick={() => onDeleteReport(report.id)}
                    className="text-destructive hover:bg-muted"
                  >
                    Delete Report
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
