"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface UtilityStatsProps {
  total: number;
  active: number;
  alerts: number;
  providers: number;
}

export default function UtilityStats({
  total,
  active,
  alerts,
  providers,
}: UtilityStatsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-4">
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Accounts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{total}</div>
        </CardContent>
      </Card>
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Active
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-500">{active}</div>
        </CardContent>
      </Card>
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            With Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{alerts}</div>
        </CardContent>
      </Card>
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Providers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{providers}</div>
        </CardContent>
      </Card>
    </div>
  );
}
