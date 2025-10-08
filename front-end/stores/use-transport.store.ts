import { create } from "zustand";
import apiClient from "@/lib/api-client";
import type { TransportRoute } from "@/types/transport.types";

interface TransportState {
  routes: TransportRoute[];
  loading: boolean;
  error: string | null;
  fetchRoutes: () => Promise<void>;
}

export const useTransportStore = create<TransportState>((set) => ({
  routes: [],
  loading: false,
  error: null,

  fetchRoutes: async () => {
    set({ loading: true, error: null });
    try {
      const response = await apiClient.get("/transport/routes");
      set({ routes: response.data.data || [], loading: false });
    } catch (error: any) {
      set({ error: error.message || "Failed to fetch routes", loading: false });
    }
  },
}));
