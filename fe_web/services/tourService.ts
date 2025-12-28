import axios from "axios";
import { API_URL } from "../models/url";
import { Tour } from "../models/Tour";

export const tourService = {
  getAllTours: async (): Promise<Tour[]> => {
    try {
      const response = await axios.get(`${API_URL}/tours`);
      if (response.data && response.data.data) {
        return response.data.data;
      }
      return [];
    } catch (error) {
      console.error("Error fetching tours:", error);
      return [];
    }
  },

  getTourById: async (id: string): Promise<Tour | null> => {
    try {
      const response = await axios.get(`${API_URL}/tours/${id}`);
      if (response.data && response.data.data) {
        return response.data.data;
      }
      return null;
    } catch (error) {
      console.error(`Error fetching tour ${id}:`, error);
      return null;
    }
  },
};
