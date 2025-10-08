"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Droplet, Flame } from "lucide-react";

interface UtilityTypeCardsProps {
  electricity: number;
  water: number;
  gas: number;
}

export default function UtilityTypeCards({
  electricity,
  water,
  gas,
}: UtilityTypeCardsProps) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Electricity
          </CardTitle>
          <Zap className="h-4 w-4 text-yellow-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {electricity}
          </div>
          <p className="text-xs text-muted-foreground">accounts</p>
        </CardContent>
      </Card>
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Water
          </CardTitle>
          <Droplet className="h-4 w-4 text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{water}</div>
          <p className="text-xs text-muted-foreground">accounts</p>
        </CardContent>
      </Card>
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Gas
          </CardTitle>
          <Flame className="h-4 w-4 text-orange-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{gas}</div>
          <p className="text-xs text-muted-foreground">accounts</p>
        </CardContent>
      </Card>
    </div>
  );
}
