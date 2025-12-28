import axios from "axios";
import { Vouchers } from "@/models/Vouchers";
import { API_URL } from "../models/url";

const voucherService = {
  // Get all vouchers
  getAllVouchers: async (): Promise<Vouchers[]> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/vouchers`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.data;
    } catch (error) {
      console.error("Error fetching vouchers:", error);
      throw error;
    }
  },

  getVoucherById: async (id: string): Promise<Vouchers> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/vouchers/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.data;
    } catch (error) {
      console.error("Error fetching voucher:", error);
      throw error;
    }
  },
  createVoucher: async (data: Partial<Vouchers>): Promise<Vouchers> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(`${API_URL}/vouchers/add`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.data;
    } catch (error) {
      console.error("Error creating voucher:", error);
      throw error;
    }
  },

  // Update voucher
  updateVoucher: async (
    id: string,
    data: Partial<Vouchers>
  ): Promise<Vouchers> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${API_URL}/vouchers/update/${id}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data.data;
    } catch (error) {
      console.error("Error updating voucher:", error);
      throw error;
    }
  },

  // Delete voucher
  deleteVoucher: async (id: string): Promise<void> => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/vouchers/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.error("Error deleting voucher:", error);
      throw error;
    }
  },
};

export default voucherService;
