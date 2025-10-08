"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle } from "lucide-react";
import type { TransportRoute } from "@/types/transport.types";

interface ServiceAlertsProps {
  routes: TransportRoute[];
  getStatusColor: (status: string) => string;
}

export default function ServiceAlerts({
  routes = [],
  getStatusColor,
}: ServiceAlertsProps) {
  const delayedOrAlerted = routes.filter(
    (r) => r.status === "delayed" || r.alerts > 0
  );

  if (delayedOrAlerted.length === 0) return null;

  return (
    <Card className="bg-yellow-500/10 border-yellow-500/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-yellow-500">
          <AlertTriangle className="h-5 w-5" />
          Service Alerts
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {delayedOrAlerted.map((route) => (
            <div
              key={route.id}
              className="flex items-center justify-between rounded-lg bg-background p-3"
            >
              <div>
                <p className="font-medium text-foreground">{route.routeName}</p>
                <p className="text-sm text-muted-foreground">
                  {route.status === "delayed"
                    ? "Experiencing delays"
                    : `${route.alerts} active alerts`}
                </p>
              </div>
              <Badge variant="outline" className={getStatusColor(route.status)}>
                {route.status}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
