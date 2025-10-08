import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, Settings } from "lucide-react";

const myEvents = [
  {
    id: 1,
    title: "City Council Meeting",
    date: "Mar 20",
    time: "7:00 PM",
    location: "City Hall",
    status: "attending",
    category: "Government",
  },
  {
    id: 2,
    title: "Community Cleanup",
    date: "Mar 24",
    time: "10:00 AM",
    location: "Central Park",
    status: "maybe",
    category: "Volunteer",
  },
  {
    id: 3,
    title: "Art Exhibition",
    date: "Mar 22",
    time: "6:00 PM",
    location: "Gallery Downtown",
    status: "interested",
    category: "Culture",
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "attending":
      return "bg-green-500 text-white";
    case "maybe":
      return "bg-yellow-500 text-white";
    case "interested":
      return "bg-blue-500 text-white";
    default:
      return "bg-gray-500 text-white";
  }
};

export function MyEvents() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">My Events</h3>
        <Button variant="outline" size="sm">
          <Settings className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-4">
        {myEvents.map((event) => (
          <div key={event.id} className="p-3 rounded-lg border border-border">
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-medium text-sm line-clamp-2">
                {event.title}
              </h4>
              <Badge className={getStatusColor(event.status)}>
                {event.status}
              </Badge>
            </div>

            <div className="space-y-1 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>{event.date}</span>
                <Clock className="h-3 w-3 ml-2" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="h-3 w-3" />
                <span>{event.location}</span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-3">
              <Badge variant="outline" className="text-xs">
                {event.category}
              </Badge>
              <div className="flex space-x-1">
                <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                  Details
                </Button>
                <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                  Edit
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Button variant="outline" className="w-full mt-4 bg-transparent">
        View All My Events
      </Button>
    </Card>
  );
}
