"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Metric = {
  service: string;
  status: string;
  value: string;
};

export default function SystemHealth() {
  const metrics: Metric[] = [
    { service: "API Response Time", status: "Excellent", value: "45ms" },
    { service: "Database Performance", status: "Good", value: "92%" },
    { service: "Server Uptime", status: "Excellent", value: "99.9%" },
  ];

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">System Health</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {metrics.map((metric, i) => (
            <div key={i} className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">{metric.service}</p>
                <p className="text-sm text-muted-foreground">{metric.status}</p>
              </div>
              <span className="text-sm font-medium text-primary">
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
