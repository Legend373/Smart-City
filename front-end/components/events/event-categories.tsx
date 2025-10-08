import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Calendar,
  Briefcase,
  Heart,
  Palette,
  Trophy,
} from "lucide-react";

const categories = [
  {
    name: "Government",
    icon: Briefcase,
    count: 8,
    color: "bg-blue-500",
    description: "City meetings & civic events",
  },
  {
    name: "Community",
    icon: Users,
    count: 15,
    color: "bg-green-500",
    description: "Neighborhood gatherings",
  },
  {
    name: "Volunteer",
    icon: Heart,
    count: 6,
    color: "bg-purple-500",
    description: "Community service opportunities",
  },
  {
    name: "Culture",
    icon: Palette,
    count: 12,
    color: "bg-pink-500",
    description: "Arts, music & cultural events",
  },
  {
    name: "Sports",
    icon: Trophy,
    count: 9,
    color: "bg-orange-500",
    description: "Athletic events & recreation",
  },
];

const upcomingHighlights = [
  {
    title: "Spring Festival",
    date: "April 15",
    category: "Culture",
    attendees: 500,
  },
  {
    title: "Earth Day Cleanup",
    date: "April 22",
    category: "Volunteer",
    attendees: 150,
  },
  {
    title: "Town Hall Q&A",
    date: "April 10",
    category: "Government",
    attendees: 75,
  },
];

export function EventCategories() {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Event Categories</h3>

        <div className="space-y-3">
          {categories.map((category) => (
            <div
              key={category.name}
              className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center space-x-3">
                <div
                  className={`w-10 h-10 ${category.color} rounded-lg flex items-center justify-center`}
                >
                  <category.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h4 className="font-medium text-sm">{category.name}</h4>
                  <p className="text-xs text-muted-foreground">
                    {category.description}
                  </p>
                </div>
              </div>
              <Badge variant="secondary">{category.count}</Badge>
            </div>
          ))}
        </div>

        <Button variant="outline" className="w-full mt-4 bg-transparent">
          Browse All Categories
        </Button>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Coming Soon</h3>

        <div className="space-y-3">
          {upcomingHighlights.map((event, index) => (
            <div key={index} className="p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-sm">{event.title}</h4>
                <Badge variant="outline" className="text-xs">
                  {event.category}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {event.date}
                </span>
                <span className="flex items-center">
                  <Users className="h-3 w-3 mr-1" />
                  {event.attendees} interested
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
