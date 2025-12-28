import axios from "axios";
import { TourImages } from "../models/TourImages";
import { API_URL } from "../models/url";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      // Content-Type is handled automatically by axios for FormData
    },
  };
};

const TourImageService = {
  getImagesByTourId: async (tourId: string) => {
    try {
      const response = await axios.get(
        `${API_URL}/tour-images/${tourId}`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching images:", error);
      return [];
    }
  },

  addImages: async (tourId: string, formData: FormData) => {
    try {
      const response = await axios.post(
        `${API_URL}/tour-images/add/${tourId}`,
        formData,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error upload images:", error);
      throw error;
    }
  },

  deleteImage: async (id: string) => {
    try {
      const response = await axios.delete(
        `${API_URL}/tour-images/delete/${id}`,
        getAuthHeaders()
      );
      return response.data.success;
    } catch (error) {
      console.error("Error deleting image:", error);
      return false;
    }
  },

  updateImage: async (id: string, formData: FormData) => {
    try {
      const response = await axios.put(
        `${API_URL}/tour-images/update/${id}`,
        formData,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error updating image:", error);
      throw error;
    }
  },

  deleteAllImages: async (tourId: string) => {
    try {
      const response = await axios.delete(
        `${API_URL}/tour-images/delete-all/tour/${tourId}`,
        getAuthHeaders()
      );
      return response.data.success;
    } catch (error) {
      console.error("Error deleting all images:", error);
      return false;
    }
  },
};

export default TourImageService;
