"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Navigation } from "lucide-react";

export function RouteSearch() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [routes, setRoutes] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!from || !to) return;

    setIsSearching(true);

    // Simulate API call
    setTimeout(() => {
      setRoutes([
        {
          id: 1,
          duration: "28 min",
          steps: [
            {
              type: "walk",
              duration: "5 min",
              description: "Walk to Main St Station",
            },
            {
              type: "bus",
              route: "Route 42",
              duration: "18 min",
              description: "Bus to Downtown Hub",
            },
            {
              type: "walk",
              duration: "5 min",
              description: "Walk to destination",
            },
          ],
          cost: "$2.50",
          departure: "2:15 PM",
        },
        {
          id: 2,
          duration: "35 min",
          steps: [
            {
              type: "walk",
              duration: "8 min",
              description: "Walk to Metro Station",
            },
            {
              type: "metro",
              route: "Blue Line",
              duration: "22 min",
              description: "Metro to City Center",
            },
            {
              type: "walk",
              duration: "5 min",
              description: "Walk to destination",
            },
          ],
          cost: "$3.00",
          departure: "2:20 PM",
        },
      ]);
      setIsSearching(false);
    }, 1000);
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Plan Your Journey</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">From</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Enter starting location"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">To</label>
            <div className="relative">
              <Navigation className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Enter destination"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        <Button
          onClick={handleSearch}
          disabled={isSearching || !from || !to}
          className="w-full"
        >
          {isSearching ? "Searching..." : "Find Routes"}
        </Button>

        {routes.length > 0 && (
          <div className="space-y-4 mt-6">
            <h3 className="font-medium">Route Options</h3>
            {routes.map((route) => (
              <Card key={route.id} className="p-4 border-l-4 border-l-primary">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-lg">
                      {route.duration}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      Departs {route.departure}
                    </span>
                  </div>
                  <span className="font-medium text-primary">{route.cost}</span>
                </div>

                <div className="space-y-2">
                  {route.steps.map((step: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-center space-x-3 text-sm"
                    >
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                          step.type === "walk"
                            ? "bg-green-100 text-green-700"
                            : step.type === "bus"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-purple-100 text-purple-700"
                        }`}
                      >
                        {step.type === "walk"
                          ? "🚶"
                          : step.type === "bus"
                          ? "🚌"
                          : "🚇"}
                      </div>
                      <div className="flex-1">
                        <span className="text-foreground">
                          {step.description}
                        </span>
                        {step.route && (
                          <span className="text-muted-foreground ml-2">
                            ({step.route})
                          </span>
                        )}
                      </div>
                      <span className="text-muted-foreground">
                        {step.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}
