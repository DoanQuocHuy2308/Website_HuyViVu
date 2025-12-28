import axios from "axios";
import { API_URL } from "../models/url";

const getHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const favoriteService = {
  getMyFavorites: async () => {
    try {
      const response = await axios.get(
        `${API_URL}/favorite-tours`,
        getHeaders()
      );
      return response.data.data;
    } catch (error) {
      return [];
    }
  },

  addFavorite: async (tourId: string) => {
    try {
      const response = await axios.post(
        `${API_URL}/favorite-tours/add`,
        { tourId },
        getHeaders()
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  removeFavorite: async (tourId: string) => {
    try {
      const response = await axios.delete(
        `${API_URL}/favorite-tours/remove/${tourId}`,
        getHeaders()
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  checkFavorite: async (tourId: string) => {
    try {
      const response = await axios.get(
        `${API_URL}/favorite-tours/check/${tourId}`,
        getHeaders()
      );
      return response.data.isFavorite;
    } catch (error) {
      return false;
    }
  },
};
