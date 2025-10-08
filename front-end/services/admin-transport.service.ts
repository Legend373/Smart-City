// Admin Transport Service
// Handles all API calls for transport route management

import apiClient from "@/lib/api-client";
import type { TransportRoute, Schedule } from "@/types/transport.types";

// Main service object with all transport management methods
export const adminTransportService = {
  // Route Management Methods
  getAllRoutes: async (): Promise<TransportRoute[]> => {
    const response = await apiClient.get("/admin/transport/routes");
    return response.data.data || [];
  },

  createRoute: async (
    data: Partial<TransportRoute>
  ): Promise<TransportRoute> => {
    const response = await apiClient.post("/admin/transport/routes", data);
    return response.data.data;
  },

  updateRoute: async (
    id: string,
    data: Partial<TransportRoute>
  ): Promise<TransportRoute> => {
    const response = await apiClient.put(`/admin/transport/routes/${id}`, data);
    return response.data.data;
  },

  deleteRoute: async (id: string): Promise<void> => {
    await apiClient.delete(`/admin/transport/routes/${id}`);
  },

  updateRouteStatus: async (
    id: string,
    status: "active" | "delayed" | "suspended"
  ): Promise<TransportRoute> => {
    const response = await apiClient.patch(
      `/admin/transport/routes/${id}/status`,
      { status }
    );
    return response.data.data;
  },

  // Schedule Management Methods
  addSchedule: async (
    routeId: string,
    schedule: Omit<Schedule, "id">
  ): Promise<TransportRoute> => {
    const response = await apiClient.post(
      `/admin/transport/routes/${routeId}/schedules`,
      schedule
    );
    return response.data.data;
  },

  updateSchedule: async (
    routeId: string,
    scheduleId: string,
    schedule: Partial<Schedule>
  ): Promise<TransportRoute> => {
    const response = await apiClient.put(
      `/admin/transport/routes/${routeId}/schedules/${scheduleId}`,
      schedule
    );
    return response.data.data;
  },

  deleteSchedule: async (
    routeId: string,
    scheduleId: string
  ): Promise<TransportRoute> => {
    const response = await apiClient.delete(
      `/admin/transport/routes/${routeId}/schedules/${scheduleId}`
    );
    return response.data.data;
  },

  // Alert Management Methods
  addAlert: async (id: string, message: string): Promise<TransportRoute> => {
    const response = await apiClient.post(
      `/admin/transport/routes/${id}/alerts`,
      { message, severity: "warning" }
    );
    return response.data.data;
  },

  clearAlerts: async (id: string): Promise<TransportRoute> => {
    const response = await apiClient.delete(
      `/admin/transport/routes/${id}/alerts`
    );
    return response.data.data;
  },
};
