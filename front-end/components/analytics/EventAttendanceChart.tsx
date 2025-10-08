"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const eventAttendanceData = [
  { month: "Jan", attendance: 3200 },
  { month: "Feb", attendance: 4100 },
  { month: "Mar", attendance: 3800 },
  { month: "Apr", attendance: 5200 },
  { month: "May", attendance: 6100 },
  { month: "Jun", attendance: 7300 },
];

export default function EventAttendanceChart() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">
          Event Attendance Trends
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Monthly event participation
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={eventAttendanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="month" stroke="#888" />
            <YAxis stroke="#888" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1a1a1a",
                border: "1px solid #333",
                borderRadius: "8px",
                color: "#fff",
              }}
            />
            <Bar dataKey="attendance" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
