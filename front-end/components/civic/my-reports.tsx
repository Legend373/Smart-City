import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, MessageSquare, Eye } from "lucide-react";

const myReports = [
  {
    id: "CR-2024-001",
    title: "Pothole on Main Street",
    type: "Pothole",
    location: "Main St & 5th Ave",
    status: "in-progress",
    priority: "high",
    submitted: "2024-03-10",
    lastUpdate: "2024-03-12",
    description: "Large pothole causing traffic issues",
    updates: 3,
  },
  {
    id: "CR-2024-002",
    title: "Broken Streetlight",
    type: "Streetlight",
    location: "Oak Street Park",
    status: "resolved",
    priority: "medium",
    submitted: "2024-03-05",
    lastUpdate: "2024-03-08",
    description: "Streetlight not working, area is dark at night",
    updates: 2,
  },
  {
    id: "CR-2024-003",
    title: "Graffiti on Building Wall",
    type: "Graffiti",
    location: "Downtown Library",
    status: "pending",
    priority: "low",
    submitted: "2024-03-08",
    lastUpdate: "2024-03-08",
    description: "Graffiti on the south wall of the library",
    updates: 1,
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "pending":
      return "bg-yellow-500";
    case "in-progress":
      return "bg-blue-500";
    case "resolved":
      return "bg-green-500";
    case "rejected":
      return "bg-red-500";
    default:
      return "bg-gray-500";
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "low":
      return "border-green-500 text-green-700";
    case "medium":
      return "border-yellow-500 text-yellow-700";
    case "high":
      return "border-orange-500 text-orange-700";
    case "urgent":
      return "border-red-500 text-red-700";
    default:
      return "border-gray-500 text-gray-700";
  }
};

export function MyReports() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">My Reports</h2>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </div>

      <div className="space-y-4">
        {myReports.map((report) => (
          <Card key={report.id} className="p-4 border-l-4 border-l-primary">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-medium">{report.title}</h3>
                  <Badge
                    className={`${getStatusColor(report.status)} text-white`}
                  >
                    {report.status.replace("-", " ")}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={getPriorityColor(report.priority)}
                  >
                    {report.priority}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  {report.description}
                </p>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span className="flex items-center">
                    <MapPin className="h-3 w-3 mr-1" />
                    {report.location}
                  </span>
                  <span className="flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    Submitted {report.submitted}
                  </span>
                  <span className="flex items-center">
                    <MessageSquare className="h-3 w-3 mr-1" />
                    {report.updates} updates
                  </span>
                </div>
              </div>
              <div className="flex space-x-2 ml-4">
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <MessageSquare className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="text-xs text-muted-foreground">
              Report ID: {report.id} • Last updated: {report.lastUpdate}
            </div>
          </Card>
        ))}
      </div>
    </Card>
  );
}
