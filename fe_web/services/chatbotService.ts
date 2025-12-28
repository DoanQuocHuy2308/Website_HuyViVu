import axios from "axios";
import { API_URL } from "../models/url";

export interface ChatMessage {
  role: "user" | "bot";
  message: string;
  timestamp: Date;
}

export const chatbotService = {
  sendMessage: async (message: string): Promise<ChatMessage> => {
    try {
      const response = await axios.post(`${API_URL}/chatbot/message`, {
        message,
      });
      return {
        role: "bot",
        message: response.data.data.message,
        timestamp: new Date(response.data.data.timestamp),
      };
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  clearHistory: async (): Promise<void> => {
    try {
      await axios.delete(`${API_URL}/chatbot/history`);
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },
};
