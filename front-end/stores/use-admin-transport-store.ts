import { create } from "zustand";
import { adminTransportService } from "@/services/admin-transport.service";
import type { TransportRoute, Schedule } from "@/types/transport.types";

interface AdminTransportState {
  routes: TransportRoute[];
  loading: boolean;
  error: string | null;

  // Actions
  fetchRoutes: () => Promise<void>;
  createRoute: (data: Partial<TransportRoute>) => Promise<void>;
  updateRoute: (id: string, data: Partial<TransportRoute>) => Promise<void>;
  deleteRoute: (id: string) => Promise<void>;
  updateRouteStatus: (
    id: string,
    status: "active" | "delayed" | "suspended"
  ) => Promise<void>;
  addSchedule: (
    routeId: string,
    schedule: Omit<Schedule, "id">
  ) => Promise<void>;
  updateSchedule: (
    routeId: string,
    scheduleId: string,
    schedule: Partial<Schedule>
  ) => Promise<void>;
  deleteSchedule: (routeId: string, scheduleId: string) => Promise<void>;
  addAlert: (id: string, message: string) => Promise<void>;
  clearAlerts: (id: string) => Promise<void>;
}

export const useAdminTransportStore = create<AdminTransportState>(
  (set, get) => ({
    routes: [],
    loading: false,
    error: null,

    fetchRoutes: async () => {
      set({ loading: true, error: null });
      try {
        const routes = await adminTransportService.getAllRoutes();
        set({ routes, loading: false });
      } catch (error: any) {
        set({
          error: error.message || "Failed to fetch routes",
          loading: false,
        });
      }
    },

    createRoute: async (data) => {
      set({ loading: true, error: null });
      try {
        const newRoute = await adminTransportService.createRoute(data);
        set((state) => ({
          routes: [...state.routes, newRoute],
          loading: false,
        }));
      } catch (error: any) {
        set({
          error: error.message || "Failed to create route",
          loading: false,
        });
        throw error;
      }
    },

    updateRoute: async (id, data) => {
      set({ loading: true, error: null });
      try {
        const updatedRoute = await adminTransportService.updateRoute(id, data);
        set((state) => ({
          routes: state.routes.map((r) => (r.id === id ? updatedRoute : r)),
          loading: false,
        }));
      } catch (error: any) {
        set({
          error: error.message || "Failed to update route",
          loading: false,
        });
        throw error;
      }
    },

    deleteRoute: async (id) => {
      set({ loading: true, error: null });
      try {
        await adminTransportService.deleteRoute(id);
        set((state) => ({
          routes: state.routes.filter((r) => r.id !== id),
          loading: false,
        }));
      } catch (error: any) {
        set({
          error: error.message || "Failed to delete route",
          loading: false,
        });
        throw error;
      }
    },

    updateRouteStatus: async (id, status) => {
      try {
        const updatedRoute = await adminTransportService.updateRouteStatus(
          id,
          status
        );
        set((state) => ({
          routes: state.routes.map((r) => (r.id === id ? updatedRoute : r)),
        }));
      } catch (error: any) {
        set({ error: error.message || "Failed to update status" });
        throw error;
      }
    },

    addSchedule: async (routeId, schedule) => {
      try {
        const updatedRoute = await adminTransportService.addSchedule(
          routeId,
          schedule
        );
        set((state) => ({
          routes: state.routes.map((r) =>
            r.id === routeId ? updatedRoute : r
          ),
        }));
      } catch (error: any) {
        set({ error: error.message || "Failed to add schedule" });
        throw error;
      }
    },

    updateSchedule: async (routeId, scheduleId, schedule) => {
      try {
        const updatedRoute = await adminTransportService.updateSchedule(
          routeId,
          scheduleId,
          schedule
        );
        set((state) => ({
          routes: state.routes.map((r) =>
            r.id === routeId ? updatedRoute : r
          ),
        }));
      } catch (error: any) {
        set({ error: error.message || "Failed to update schedule" });
        throw error;
      }
    },

    deleteSchedule: async (routeId, scheduleId) => {
      try {
        const updatedRoute = await adminTransportService.deleteSchedule(
          routeId,
          scheduleId
        );
        set((state) => ({
          routes: state.routes.map((r) =>
            r.id === routeId ? updatedRoute : r
          ),
        }));
      } catch (error: any) {
        set({ error: error.message || "Failed to delete schedule" });
        throw error;
      }
    },

    addAlert: async (id, message) => {
      try {
        const updatedRoute = await adminTransportService.addAlert(id, message);
        set((state) => ({
          routes: state.routes.map((r) => (r.id === id ? updatedRoute : r)),
        }));
      } catch (error: any) {
        set({ error: error.message || "Failed to add alert" });
        throw error;
      }
    },

    clearAlerts: async (id) => {
      try {
        const updatedRoute = await adminTransportService.clearAlerts(id);
        set((state) => ({
          routes: state.routes.map((r) => (r.id === id ? updatedRoute : r)),
        }));
      } catch (error: any) {
        set({ error: error.message || "Failed to clear alerts" });
        throw error;
      }
    },
  })
);
