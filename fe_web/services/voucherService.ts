import axios from "axios";
import { API_URL } from "@/models/url";

export const voucherService = {
  getValidVouchers: async () => {
    try {
      const response = await axios.get(`${API_URL}/vouchers/public`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },
};
