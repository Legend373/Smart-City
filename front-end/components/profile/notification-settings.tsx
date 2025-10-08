"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Bell, Mail, MessageSquare, Smartphone } from "lucide-react";

const notificationTypes = [
  {
    id: "transport",
    title: "Transport Updates",
    description:
      "Real-time alerts for delays, route changes, and service updates",
    email: true,
    push: true,
    sms: false,
  },
  {
    id: "utilities",
    title: "Utility Notifications",
    description: "Bill reminders, usage alerts, and service notifications",
    email: true,
    push: false,
    sms: true,
  },
  {
    id: "civic",
    title: "Civic Reports",
    description: "Updates on your submitted reports and community issues",
    email: true,
    push: true,
    sms: false,
  },
  {
    id: "events",
    title: "Community Events",
    description: "Event reminders, new events, and RSVP confirmations",
    email: true,
    push: true,
    sms: false,
  },
  {
    id: "security",
    title: "Security Alerts",
    description: "Account security, login attempts, and important updates",
    email: true,
    push: true,
    sms: true,
  },
];

export function NotificationSettings() {
  const [settings, setSettings] = useState(notificationTypes);
  const [frequency, setFrequency] = useState("immediate");

  const updateSetting = (
    id: string,
    type: "email" | "push" | "sms",
    value: boolean
  ) => {
    setSettings((prev) =>
      prev.map((setting) =>
        setting.id === id ? { ...setting, [type]: value } : setting
      )
    );
  };

  const handleSave = () => {
    alert("Notification settings saved!");
  };

  return (
    <Card className="p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Bell className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">Notification Settings</h3>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <Label>Notification Frequency</Label>
          <Select value={frequency} onValueChange={setFrequency}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="immediate">Immediate</SelectItem>
              <SelectItem value="daily">Daily Digest</SelectItem>
              <SelectItem value="weekly">Weekly Summary</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-4 gap-4 text-sm font-medium text-muted-foreground">
            <div>Notification Type</div>
            <div className="flex items-center justify-center">
              <Mail className="h-4 w-4" />
            </div>
            <div className="flex items-center justify-center">
              <Smartphone className="h-4 w-4" />
            </div>
            <div className="flex items-center justify-center">
              <MessageSquare className="h-4 w-4" />
            </div>
          </div>

          {settings.map((setting) => (
            <div key={setting.id} className="space-y-3">
              <div>
                <h4 className="font-medium">{setting.title}</h4>
                <p className="text-sm text-muted-foreground">
                  {setting.description}
                </p>
              </div>

              <div className="grid grid-cols-4 gap-4 items-center">
                <div></div>
                <div className="flex justify-center">
                  <Switch
                    checked={setting.email}
                    onCheckedChange={(checked) =>
                      updateSetting(setting.id, "email", checked)
                    }
                  />
                </div>
                <div className="flex justify-center">
                  <Switch
                    checked={setting.push}
                    onCheckedChange={(checked) =>
                      updateSetting(setting.id, "push", checked)
                    }
                  />
                </div>
                <div className="flex justify-center">
                  <Switch
                    checked={setting.sms}
                    onCheckedChange={(checked) =>
                      updateSetting(setting.id, "sms", checked)
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <Button onClick={handleSave} className="w-full">
          Save Notification Settings
        </Button>
      </div>
    </Card>
  );
}
