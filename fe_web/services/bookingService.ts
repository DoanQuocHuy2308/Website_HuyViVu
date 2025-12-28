import axios from "axios";
import { API_URL } from "../models/url";

export interface BookingCustomer {
  full_name: string;
  birthday: string;
  age: number;
  gender: string;
  tour_price_id?: string;
  price_applied?: number;
}

export interface CreateBookingData {
  tour_id: string;
  departure_id: string;
  payment_method: string;
  voucher_code?: string;
  transaction_code?: string;
  note?: string;
  adult_quantity: number;
  child_quantity: number;
  toddler_quantity: number;
  infant_quantity: number;
  customers: BookingCustomer[];
}

export interface BookingResponse {
  success: boolean;
  message: string;
  data: any;
}

export const bookingService = {
  createBooking: async (data: CreateBookingData): Promise<BookingResponse> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${API_URL}/booking-tour/create`,
        data,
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

  getMyBookings: async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/booking-tour/my-bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  getBookingById: async (id: string) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/booking-tour/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  cancelBooking: async (id: string) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${API_URL}/booking-tour/cancel/${id}`,
        {},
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

  exportBookingPDF: async (id: string) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `${API_URL}/booking-tour/export-pdf/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          responseType: "blob",
        }
      );
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  // ZaloPay payment methods
  createZaloPayPayment: async (
    bookingId: string,
    amount: number,
    description: string
  ) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${API_URL}/zalopay/create`,
        { bookingId, amount, description },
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

  queryZaloPayStatus: async (appTransId: string) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `${API_URL}/zalopay/status/${appTransId}`,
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
