import axios from "axios";
import { API_URL } from "../models/url";
import { Banners } from "../models/Banners";

const getAuthHeaders = (isMultipart = false) => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": isMultipart ? "multipart/form-data" : "application/json",
    },
  };
};

export const bannerService = {
  getAllBanners: async (): Promise<Banners[]> => {
    try {
      const response = await axios.get(`${API_URL}/banners`, getAuthHeaders());
      return response.data.data;
    } catch (error) {
      console.error("Error fetching banners:", error);
      throw error;
    }
  },

  getBannerById: async (id: string): Promise<Banners> => {
    try {
      const response = await axios.get(
        `${API_URL}/banners/${id}`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching banner details:", error);
      throw error;
    }
  },

  createBanner: async (data: FormData): Promise<Banners> => {
    try {
      const response = await axios.post(
        `${API_URL}/banners/add`,
        data,
        getAuthHeaders(true)
      );
      return response.data.data;
    } catch (error) {
      console.error("Error creating banner:", error);
      throw error;
    }
  },

  updateBanner: async (id: string, data: FormData): Promise<Banners> => {
    try {
      const response = await axios.put(
        `${API_URL}/banners/update/${id}`,
        data,
        getAuthHeaders(true)
      );
      return response.data.data;
    } catch (error) {
      console.error("Error updating banner:", error);
      throw error;
    }
  },

  deleteBanner: async (id: string): Promise<boolean> => {
    try {
      const response = await axios.delete(
        `${API_URL}/banners/delete/${id}`,
        getAuthHeaders()
      );
      return response.data.success || true;
    } catch (error) {
      console.error("Error deleting banner:", error);
      throw error;
    }
  },
};
