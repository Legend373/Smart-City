"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Event = {
  name: string;
  attendees: number;
  change: string;
};

export default function TopEvents() {
  const events: Event[] = [
    { name: "Boston Marathon", attendees: 30000, change: "+15%" },
    { name: "Summer Concert Series", attendees: 5000, change: "+23%" },
    { name: "Tech Conference 2025", attendees: 2000, change: "+8%" },
  ];

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Top Performing Events</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {events.map((event, i) => (
            <div key={i} className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">{event.name}</p>
                <p className="text-sm text-muted-foreground">
                  {event.attendees.toLocaleString()} attendees
                </p>
              </div>
              <span className="text-sm text-green-500">{event.change}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
