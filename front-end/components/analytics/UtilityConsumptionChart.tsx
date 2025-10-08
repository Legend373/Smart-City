"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const utilityConsumptionData = [
  { month: "Jan", electricity: 12500, water: 8200, gas: 6800 },
  { month: "Feb", electricity: 11800, water: 7900, gas: 6200 },
  { month: "Mar", electricity: 10200, water: 7500, gas: 5100 },
  { month: "Apr", electricity: 9500, water: 7800, gas: 4200 },
  { month: "May", electricity: 8900, water: 8500, gas: 3500 },
  { month: "Jun", electricity: 9200, water: 9100, gas: 3200 },
];

export default function UtilityConsumptionChart() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">
          Utility Consumption Trends
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Monthly consumption by utility type
        </p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={utilityConsumptionData}>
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
            <Legend />
            <Line
              type="monotone"
              dataKey="electricity"
              stroke="#eab308"
              strokeWidth={2}
              dot={{ fill: "#eab308" }}
              name="Electricity"
            />
            <Line
              type="monotone"
              dataKey="water"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: "#3b82f6" }}
              name="Water"
            />
            <Line
              type="monotone"
              dataKey="gas"
              stroke="#f97316"
              strokeWidth={2}
              dot={{ fill: "#f97316" }}
              name="Gas"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
