import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Zap,
  Droplets,
  Flame,
  Wifi,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

const utilities = [
  {
    name: "Electricity",
    icon: Zap,
    currentUsage: "847 kWh",
    cost: "$127.50",
    status: "Normal",
    statusColor: "bg-green-500",
    change: "-8%",
    changeType: "decrease",
    dueDate: "Mar 15, 2024",
  },
  {
    name: "Water",
    icon: Droplets,
    currentUsage: "3,240 gal",
    cost: "$45.20",
    status: "Low Usage",
    statusColor: "bg-blue-500",
    change: "-15%",
    changeType: "decrease",
    dueDate: "Mar 18, 2024",
  },
  {
    name: "Gas",
    icon: Flame,
    currentUsage: "124 therms",
    cost: "$89.30",
    status: "High Usage",
    statusColor: "bg-orange-500",
    change: "+12%",
    changeType: "increase",
    dueDate: "Mar 20, 2024",
  },
  {
    name: "Internet",
    icon: Wifi,
    currentUsage: "1.2 TB",
    cost: "$79.99",
    status: "Active",
    statusColor: "bg-purple-500",
    change: "+3%",
    changeType: "increase",
    dueDate: "Mar 25, 2024",
  },
];

export function UtilityOverview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {utilities.map((utility) => (
        <Card key={utility.name} className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <utility.icon className="h-6 w-6 text-primary" />
            </div>
            <Badge className={`${utility.statusColor} text-white`}>
              {utility.status}
            </Badge>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-lg">{utility.name}</h3>
            <p className="text-2xl font-bold">{utility.cost}</p>
            <p className="text-sm text-muted-foreground">
              {utility.currentUsage} this month
            </p>

            <div className="flex items-center space-x-2">
              {utility.changeType === "decrease" ? (
                <TrendingDown className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingUp className="h-4 w-4 text-red-500" />
              )}
              <span
                className={`text-sm ${
                  utility.changeType === "decrease"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {utility.change} vs last month
              </span>
            </div>

            <p className="text-xs text-muted-foreground mt-2">
              Due: {utility.dueDate}
            </p>
          </div>
        </Card>
      ))}
    </div>
  );
}
