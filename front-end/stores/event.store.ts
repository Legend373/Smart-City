import { create } from "zustand";
import { eventService, type Event } from "@/services/event.service";

interface EventState {
  events: Event[];
  loading: boolean;
  error: string | null;
  fetchEvents: () => Promise<void>;
  fetchUpcoming: () => Promise<void>;
  createEvent: (data: Partial<Event>) => Promise<void>;
  updateEvent: (id: string, data: Partial<Event>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
}

export const useEventStore = create<EventState>((set) => ({
  events: [],
  loading: false,
  error: null,

  fetchEvents: async () => {
    set({ loading: true, error: null });
    try {
      const events = await eventService.getAll();
      set({ events, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  fetchUpcoming: async () => {
    set({ loading: true, error: null });
    try {
      const events = await eventService.getUpcoming();
      set({ events, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  createEvent: async (data: Partial<Event>) => {
    const event = await eventService.create(data);
    set((state) => ({ events: [...state.events, event] }));
  },

  updateEvent: async (id: string, data: Partial<Event>) => {
    const updated = await eventService.update(id, data);
    set((state) => ({
      events: state.events.map((e) => (e.id === id ? updated : e)),
    }));
  },

  deleteEvent: async (id: string) => {
    await eventService.delete(id);
    set((state) => ({
      events: state.events.filter((e) => e.id !== id),
    }));
  },
}));
