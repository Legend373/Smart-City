import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Smartphone, Monitor } from "lucide-react";

const recentActivity = [
  {
    id: 1,
    action: "Logged in",
    device: "Desktop",
    location: "Springfield, IL",
    time: "2 hours ago",
    icon: Monitor,
  },
  {
    id: 2,
    action: "Submitted civic report",
    device: "Mobile",
    location: "Downtown District",
    time: "1 day ago",
    icon: Smartphone,
  },
  {
    id: 3,
    action: "RSVP'd to event",
    device: "Desktop",
    location: "Springfield, IL",
    time: "2 days ago",
    icon: Monitor,
  },
  {
    id: 4,
    action: "Updated profile",
    device: "Mobile",
    location: "Springfield, IL",
    time: "1 week ago",
    icon: Smartphone,
  },
];

const connectedServices = [
  {
    name: "Email Notifications",
    status: "active",
    lastUsed: "Today",
  },
  {
    name: "SMS Alerts",
    status: "active",
    lastUsed: "Yesterday",
  },
  {
    name: "Push Notifications",
    status: "paused",
    lastUsed: "3 days ago",
  },
];

export function AccountActivity() {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Clock className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">Recent Activity</h3>
        </div>

        <div className="space-y-4">
          {recentActivity.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg"
            >
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <activity.icon className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{activity.action}</p>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
                  <span>{activity.device}</span>
                  <span>•</span>
                  <span className="flex items-center">
                    <MapPin className="h-3 w-3 mr-1" />
                    {activity.location}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Connected Services</h3>

        <div className="space-y-3">
          {connectedServices.map((service, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 border border-border rounded-lg"
            >
              <div>
                <p className="font-medium text-sm">{service.name}</p>
                <p className="text-xs text-muted-foreground">
                  Last used: {service.lastUsed}
                </p>
              </div>
              <Badge
                variant={service.status === "active" ? "default" : "secondary"}
                className={
                  service.status === "active" ? "bg-green-500 text-white" : ""
                }
              >
                {service.status}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
