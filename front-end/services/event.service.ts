import apiClient from "@/lib/api-client";

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  category: string;
  imageUrl?: string;
}

export const eventService = {
  async getAll(): Promise<Event[]> {
    const response = await apiClient.get("/events");
    return response.data.data || [];
  },

  async getById(id: string): Promise<Event> {
    const response = await apiClient.get(`/events/${id}`);
    return response.data.data;
  },

  async create(data: Partial<Event>): Promise<Event> {
    const response = await apiClient.post("/events", data);
    return response.data.data;
  },

  async update(id: string, data: Partial<Event>): Promise<Event> {
    const response = await apiClient.put(`/events/${id}`, data);
    return response.data.data;
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/events/${id}`);
  },

  async getUpcoming(): Promise<Event[]> {
    const response = await apiClient.get("/events/upcoming");
    return response.data.data || [];
  },
};
