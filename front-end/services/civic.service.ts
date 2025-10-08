import apiClient from "@/lib/api-client";

export interface CivicReport {
  id: string;
  userId: string;
  userEmail: string;
  category: string;
  title: string;
  description: string;
  location: string;
  latitude?: number;
  longitude?: number;
  status: "pending" | "in-progress" | "resolved" | "rejected";
  priority: "low" | "medium" | "high";
  images: string[];
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
}

export interface ReportStats {
  total: number;
  pending: number;
  inProgress: number;
  resolved: number;
}

class CivicService {
  private baseUrl = "/civic";

  async getAllReports(): Promise<CivicReport[]> {
    const { data } = await apiClient.get(`${this.baseUrl}/reports`);
    return data.data;
  }

  async getUserReports(userId: string): Promise<CivicReport[]> {
    const { data } = await apiClient.get(
      `${this.baseUrl}/reports/user/${userId}`
    );
    return data.data;
  }

  async getReportStats(): Promise<ReportStats> {
    const { data } = await apiClient.get(`${this.baseUrl}/reports/stats`);
    return data.data;
  }

  async createReport(
    payload: Partial<CivicReport>,
    files?: File[]
  ): Promise<CivicReport> {
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined) {
        if (typeof value === "object") {
          // stringify objects like location
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value as string);
        }
      }
    });

    if (files) {
      files.forEach((file) => formData.append("images", file));
    }

    const { data } = await apiClient.post(`${this.baseUrl}/reports`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return data.data;
  }

  async updateReportStatus(
    id: string,
    status: string,
    adminNotes?: string
  ): Promise<CivicReport> {
    const { data } = await apiClient.patch(`${this.baseUrl}/reports/${id}`, {
      status,
      adminNotes,
    });
    return data.data;
  }

  async deleteReport(id: string): Promise<void> {
    await apiClient.delete(`${this.baseUrl}/reports/${id}`);
  }

  // async uploadImages(files: File[]): Promise<string[]> {
  //   const formData = new FormData();
  //   files.forEach((file) => formData.append("images", file));

  //   const { data } = await apiClient.post(`${this.baseUrl}/upload`, formData, {
  //     headers: { "Content-Type": "multipart/form-data" },
  //   });

  //   return data.urls;
  // }
}

export const civicService = new CivicService();
