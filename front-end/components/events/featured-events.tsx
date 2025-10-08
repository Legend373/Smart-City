import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Clock } from "lucide-react";

const featuredEvents = [
  {
    id: 1,
    title: "City Council Meeting",
    description:
      "Monthly public meeting to discuss city matters and community concerns",
    date: "March 20, 2024",
    time: "7:00 PM",
    location: "City Hall, Main Conference Room",
    category: "Government",
    attendees: 45,
    image: "/city-hall-meeting-room.jpg",
    isFree: true,
    isRSVP: true,
  },
  {
    id: 2,
    title: "Farmers Market",
    description:
      "Weekly farmers market featuring local produce, crafts, and food vendors",
    date: "March 23, 2024",
    time: "9:00 AM - 2:00 PM",
    location: "Downtown Square",
    category: "Community",
    attendees: 200,
    image: "/farmers-market-outdoor-stalls.jpg",
    isFree: true,
    isRSVP: false,
  },
  {
    id: 3,
    title: "Community Cleanup Day",
    description:
      "Join neighbors in cleaning up local parks and streets. Supplies provided.",
    date: "March 24, 2024",
    time: "10:00 AM - 1:00 PM",
    location: "Central Park",
    category: "Volunteer",
    attendees: 78,
    image: "/community-volunteers-cleaning-park.jpg",
    isFree: true,
    isRSVP: true,
  },
];

export function FeaturedEvents() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Featured Events</h2>
        <Button variant="outline" size="sm">
          View All Events
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {featuredEvents.map((event) => (
          <Card
            key={event.id}
            className="overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="aspect-video bg-muted relative">
              <img
                src={event.image || "/placeholder.svg"}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3">
                <Badge variant="secondary">{event.category}</Badge>
              </div>
              {event.isFree && (
                <div className="absolute top-3 right-3">
                  <Badge className="bg-green-500 text-white">Free</Badge>
                </div>
              )}
            </div>

            <div className="p-4 space-y-3">
              <h3 className="font-semibold text-lg line-clamp-2">
                {event.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {event.description}
              </p>

              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span className="line-clamp-1">{event.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>{event.attendees} attending</span>
                </div>
              </div>

              <div className="flex space-x-2 pt-2">
                <Button size="sm" className="flex-1">
                  {event.isRSVP ? "RSVP" : "Learn More"}
                </Button>
                <Button variant="outline" size="sm">
                  Share
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Card>
  );
}
