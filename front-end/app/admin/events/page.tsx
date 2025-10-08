"use client";

import { useState } from "react";
import { mockEvents, type Event } from "@/lib/mock-data";
import SummaryCard from "@/components/admin-events/SummaryCards";
import EventsHeader from "@/components/admin-events/EventsHeader";
import EventCard from "@/components/admin-events/EventCard";
import EventDetailDialog from "@/components/admin-events/EventDetailDialog";
import AddEventDialog from "@/components/admin-events/AddEventDialog";
import { AdminLayout } from "@/components/analytics/AdminLayout";

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: "",
    description: "",
    category: "",
    venue: "",
    address: "",
    startDate: "",
    endDate: "",
    isFree: true,
  });

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.category.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === "all") return matchesSearch;
    return matchesSearch && event.status === activeTab;
  });

  const handleAddEvent = () => {
    const event: Event = {
      id: String(events.length + 1),
      title: newEvent.title,
      description: newEvent.description,
      category: newEvent.category,
      location: { venue: newEvent.venue, address: newEvent.address },
      startDate: newEvent.startDate,
      endDate: newEvent.endDate,
      attendees: 0,
      status: "upcoming",
      isFree: newEvent.isFree,
    };
    setEvents([...events, event]);
    setIsAddDialogOpen(false);
    setNewEvent({
      title: "",
      description: "",
      category: "",
      venue: "",
      address: "",
      startDate: "",
      endDate: "",
      isFree: true,
    });
  };

  const handleUpdateStatus = (id: string, status: Event["status"]) => {
    setEvents(
      events.map((event) => (event.id === id ? { ...event, status } : event))
    );
  };

  const handleViewDetails = (event: Event) => {
    setSelectedEvent(event);
    setIsDetailDialogOpen(true);
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter((event) => event.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-primary text-primary-foreground";
      case "ongoing":
        return "bg-green-500/20 text-green-500 border-green-500/30";
      case "completed":
        return "bg-gray-500/20 text-gray-500 border-gray-500/30";
      case "cancelled":
        return "bg-red-500/20 text-red-500 border-red-500/30";
      default:
        return "";
    }
  };

  const statusCounts = {
    all: events.length,
    upcoming: events.filter((e) => e.status === "upcoming").length,
    ongoing: events.filter((e) => e.status === "ongoing").length,
    completed: events.filter((e) => e.status === "completed").length,
  };

  return (
    <AdminLayout>
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Events Management
          </h1>
          <p className="text-muted-foreground">
            Manage city events and activities
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <SummaryCard title="Total Events" value={statusCounts.all} />
        <SummaryCard
          title="Upcoming"
          value={statusCounts.upcoming}
          colorClass="text-primary"
        />
        <SummaryCard
          title="Ongoing"
          value={statusCounts.ongoing}
          colorClass="text-green-500"
        />
        <SummaryCard
          title="Completed"
          value={statusCounts.completed}
          colorClass="text-gray-500"
        />
      </div>

      <EventsHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onAddEventClick={() => setIsAddDialogOpen(true)}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event) => (
          <EventCard
            key={event.id}
            event={event}
            getStatusColor={getStatusColor}
            onViewDetails={handleViewDetails}
            onUpdateStatus={handleUpdateStatus}
            onDeleteEvent={handleDeleteEvent}
          />
        ))}
      </div>

      <EventDetailDialog
        event={selectedEvent}
        isOpen={isDetailDialogOpen}
        onOpenChange={setIsDetailDialogOpen}
        getStatusColor={getStatusColor}
      />

      <AddEventDialog
        isOpen={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        newEvent={newEvent}
        setNewEvent={setNewEvent}
        handleAddEvent={handleAddEvent}
      />
    </div>
    </AdminLayout>
  );
}
