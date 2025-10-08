import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Navigation } from "lucide-react";

const nearbyStops = [
  {
    name: "Main Street Station",
    distance: "0.2 miles",
    walkTime: "3 min",
    routes: ["Route 42", "Route 15"],
    nextArrival: "5 min",
  },
  {
    name: "City Center Hub",
    distance: "0.4 miles",
    walkTime: "6 min",
    routes: ["Blue Line", "Route 8"],
    nextArrival: "8 min",
  },
  {
    name: "University Stop",
    distance: "0.6 miles",
    walkTime: "9 min",
    routes: ["Route 15", "Route 23"],
    nextArrival: "12 min",
  },
];

export function NearbyStops() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Nearby Stops</h3>
        <Button variant="outline" size="sm">
          <Navigation className="h-4 w-4 mr-2" />
          View Map
        </Button>
      </div>

      <div className="space-y-4">
        {nearbyStops.map((stop, index) => (
          <div
            key={index}
            className="p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-primary" />
                <h4 className="font-medium text-sm">{stop.name}</h4>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-primary">
                  {stop.nextArrival}
                </p>
                <p className="text-xs text-muted-foreground">next arrival</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
              <span>
                {stop.distance} • {stop.walkTime} walk
              </span>
              <Clock className="h-3 w-3" />
            </div>

            <div className="flex flex-wrap gap-1">
              {stop.routes.map((route) => (
                <span
                  key={route}
                  className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                >
                  {route}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
