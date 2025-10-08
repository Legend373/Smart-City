import apiClient from "@/lib/api-client";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatResponse {
  response: string; // backend sends `response`
}

export const aiService = {
  async chat(message: string): Promise<ChatResponse> {
    const response = await apiClient.post("/ai/chat", {
      messages: [{ role: "user", content: message }],
    });

    console.log("AI response:", response.data);

    // response.data = { success: true, data: { response: "..." } }
    return response.data.data; // ✅ contains { response }
  },
};
