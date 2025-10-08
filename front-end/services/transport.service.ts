import apiClient from "@/lib/api-client";

export interface TransportRoute {
  id: string;
  name: string;
  type: string;
  description: string;
  stops?: string[];
  nextArrival?: string;
}

export interface Schedule {
  routeId: string;
  times: string[];
}

export const transportService = {
  async getAll() {
    const response = await apiClient.get("/transport");
    return response.data.data;
  },

  async getById(id: string) {
    const response = await apiClient.get(`/transport/${id}`);
    return response.data.data;
  },

  async create(data: any) {
    const response = await apiClient.post("/transport", data);
    return response.data.data;
  },

  async update(id: string, data: any) {
    const response = await apiClient.put(`/transport/${id}`, data);
    return response.data.data;
  },

  async delete(id: string) {
    await apiClient.delete(`/transport/${id}`);
  },

  async getRoutes(): Promise<TransportRoute[]> {
    const response = await apiClient.get("/transport/routes");
    return response.data.data || [];
  },

  async getSchedule(routeId: string): Promise<Schedule> {
    const response = await apiClient.get(`/transport/schedule/${routeId}`);
    return response.data.data;
  },

  // New methods for MBTA endpoints
  async getPredictions(stopId: string, routeId?: string) {
    const response = await apiClient.get("/transport/predictions", {
      params: { stopId, routeId },
    });
    return response.data.data;
  },

  async getAlerts(routeId?: string) {
    const response = await apiClient.get("/transport/alerts", {
      params: { routeId },
    });
    return response.data.data;
  },

  async getStops(routeId: string) {
    const response = await apiClient.get(`/transport/stops/${routeId}`);
    return response.data.data;
  },

  async saveFavoriteRoute(data: any) {
    const response = await apiClient.post("/transport/favorites", data);
    return response.data.data;
  },

  async getUserFavorites() {
    const response = await apiClient.get("/transport/favorites");
    return response.data.data;
  },

  async deleteFavoriteRoute(id: string) {
    await apiClient.delete(`/transport/favorites/${id}`);
  },
};
