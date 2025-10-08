import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { TransportSchedules } from "@/components/transport/transport-schedules";
import { RouteSearch } from "@/components/transport/route-search";
import { TransportAlerts } from "@/components/transport/transport-alerts";
import { NearbyStops } from "@/components/transport/nearby-stops";

export default function TransportPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold">Public Transport</h1>
          <p className="text-muted-foreground">
            Real-time schedules, route planning, and transport alerts for your
            city
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <RouteSearch />
            <TransportSchedules />
          </div>
          <div className="space-y-6">
            <TransportAlerts />
            <NearbyStops />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
