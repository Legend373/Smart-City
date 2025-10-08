import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, ThumbsUp, MessageSquare, TrendingUp } from "lucide-react";

const communityReports = [
  {
    id: "CR-2024-045",
    title: "Traffic Light Malfunction",
    location: "Broadway & 2nd St",
    status: "urgent",
    votes: 23,
    comments: 8,
    timeAgo: "2 hours ago",
    type: "Traffic",
  },
  {
    id: "CR-2024-044",
    title: "Park Bench Needs Repair",
    location: "Central Park",
    status: "medium",
    votes: 12,
    comments: 3,
    timeAgo: "5 hours ago",
    type: "Parks",
  },
  {
    id: "CR-2024-043",
    title: "Sidewalk Crack",
    location: "Elm Street",
    status: "low",
    votes: 7,
    comments: 2,
    timeAgo: "1 day ago",
    type: "Infrastructure",
  },
  {
    id: "CR-2024-042",
    title: "Noise from Construction",
    location: "Downtown Area",
    status: "high",
    votes: 18,
    comments: 12,
    timeAgo: "2 days ago",
    type: "Noise",
  },
];

const trendingIssues = [
  { issue: "Potholes", reports: 45, trend: "+12%" },
  { issue: "Streetlights", reports: 23, trend: "+8%" },
  { issue: "Parking", reports: 19, trend: "-5%" },
];

export function CommunityReports() {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Community Reports</h3>

        <div className="space-y-4">
          {communityReports.map((report) => (
            <div
              key={report.id}
              className="p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-medium text-sm mb-1">{report.title}</h4>
                  <p className="text-xs text-muted-foreground flex items-center mb-2">
                    <MapPin className="h-3 w-3 mr-1" />
                    {report.location}
                  </p>
                  <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                    <span className="flex items-center">
                      <ThumbsUp className="h-3 w-3 mr-1" />
                      {report.votes}
                    </span>
                    <span className="flex items-center">
                      <MessageSquare className="h-3 w-3 mr-1" />
                      {report.comments}
                    </span>
                    <span>{report.timeAgo}</span>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={
                    report.status === "urgent"
                      ? "border-red-500 text-red-700"
                      : report.status === "high"
                      ? "border-orange-500 text-orange-700"
                      : report.status === "medium"
                      ? "border-yellow-500 text-yellow-700"
                      : "border-green-500 text-green-700"
                  }
                >
                  {report.status}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs bg-muted px-2 py-1 rounded">
                  {report.type}
                </span>
                <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                  Support
                </Button>
              </div>
            </div>
          ))}
        </div>

        <Button variant="outline" className="w-full mt-4 bg-transparent">
          View All Community Reports
        </Button>
      </Card>

      <Card className="p-6">
        <div className="flex items-center space-x-2 mb-4">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">Trending Issues</h3>
        </div>

        <div className="space-y-3">
          {trendingIssues.map((issue, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
            >
              <div>
                <p className="font-medium text-sm">{issue.issue}</p>
                <p className="text-xs text-muted-foreground">
                  {issue.reports} reports
                </p>
              </div>
              <Badge
                variant="outline"
                className={
                  issue.trend.startsWith("+")
                    ? "border-red-500 text-red-600"
                    : "border-green-500 text-green-600"
                }
              >
                {issue.trend}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
