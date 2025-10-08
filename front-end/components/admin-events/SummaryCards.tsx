"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SummaryCardProps {
  title: string;
  value: number;
  colorClass?: string;
}

export default function SummaryCard({
  title,
  value,
  colorClass,
}: SummaryCardProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div
          className={`text-2xl font-bold ${colorClass ?? "text-foreground"}`}
        >
          {value}
        </div>
      </CardContent>
    </Card>
  );
}
