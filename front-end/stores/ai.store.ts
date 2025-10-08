"use client";

import { create } from "zustand";
import { aiService } from "@/services/ai.service";

interface AIState {
  loading: boolean;
  generateResponse: (message: string) => Promise<string | null>;
}

export const useAIStore = create<AIState>((set) => ({
  loading: false,

  generateResponse: async (message: string) => {
    set({ loading: true });
    try {
      const response = await aiService.chat(message);
      return response.response; // ✅ not `message`
    } catch (error: any) {
      console.error("AI Error:", error.response?.data || error.message);
      return (
        "⚠️ AI service error: " +
        (error.response?.data?.message || error.message)
      );
    } finally {
      set({ loading: false });
    }
  },
}));
