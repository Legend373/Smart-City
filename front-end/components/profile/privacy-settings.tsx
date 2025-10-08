"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Shield, Eye, Users, MapPin, BarChart } from "lucide-react";

const privacyOptions = [
  {
    id: "profile_visibility",
    title: "Profile Visibility",
    description: "Allow other community members to see your profile",
    enabled: true,
    icon: Eye,
  },
  {
    id: "location_sharing",
    title: "Location Sharing",
    description: "Share your district for relevant local updates",
    enabled: true,
    icon: MapPin,
  },
  {
    id: "activity_tracking",
    title: "Activity Analytics",
    description: "Allow anonymous usage data to improve services",
    enabled: false,
    icon: BarChart,
  },
  {
    id: "community_interaction",
    title: "Community Interactions",
    description: "Enable comments and interactions on civic reports",
    enabled: true,
    icon: Users,
  },
];

export function PrivacySettings() {
  const [settings, setSettings] = useState(privacyOptions);

  const updateSetting = (id: string, enabled: boolean) => {
    setSettings((prev) =>
      prev.map((setting) =>
        setting.id === id ? { ...setting, enabled } : setting
      )
    );
  };

  return (
    <Card className="p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Shield className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Privacy Settings</h3>
      </div>

      <div className="space-y-6">
        <div className="p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Shield className="h-4 w-4 text-green-500" />
            <span className="font-medium text-sm">Privacy Status</span>
            <Badge className="bg-green-500 text-white">Protected</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Your data is encrypted and protected according to city privacy
            standards.
          </p>
        </div>

        <div className="space-y-4">
          {settings.map((setting) => (
            <div
              key={setting.id}
              className="flex items-start space-x-4 p-4 border border-border rounded-lg"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <setting.icon className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{setting.title}</h4>
                  <Switch
                    checked={setting.enabled}
                    onCheckedChange={(checked) =>
                      updateSetting(setting.id, checked)
                    }
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  {setting.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <Button variant="outline" className="w-full bg-transparent">
            Download My Data
          </Button>
          <Button
            variant="outline"
            className="w-full text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
          >
            Delete Account
          </Button>
        </div>
      </div>
    </Card>
  );
}
