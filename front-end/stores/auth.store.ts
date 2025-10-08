import { create } from "zustand";
import { authService, type User } from "@/services/auth.service";
import apiClient from "@/lib/api-client";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
  address?: string;
}
interface AuthState {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  fetchUser: () => Promise<void>;
  updateUser: (data: { name?: string; email?: string }) => Promise<void>;
  initialize: () => Promise<void>;
  verifyOtp: (email: string, otpCode: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  isAuthenticated: false,

  initialize: async () => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const user = await authService.getProfile();
        set({ user, isAuthenticated: true, loading: false });
      } catch (error) {
        localStorage.removeItem("token");
        set({ user: null, isAuthenticated: false, loading: false });
      }
    } else {
      set({ loading: false });
    }
  },
  login: async (email: string, password: string) => {
    try {
      const { user, tokens } = await authService.login({ email, password });

      // ✅ Save tokens in localStorage
      localStorage.setItem("accessToken", tokens.accessToken);
      localStorage.setItem("refreshToken", tokens.refreshToken);
      localStorage.setItem("user", JSON.stringify(user));

      set({ user, isAuthenticated: true });

      if (user.role === "admin") {
        window.location.href = "/admin";
      } else {
        window.location.href = "/dashboard";
      }
    } catch (error: any) {
      console.error("Login error:", error);
      alert(error?.message || "Login failed. Please try again.");
    }
  },

  register: async (name: string, email: string, password: string) => {
    const res = await authService.register({ name, email, password });
    set({ user: res.user, isAuthenticated: false });
  },
  verifyOtp: async (email, otp) => {
    try {
      const res = await apiClient.post("/users/verify-otp", { email, otp });

      // Check success properly
      if (!res.data.success) {
        alert(res.data.message); // OTP invalid or expired
        return;
      }

      // Success: store tokens and user
      const user = res.data.user;
      localStorage.setItem("token", user.accessToken);
      localStorage.setItem("refreshToken", user.refreshToken);

      set({
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          address: user.address,
          role: user.role,
        },
        isAuthenticated: true,
      });

      alert(res.data.message);
      // Redirect to dashboard after verification
      window.location.href = "/dashboard";
    } catch (err: any) {
      console.error(err);
      alert(
        err.response?.data?.message || "OTP verification failed. Try again."
      );
    }
  },

  logout: () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    set({ user: null, isAuthenticated: false });
    window.location.href = "/login";
  },

  fetchUser: async () => {
    try {
      const user = await authService.getProfile();
      set({ user, isAuthenticated: true });
    } catch (error) {
      set({ user: null, isAuthenticated: false });
    }
  },

  updateUser: async (data: { name?: string; email?: string }) => {
    const user = await authService.updateProfile(data);
    set({ user });
  },
}));
