"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { useState } from "react";

const monthlyData = [
  { month: "Sep", electricity: 920, water: 3800, gas: 95 },
  { month: "Oct", electricity: 875, water: 3600, gas: 110 },
  { month: "Nov", electricity: 950, water: 3400, gas: 135 },
  { month: "Dec", electricity: 1100, water: 3200, gas: 180 },
  { month: "Jan", electricity: 980, water: 3100, gas: 165 },
  { month: "Feb", electricity: 847, water: 3240, gas: 124 },
];

const dailyData = [
  { day: "Mon", usage: 28 },
  { day: "Tue", usage: 32 },
  { day: "Wed", usage: 25 },
  { day: "Thu", usage: 30 },
  { day: "Fri", usage: 35 },
  { day: "Sat", usage: 40 },
  { day: "Sun", usage: 38 },
];

export function UsageCharts() {
  const [activeChart, setActiveChart] = useState<"monthly" | "daily">(
    "monthly"
  );

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Usage Analytics</h2>
        <div className="flex space-x-2">
          <Button
            variant={activeChart === "monthly" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveChart("monthly")}
          >
            Monthly
          </Button>
          <Button
            variant={activeChart === "daily" ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveChart("daily")}
          >
            Daily
          </Button>
        </div>
      </div>

      <div className="h-80">
        {activeChart === "monthly" ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="month" className="text-muted-foreground" />
              <YAxis className="text-muted-foreground" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="electricity"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                name="Electricity (kWh)"
              />
              <Line
                type="monotone"
                dataKey="water"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                name="Water (gal)"
              />
              <Line
                type="monotone"
                dataKey="gas"
                stroke="hsl(var(--chart-3))"
                strokeWidth={2}
                name="Gas (therms)"
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="day" className="text-muted-foreground" />
              <YAxis className="text-muted-foreground" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Bar
                dataKey="usage"
                fill="hsl(var(--primary))"
                name="Daily Usage (kWh)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-sm text-muted-foreground">Avg Daily</p>
          <p className="font-semibold">32.5 kWh</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Peak Day</p>
          <p className="font-semibold">Saturday</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Efficiency</p>
          <p className="font-semibold text-green-500">+8%</p>
        </div>
      </div>
    </Card>
  );
}
