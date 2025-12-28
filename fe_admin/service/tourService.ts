import axios from "axios";
import { API_URL } from "../models/url";
import { Tour } from "../models/Tour";

const getAuthHeaders = (isMultipart = false) => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": isMultipart ? "multipart/form-data" : "application/json",
    },
  };
};

const TourService = {
  getAllTours: async (): Promise<Tour[]> => {
    try {
      const response = await axios.get(`${API_URL}/tours`);
      return response.data.data || [];
    } catch (error) {
      console.error("Error fetching tours:", error);
      throw error;
    }
  },

  getTourById: async (id: string): Promise<Tour> => {
    try {
      const response = await axios.get(`${API_URL}/tours/${id}`);
      return response.data.data;
    } catch (error) {
      console.error("Error fetching tour details:", error);
      throw error;
    }
  },

  createTour: async (data: FormData): Promise<Tour> => {
    try {
      const response = await axios.post(
        `${API_URL}/tours/add`,
        data,
        getAuthHeaders(true)
      );
      return response.data.data;
    } catch (error) {
      console.error("Error creating tour:", error);
      throw error;
    }
  },

  updateTour: async (id: string, data: FormData): Promise<Tour> => {
    try {
      const response = await axios.put(
        `${API_URL}/tours/update/${id}`,
        data,
        getAuthHeaders(true)
      );
      return response.data.data;
    } catch (error) {
      console.error("Error updating tour:", error);
      throw error;
    }
  },

  deleteTour: async (id: string): Promise<boolean> => {
    try {
      const response = await axios.delete(
        `${API_URL}/tours/delete/${id}`,
        getAuthHeaders()
      );
      return response.data.success;
    } catch (error) {
      console.error("Error deleting tour:", error);
      throw error;
    }
  },
};

export default TourService;
