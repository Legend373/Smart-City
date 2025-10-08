"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import { type Utility } from "@/lib/mock-data";

interface ActiveAlertsProps {
  utilities: Utility[];
  onToggleAlerts: (id: string) => void;
}

export default function ActiveAlerts({
  utilities,
  onToggleAlerts,
}: ActiveAlertsProps) {
  const alerts = utilities.filter((u) => u.alerts);

  if (!alerts.length) return null;

  const getTypeColor = (type: string) => {
    switch (type) {
      case "electricity":
        return "text-yellow-500";
      case "water":
        return "text-blue-500";
      case "gas":
        return "text-orange-500";
      default:
        return "text-primary";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "electricity":
        return <Bell className="h-4 w-4" />;
      case "water":
        return <Bell className="h-4 w-4" />;
      case "gas":
        return <Bell className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <Card className="bg-primary/10 border-primary/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-primary">
          <Bell className="h-5 w-5" /> Active Alert Subscriptions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {alerts.map((utility) => (
            <div
              key={utility.id}
              className="flex items-center justify-between rounded-lg bg-background p-3"
            >
              <div className="flex items-center gap-3">
                <div className={getTypeColor(utility.utilityType)}>
                  {getTypeIcon(utility.utilityType)}
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    {utility.userName}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {utility.provider} - {utility.utilityType}
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onToggleAlerts(utility.id)}
                className="border-border"
              >
                Disable
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
