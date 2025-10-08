import { create } from "zustand";
import { utilityService } from "@/services/utility.service";
import type { Bill, Utility, BillStats } from "@/types/utility.types";

interface UtilityStore {
  // State
  bills: Bill[];
  utilities: Utility[];
  stats: BillStats | null;
  loading: boolean;
  error: string | null;

  // Actions
  fetchAllBills: () => Promise<void>;
  fetchUserBills: (userId: string) => Promise<void>;
  uploadCSV: (csvData: string) => Promise<void>;
  createBill: (billData: Partial<Bill>) => Promise<void>;
  updateBill: (id: string, billData: Partial<Bill>) => Promise<void>;
  deleteBill: (id: string) => Promise<void>;
  payBill: (billId: string, paymentData: any) => Promise<void>;
  fetchStats: () => Promise<void>;
  fetchUtilities: () => Promise<void>;
  startPolling: (userId?: string) => void;
  stopPolling: () => void;
}

let pollingInterval: NodeJS.Timeout | null = null;

export const useUtilityStore = create<UtilityStore>((set, get) => ({
  bills: [],
  utilities: [],
  stats: null,
  loading: false,
  error: null,

  fetchAllBills: async () => {
    set({ loading: true, error: null });
    try {
      const bills = await utilityService.getAllBills();
      set({ bills, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  fetchUserBills: async (userId: string) => {
    set({ loading: true, error: null });
    try {
      const bills = await utilityService.getUserBills(userId);
      set({ bills, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  uploadCSV: async (csvData: string) => {
    set({ loading: true, error: null });
    try {
      await utilityService.uploadBillsCSV(csvData);
      await get().fetchAllBills();
      await get().fetchStats();
      set({ loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  createBill: async (billData: Partial<Bill>) => {
    set({ loading: true, error: null });
    try {
      await utilityService.createBill(billData);
      await get().fetchAllBills();
      await get().fetchStats();
      set({ loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  updateBill: async (id: string, billData: Partial<Bill>) => {
    set({ loading: true, error: null });
    try {
      await utilityService.updateBill(id, billData);
      await get().fetchAllBills();
      set({ loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  deleteBill: async (id: string) => {
    set({ loading: true, error: null });
    try {
      await utilityService.deleteBill(id);
      await get().fetchAllBills();
      await get().fetchStats();
      set({ loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  payBill: async (billId: string, paymentData: any) => {
    set({ loading: true, error: null });
    try {
      await utilityService.payBill(billId, paymentData);
      const { bills } = get();
      const updatedBills = bills.map((bill) =>
        bill.id === billId
          ? { ...bill, status: "paid" as const, paidAt: new Date() }
          : bill
      );
      set({ bills: updatedBills, loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  fetchStats: async () => {
    try {
      const stats = await utilityService.getBillStats();
      set({ stats });
    } catch (error: any) {
      console.error("Error fetching stats:", error);
    }
  },

  fetchUtilities: async () => {
    try {
      const utilities = await utilityService.getAllUtilities();
      set({ utilities });
    } catch (error: any) {
      console.error("Error fetching utilities:", error);
    }
  },

  startPolling: (userId?: string) => {
    if (pollingInterval) return;

    // Initial fetch
    if (userId) {
      get().fetchUserBills(userId);
    } else {
      get().fetchAllBills();
      get().fetchStats();
    }
    get().fetchUtilities();

    // Poll every 30 seconds
    pollingInterval = setInterval(() => {
      if (userId) {
        get().fetchUserBills(userId);
      } else {
        get().fetchAllBills();
        get().fetchStats();
      }
      get().fetchUtilities();
    }, 30000);
  },

  stopPolling: () => {
    if (pollingInterval) {
      clearInterval(pollingInterval);
      pollingInterval = null;
    }
  },
}));
