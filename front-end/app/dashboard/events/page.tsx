import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { EventsCalendar } from "@/components/events/events-calendar";
import { FeaturedEvents } from "@/components/events/featured-events";
import { EventCategories } from "@/components/events/event-categories";
import { MyEvents } from "@/components/events/my-events";

export default function EventsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-bold">Community Events</h1>
          <p className="text-muted-foreground">
            Discover local events, activities, and community gatherings in your
            area
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 space-y-6">
            <FeaturedEvents />
            <EventsCalendar />
          </div>
          <div className="space-y-6">
            <EventCategories />
            <MyEvents />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
