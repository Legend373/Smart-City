// Utility Service - Handles all API calls for utility bill management
import apiClient from "@/lib/api-client";
import type { Bill, Utility, BillStats } from "@/types/utility.types";

/**
 * Utility service for managing bills and utilities
 */
export const utilityService = {
  // Admin - Get all bills
  getAllBills: async (): Promise<Bill[]> => {
    const response = await apiClient.get("/admin/bills");
    return response.data;
  },

  // Admin - Upload CSV
  uploadBillsCSV: async (
    csvData: string
  ): Promise<{ message: string; bills: Bill[] }> => {
    const response = await apiClient.post("/admin/bills/upload-csv", {
      csvData,
    });
    return response.data;
  },

  // Admin - Create bill
  createBill: async (billData: Partial<Bill>): Promise<Bill> => {
    const response = await apiClient.post("/admin/bills", billData);
    return response.data;
  },

  // Admin - Update bill
  updateBill: async (id: string, billData: Partial<Bill>): Promise<Bill> => {
    const response = await apiClient.put(`/admin/bills/${id}`, billData);
    return response.data;
  },

  // Admin - Delete bill
  deleteBill: async (id: string): Promise<void> => {
    await apiClient.delete(`/admin/bills/${id}`);
  },

  // Admin - Get bill stats
  getBillStats: async (): Promise<BillStats> => {
    const response = await apiClient.get("/admin/bills/stats");
    return response.data;
  },

  // User - Get user bills
  getUserBills: async (userId: string): Promise<Bill[]> => {
    const response = await apiClient.get(`/bills/user/${userId}`);
    return response.data;
  },

  // User - Pay bill
  payBill: async (
    billId: string,
    paymentData: { paymentMethod: string; stripePaymentIntentId?: string }
  ): Promise<Bill> => {
    const response = await apiClient.post(`/bills/${billId}/pay`, paymentData);
    return response.data;
  },

  // Utilities management
  getAllUtilities: async (): Promise<Utility[]> => {
    const response = await apiClient.get("/utilities");
    return response.data;
  },

  getUtility: async (id: string): Promise<Utility> => {
    const response = await apiClient.get(`/utilities/${id}`);
    return response.data;
  },

  createUtility: async (utilityData: Partial<Utility>): Promise<Utility> => {
    const response = await apiClient.post("/utilities", utilityData);
    return response.data;
  },

  updateUtility: async (
    id: string,
    utilityData: Partial<Utility>
  ): Promise<Utility> => {
    const response = await apiClient.put(`/utilities/${id}`, utilityData);
    return response.data;
  },

  deleteUtility: async (id: string): Promise<void> => {
    await apiClient.delete(`/utilities/${id}`);
  },

  addUtilityAlert: async (
    id: string,
    alert: { message: string; severity: "info" | "warning" | "critical" }
  ): Promise<Utility> => {
    const response = await apiClient.post(`/utilities/${id}/alerts`, alert);
    return response.data;
  },

  removeUtilityAlert: async (id: string, alertId: string): Promise<Utility> => {
    const response = await apiClient.delete(
      `/utilities/${id}/alerts/${alertId}`
    );
    return response.data;
  },
};
//export { utilityService } from "./utility.service";
