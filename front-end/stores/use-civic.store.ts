import { create } from "zustand";
import { civicService, type CivicReport } from "@/services/civic.service";

interface CivicState {
  reports: CivicReport[];
  loading: boolean;
  error: string | null;
  stats: {
    total: number;
    pending: number;
    inProgress: number;
    resolved: number;
  } | null;

  // Admin actions
  fetchAllReports: () => Promise<void>;
  fetchReportStats: () => Promise<void>;
  updateReportStatus: (
    id: string,
    status: string,
    adminNotes?: string
  ) => Promise<void>;
  deleteReport: (id: string) => Promise<void>;

  // User actions
  createReport: (
    payload: Partial<CivicReport>,
    files?: File[]
  ) => Promise<void>;
  fetchUserReports: (userId: string) => Promise<void>;
}

export const useCivicStore = create<CivicState>((set, get) => ({
  reports: [],
  loading: false,
  error: null,
  stats: null,

  fetchAllReports: async () => {
    set({ loading: true, error: null });
    try {
      const reports = await civicService.getAllReports();
      set({ reports, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  fetchReportStats: async () => {
    try {
      const stats = await civicService.getReportStats();
      set({ stats });
    } catch (error: any) {
      console.error("Failed to fetch stats:", error);
    }
  },

  updateReportStatus: async (
    id: string,
    status: string,
    adminNotes?: string
  ) => {
    try {
      const updated = await civicService.updateReportStatus(
        id,
        status,
        adminNotes
      );
      set((state) => ({
        reports: state.reports.map((r) => (r.id === id ? updated : r)),
      }));
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },

  deleteReport: async (id: string) => {
    try {
      await civicService.deleteReport(id);
      set((state) => ({
        reports: state.reports.filter((r) => r.id !== id),
      }));
    } catch (error: any) {
      set({ error: error.message });
      throw error;
    }
  },

  createReport: async (payload: Partial<CivicReport>, files?: File[]) => {
    set({ loading: true, error: null });
    try {
      const report = await civicService.createReport(payload, files);
      set((state) => ({
        reports: [report, ...state.reports],
        loading: false,
      }));
    } catch (error: any) {
      set({
        error: error.message || "Failed to create report",
        loading: false,
      });
      throw error;
    }
  },

  fetchUserReports: async (userId: string) => {
    set({ loading: true, error: null });
    try {
      const reports = await civicService.getUserReports(userId);
      set({ reports, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },
}));
