import axios from "axios";
import { API_URL } from "../models/url";
import { Regions } from "../models/Regions";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const RegionService = {
  getAllRegions: async () => {
    try {
      const response = await axios.get(`${API_URL}/regions`, {
        headers: getAuthHeaders(),
      });
      return response.data.data;
    } catch (error) {
      console.error("Error fetching regions:", error);
      return [];
    }
  },

  getRegionById: async (id: string) => {
    try {
      const response = await axios.get(`${API_URL}/regions/${id}`, {
        headers: getAuthHeaders(),
      });
      return response.data.data;
    } catch (error) {
      console.error("Error fetching region:", error);
      return null;
    }
  },

  createRegion: async (data: Partial<Regions>) => {
    try {
      const response = await axios.post(`${API_URL}/regions/add`, data, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      console.error("Error creating region:", error);
      throw error;
    }
  },

  updateRegion: async (id: string, data: Partial<Regions>) => {
    try {
      const response = await axios.put(
        `${API_URL}/regions/update/${id}`,
        data,
        {
          headers: getAuthHeaders(),
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error updating region:", error);
      throw error;
    }
  },

  deleteRegion: async (id: string) => {
    try {
      const response = await axios.delete(`${API_URL}/regions/delete/${id}`, {
        headers: getAuthHeaders(),
      });
      return response.data;
    } catch (error) {
      console.error("Error deleting region:", error);
      throw error;
    }
  },
};

export default RegionService;
