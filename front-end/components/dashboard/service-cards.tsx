import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bus, Zap, AlertTriangle, Calendar, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Public Transport",
    description: "Real-time schedules and route planning",
    icon: Bus,
    href: "/dashboard/transport",
    status: "Next bus: 8 min",
    statusColor: "text-green-400",
  },
  {
    title: "Utilities",
    description: "Track usage and manage bills",
    icon: Zap,
    href: "/dashboard/utilities",
    status: "Bill due: Mar 15",
    statusColor: "text-yellow-400",
  },
  {
    title: "Civic Reports",
    description: "Report and track local issues",
    icon: AlertTriangle,
    href: "/dashboard/civic",
    status: "2 active reports",
    statusColor: "text-blue-400",
  },
  {
    title: "Community Events",
    description: "Discover local events and activities",
    icon: Calendar,
    href: "/dashboard/events",
    status: "3 events this week",
    statusColor: "text-purple-400",
  },
];

export function ServiceCards() {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-lg">Quick Access</h3>
      <div className="space-y-3">
        {services.map((service) => (
          <Card
            key={service.title}
            className="p-4 hover:bg-accent/50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <service.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{service.title}</h4>
                  <p className="text-xs text-muted-foreground">
                    {service.description}
                  </p>
                  <p className={`text-xs ${service.statusColor} mt-1`}>
                    {service.status}
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <a href={service.href}>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
