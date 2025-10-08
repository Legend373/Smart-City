import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Info, Construction } from "lucide-react";

const alerts = [
  {
    id: 1,
    type: "warning",
    title: "Route 8 Delays",
    message:
      "Expect 10-15 minute delays due to road construction on Main Street.",
    time: "2 hours ago",
    icon: Construction,
  },
  {
    id: 2,
    type: "info",
    title: "Weekend Service",
    message:
      "Blue Line will run on reduced schedule this weekend for maintenance.",
    time: "1 day ago",
    icon: Info,
  },
  {
    id: 3,
    type: "alert",
    title: "Service Disruption",
    message: "Route 15 temporarily suspended between University and Downtown.",
    time: "3 hours ago",
    icon: AlertTriangle,
  },
];

export function TransportAlerts() {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Service Alerts</h3>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="flex items-start space-x-3 p-3 rounded-lg bg-muted/50"
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center ${
                alert.type === "warning"
                  ? "bg-yellow-100 text-yellow-700"
                  : alert.type === "info"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-red-100 text-red-700"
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
                      : "border-red-500 text-red-700"
                  }
                >
                  {alert.type}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                {alert.message}
              </p>
              <p className="text-xs text-muted-foreground">{alert.time}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
