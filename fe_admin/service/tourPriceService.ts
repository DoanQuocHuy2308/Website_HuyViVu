import axios from "axios";
import { TourPrices } from "../models/TourPrices";
import { API_URL } from "../models/url";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };
};

const TourPriceService = {
  getPricesByDepartureId: async (departureId: string) => {
    try {
      const response = await axios.get(
        `${API_URL}/tour-prices/${departureId}`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching prices:", error);
      return [];
    }
  },

  createPrice: async (departureId: string, data: Partial<TourPrices>) => {
    try {
      const response = await axios.post(
        `${API_URL}/tour-prices/add/${departureId}`,
        data,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error creating price:", error);
      throw error;
    }
  },

  updatePrice: async (id: string, data: Partial<TourPrices>) => {
    try {
      const response = await axios.put(
        `${API_URL}/tour-prices/update/${id}`,
        data,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error updating price:", error);
      throw error;
    }
  },

  deletePrice: async (id: string) => {
    try {
      const response = await axios.delete(
        `${API_URL}/tour-prices/delete/${id}`,
        getAuthHeaders()
      );
      return response.data.success;
    } catch (error) {
      console.error("Error deleting price:", error);
      return false;
    }
  },
};

export default TourPriceService;
