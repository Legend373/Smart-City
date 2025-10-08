import apiClient from "@/lib/api-client";

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export const authService = {
  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await apiClient.post("/users/register", data);
    return response.data;
  },

  async login(credentials: { email: string; password: string }) {
    const response = await apiClient.post("/users/login", credentials);

    // ✅ The backend returns { success, data: { user, tokens } }
    if (!response.data.success) {
      throw new Error(response.data.message || "Login failed");
    }

    return response.data.data;
  },

  async getProfile(): Promise<User> {
    const response = await apiClient.get("/users/me");
    return response.data.data;
  },

  async updateProfile(data: { name?: string; email?: string }): Promise<User> {
    const response = await apiClient.put("/users/me", data);
    return response.data.data;
  },
};
