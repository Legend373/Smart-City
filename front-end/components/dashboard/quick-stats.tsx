import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const stats = [
  {
    title: "Transport Usage",
    value: "24 trips",
    change: "+12%",
    trend: "up",
    period: "this month",
  },
  {
    title: "Utility Savings",
    value: "$23.50",
    change: "-15%",
    trend: "down",
    period: "vs last month",
  },
  {
    title: "Active Reports",
    value: "2",
    change: "0%",
    trend: "neutral",
    period: "pending",
  },
  {
    title: "Events Attended",
    value: "5",
    change: "+25%",
    trend: "up",
    period: "this quarter",
  },
];

export function QuickStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
              <p className="text-2xl font-bold mt-1">{stat.value}</p>
            </div>
            <div
              className={`flex items-center space-x-1 text-sm ${
                stat.trend === "up"
                  ? "text-green-400"
                  : stat.trend === "down"
                  ? "text-red-400"
                  : "text-muted-foreground"
              }`}
            >
              {stat.trend === "up" && <TrendingUp className="h-4 w-4" />}
              {stat.trend === "down" && <TrendingDown className="h-4 w-4" />}
              {stat.trend === "neutral" && <Minus className="h-4 w-4" />}
              <span>{stat.change}</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">{stat.period}</p>
        </Card>
      ))}
    </div>
  );
}
