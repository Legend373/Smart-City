"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Calendar, X } from "lucide-react";

export function EventsCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 2, 1)); // March 2025
  const [events, setEvents] = useState<
    {
      country: string;
      iso: string;
      year: number;
      date: string;
      day: string;
      name: string;
      type: string;
      name_amharic: string;
    }[]
  >([]);
  const [selectedDayEvents, setSelectedDayEvents] = useState<
    {
      name: string;
      name_amharic: string;
      type: string;
    }[]
  >([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch("https://api.ethioall.com/events/api");
        const data = await res.json();
        setEvents(data);
      } catch (error) {
        console.error("Failed to fetch events:", error);
      }
    };
    fetchEvents();
  }, []);

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();
  const firstDayOfWeek = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const getDaysArray = () => {
    const days = [];
    for (let i = 0; i < firstDayOfWeek; i++) days.push(null);
    for (let day = 1; day <= daysInMonth; day++) days.push(day);
    return days;
  };

  const getEventsForDay = (day: number) =>
    events.filter((event) => {
      const eventDate = new Date(event.date);
      return (
        eventDate.getFullYear() === currentDate.getFullYear() &&
        eventDate.getMonth() === currentDate.getMonth() &&
        eventDate.getDate() === day
      );
    });

  const getCategoryColor = (type: string) => {
    switch (type) {
      case "PUBLIC_HOLIDAY":
        return "bg-blue-500";
      default:
        return "bg-gray-500";
    }
  };

  const handlePrevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const handleDayClick = (day: number) => {
    const dayEvents = getEventsForDay(day).map((e) => ({
      name: e.name,
      name_amharic: e.name_amharic,
      type: e.type,
    }));
    if (dayEvents.length > 0) {
      setSelectedDayEvents(dayEvents);
      setIsModalOpen(true);
    }
  };

  const monthLabel = currentDate.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <Card className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold">Events Calendar</h2>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={handlePrevMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="font-medium px-4">{monthLabel}</span>
            <Button variant="outline" size="sm" onClick={handleNextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Weekdays */}
        <div className="grid grid-cols-7 gap-1 mb-4">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div
              key={day}
              className="p-2 text-center text-sm font-medium text-muted-foreground"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1">
          {getDaysArray().map((day, index) => (
            <div
              key={index}
              className={`min-h-[80px] p-1 border border-border rounded-lg cursor-pointer ${
                day ? "bg-background hover:bg-accent/50" : "bg-muted/30"
              }`}
              onClick={() => day && handleDayClick(day)}
            >
              {day && (
                <>
                  <div className="text-sm font-medium mb-1">{day}</div>
                  <div className="space-y-1">
                    {getEventsForDay(day).map((event, eventIndex) => (
                      <div
                        key={eventIndex}
                        className={`text-xs p-1 rounded text-white ${getCategoryColor(
                          event.type
                        )}`}
                        title={`${event.name} (${event.name_amharic})`}
                      >
                        <div className="truncate">{event.name}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-2">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span className="text-xs">Public Holiday</span>
          </div>
        </div>
      </Card>

      {/* Modal for showing Amharic names */}
      {isModalOpen && (
        <div className="fixed inset-0  z-50 flex items-center justify-center bg-black/50">
          <div className="bg-black border-4 border-blue-500  rounded-lg p-6 w-80 max-w-full relative shadow-lg">
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-2 right-2"
              onClick={() => setIsModalOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
            <h3 className="text-lg font-bold mb-4">Events</h3>
            <div className="space-y-3">
              {selectedDayEvents.map((event, idx) => (
                <div key={idx} className="p-2 border rounded-lg bg-gray-50">
                  <div className="text-black font-semibold">{event.name}</div>
                  <div className="text-xl font-bold text-blue-600 mt-1">
                    {event.name_amharic}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
