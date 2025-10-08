"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Camera, MapPin, Calendar, Shield } from "lucide-react";

export function ProfileHeader() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <Card className="p-6">
      <div className="flex items-start space-x-6">
        <div className="relative">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-primary">AJ</span>
          </div>
          <Button
            size="sm"
            className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full p-0"
            onClick={() => setIsEditing(!isEditing)}
          >
            <Camera className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex-1 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Alex Johnson</h2>
              <p className="text-muted-foreground">alex.johnson@email.com</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-green-500 text-white">
                <Shield className="h-3 w-3 mr-1" />
                Verified
              </Badge>
              <Button
                variant="outline"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? "Cancel" : "Edit Profile"}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>Downtown District</span>
            </div>
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Member since Jan 2024</span>
            </div>
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Shield className="h-4 w-4" />
              <span>Account verified</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">24</p>
              <p className="text-sm text-muted-foreground">Transport Trips</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">3</p>
              <p className="text-sm text-muted-foreground">Civic Reports</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">8</p>
              <p className="text-sm text-muted-foreground">Events Attended</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">$342</p>
              <p className="text-sm text-muted-foreground">Utility Savings</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
