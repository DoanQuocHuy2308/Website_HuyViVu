import axios from "axios";
import { Payments } from "@/models/Payments";
import { API_URL } from "../models/url";

const paymentService = {
  // Get all payments
  getAllPayments: async (): Promise<Payments[]> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/payments`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.data;
    } catch (error) {
      console.error("Error fetching payments:", error);
      throw error;
    }
  },

  // Update payment
  updatePayment: async (
    id: string,
    data: Partial<Payments>
  ): Promise<Payments> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${API_URL}/payments/update/${id}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data.data;
    } catch (error) {
      console.error("Error updating payment:", error);
      throw error;
    }
  },

  // Delete payment
  deletePayment: async (id: string): Promise<void> => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/payments/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.error("Error deleting payment:", error);
      throw error;
    }
  },

  // Export payments to Excel
  exportPaymentsToExcel: async (): Promise<Blob> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/payments/export`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        responseType: "blob",
      });
      return response.data;
    } catch (error) {
      console.error("Error exporting payments:", error);
      throw error;
    }
  },
};

export default paymentService;
