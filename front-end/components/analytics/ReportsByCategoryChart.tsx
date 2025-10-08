"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const reportsByCategoryData = [
  { category: "Pothole", count: 450, fill: "#3b82f6" },
  { category: "Street Light", count: 320, fill: "#8b5cf6" },
  { category: "Graffiti", count: 180, fill: "#06b6d4" },
  { category: "Trash", count: 210, fill: "#10b981" },
  { category: "Other", count: 74, fill: "#f59e0b" },
];

export default function ReportsByCategoryChart() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Reports by Category</CardTitle>
        <p className="text-sm text-muted-foreground">
          Distribution of civic reports
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={reportsByCategoryData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ category, percent }) =>
                `${category} ${(percent * 100).toFixed(0)}%`
              }
              outerRadius={100}
              dataKey="count"
            >
              {reportsByCategoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#1a1a1a",
                border: "1px solid #333",
                borderRadius: "8px",
                color: "#fff",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
