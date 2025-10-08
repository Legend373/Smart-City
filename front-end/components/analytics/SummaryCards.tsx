"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TrendingUp,
  TrendingDown,
  Users,
  FileText,
  Calendar,
  Zap,
} from "lucide-react";

type SummaryCard = {
  title: string;
  value: string;
  icon: JSX.Element;
  change: string;
  isPositive: boolean;
};

export default function SummaryCards() {
  const cards: SummaryCard[] = [
    {
      title: "Total Users",
      value: "2,543",
      icon: <Users className="h-4 w-4 text-primary" />,
      change: "+18.2% from last month",
      isPositive: true,
    },
    {
      title: "Civic Reports",
      value: "1,234",
      icon: <FileText className="h-4 w-4 text-primary" />,
      change: "+8.4% from last month",
      isPositive: true,
    },
    {
      title: "Event Attendance",
      value: "7,300",
      icon: <Calendar className="h-4 w-4 text-primary" />,
      change: "+19.7% from last month",
      isPositive: true,
    },
    {
      title: "Avg Response Time",
      value: "2.4h",
      icon: <Zap className="h-4 w-4 text-primary" />,
      change: "-12.3% from last month",
      isPositive: false,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, i) => (
        <Card key={i} className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            {card.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {card.value}
            </div>
            <div
              className={`flex items-center gap-1 text-xs ${
                card.isPositive ? "text-green-500" : "text-red-500"
              }`}
            >
              {card.isPositive ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              <span>{card.change}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
