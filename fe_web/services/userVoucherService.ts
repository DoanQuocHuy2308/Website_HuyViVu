import axios from "axios";
import { API_URL } from "../models/url";
import { UserVouchers } from "@/models/UserVouchers";

export const userVoucherService = {
  getMyVouchers: async (): Promise<UserVouchers[]> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/user-vouchers/my-vouchers`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.data || [];
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  saveVoucher: async (voucherId: string) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${API_URL}/user-vouchers/save`,
        { voucher_id: voucherId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },
};
