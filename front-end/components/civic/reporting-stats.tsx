import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Clock, CheckCircle } from "lucide-react";

const stats = [
  {
    title: "Total Reports",
    value: "156",
    change: "+12%",
    trend: "up",
    period: "this month",
    icon: TrendingUp,
  },
  {
    title: "Resolved Issues",
    value: "89",
    change: "+8%",
    trend: "up",
    period: "this month",
    icon: CheckCircle,
  },
  {
    title: "Avg Response Time",
    value: "2.3 days",
    change: "-15%",
    trend: "down",
    period: "improvement",
    icon: Clock,
  },
  {
    title: "Community Engagement",
    value: "342",
    change: "+25%",
    trend: "up",
    period: "active users",
    icon: TrendingUp,
  },
];

export function ReportingStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <stat.icon className="h-6 w-6 text-primary" />
            </div>
            <div
              className={`flex items-center space-x-1 text-sm ${
                stat.trend === "up" ? "text-green-400" : "text-red-400"
              }`}
            >
              {stat.trend === "up" ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>{stat.change}</span>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-lg">{stat.title}</h3>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.period}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
