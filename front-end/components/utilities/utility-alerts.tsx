import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Info, TrendingUp, Settings } from "lucide-react";

const alerts = [
  {
    id: 1,
    type: "warning",
    title: "High Gas Usage",
    message:
      "Your gas consumption is 12% higher than last month. Consider adjusting your thermostat.",
    time: "2 hours ago",
    icon: TrendingUp,
    action: "View Tips",
  },
  {
    id: 2,
    type: "info",
    title: "Bill Reminder",
    message: "Your electricity bill of $127.50 is due in 3 days.",
    time: "1 day ago",
    icon: Info,
    action: "Pay Now",
  },
  {
    id: 3,
    type: "success",
    title: "Water Savings",
    message: "Great job! You saved 15% on water usage this month.",
    time: "3 days ago",
    icon: Info,
    action: "View Report",
  },
];

const tips = [
  {
    title: "Energy Saving Tip",
    description:
      "Lower your thermostat by 2°F to save up to 10% on heating costs.",
    savings: "$15/month",
  },
  {
    title: "Water Conservation",
    description:
      "Fix leaky faucets promptly - a single drip can waste 3,000 gallons per year.",
    savings: "$35/year",
  },
];

export function UtilityAlerts() {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Alerts & Notifications</h3>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className="p-4 rounded-lg border border-border">
              <div className="flex items-start space-x-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    alert.type === "warning"
                      ? "bg-yellow-100 text-yellow-700"
                      : alert.type === "info"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  <alert.icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-medium text-sm">{alert.title}</h4>
                    <Badge
                      variant="outline"
                      className={
                        alert.type === "warning"
                          ? "border-yellow-500 text-yellow-700"
                          : alert.type === "info"
                          ? "border-blue-500 text-blue-700"
                          : "border-green-500 text-green-700"
                      }
                    >
                      {alert.type}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {alert.message}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      {alert.time}
                    </p>
                    <Button variant="outline" size="sm">
                      {alert.action}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Energy Saving Tips</h3>

        <div className="space-y-4">
          {tips.map((tip, index) => (
            <div key={index} className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-sm">{tip.title}</h4>
                <Badge
                  variant="outline"
                  className="border-green-500 text-green-600"
                >
                  Save {tip.savings}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{tip.description}</p>
            </div>
          ))}
        </div>

        <Button variant="outline" className="w-full mt-4 bg-transparent">
          View All Tips
        </Button>
      </Card>
    </div>
  );
}
