import axios from "axios";
import { API_URL } from "../models/url";
import { Banner } from "../models/Banner";

export const bannerService = {
  getActiveBanners: async (): Promise<Banner[]> => {
    try {
      const response = await axios.get(`${API_URL}/banners/active`);
      if (response.data && response.data.data) {
        return response.data.data;
      }
      return [];
    } catch (error) {
      console.error("Error fetching active banners:", error);
      return [];
    }
  },
};
