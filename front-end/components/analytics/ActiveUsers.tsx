"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type User = {
  name: string;
  actions: number;
};

export default function ActiveUsers() {
  const users: User[] = [
    { name: "John Doe", actions: 45 },
    { name: "Jane Smith", actions: 38 },
    { name: "Alice Williams", actions: 32 },
  ];

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Most Active Users</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {users.map((user, i) => (
            <div key={i} className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">{user.name}</p>
                <p className="text-sm text-muted-foreground">
                  {user.actions} actions
                </p>
              </div>
              <div className="h-2 w-24 rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${(user.actions / 45) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
