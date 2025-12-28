import axios from "axios";
import { API_URL } from "../models/url";
import { Destination } from "../models/Destination";

export const destinationService = {
  getAllDestinations: async (): Promise<Destination[]> => {
    try {
      const response = await axios.get(`${API_URL}/destinations`);
      if (response.data && response.data.data) {
        return response.data.data;
      }
      return [];
    } catch (error) {
      console.error("Error fetching destinations:", error);
      return [];
    }
  },

  getDestinationById: async (id: string): Promise<Destination | null> => {
    try {
      const response = await axios.get(`${API_URL}/destinations/${id}`);
      if (response.data && response.data.data) {
        return response.data.data;
      }
      return null;
    } catch (error) {
      console.error(`Error fetching destination ${id}:`, error);
      return null;
    }
  },
};
