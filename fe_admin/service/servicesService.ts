import axios from "axios";
import { Services } from "../models/Services";
import { API_URL } from "../models/url";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      // 'Content-Type': 'multipart/form-data' is set automatically by axios when data is FormData
    },
  };
};

export const servicesService = {
  getAll: async (): Promise<Services[]> => {
    try {
      const response = await axios.get(`${API_URL}/services`);
      return response.data.data;
    } catch (error) {
      console.error("Error fetching services:", error);
      throw error;
    }
  },

  getById: async (id: string): Promise<Services> => {
    try {
      const response = await axios.get(`${API_URL}/services/${id}`);
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching service with id ${id}:`, error);
      throw error;
    }
  },

  create: async (formData: FormData): Promise<Services> => {
    try {
      const response = await axios.post(
        `${API_URL}/services/add`,
        formData,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error creating service:", error);
      throw error;
    }
  },

  update: async (id: string, formData: FormData): Promise<Services> => {
    try {
      const response = await axios.put(
        `${API_URL}/services/update/${id}`,
        formData,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error(`Error updating service with id ${id}:`, error);
      throw error;
    }
  },

  delete: async (id: string): Promise<void> => {
    try {
      await axios.delete(`${API_URL}/services/delete/${id}`, getAuthHeaders());
    } catch (error) {
      console.error(`Error deleting service with id ${id}:`, error);
      throw error;
    }
  },
};
