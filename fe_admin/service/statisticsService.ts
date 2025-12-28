import axios from "axios";
import { API_URL } from "../models/url";
import {
  OverviewStats,
  RevenueStats,
  BookingStats,
  TopTour,
  UserStats,
  VoucherStats,
  MonthlyRevenueData,
  PaymentStats,
  ReviewStats,
  TopCustomer,
  ApiResponse,
} from "../models/Statistics";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };
};

const StatisticsService = {
  getOverview: async (): Promise<OverviewStats> => {
    try {
      const response = await axios.get<ApiResponse<OverviewStats>>(
        `${API_URL}/statistics/overview`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching overview statistics:", error);
      throw error;
    }
  },

  // Get revenue statistics by date range
  getRevenueStats: async (
    startDate?: string,
    endDate?: string
  ): Promise<RevenueStats> => {
    try {
      const params = new URLSearchParams();
      if (startDate) params.append("startDate", startDate);
      if (endDate) params.append("endDate", endDate);

      const response = await axios.get<ApiResponse<RevenueStats>>(
        `${API_URL}/statistics/revenue?${params.toString()}`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching revenue statistics:", error);
      throw error;
    }
  },

  // Get booking statistics
  getBookingStats: async (): Promise<BookingStats> => {
    try {
      const response = await axios.get<ApiResponse<BookingStats>>(
        `${API_URL}/statistics/bookings`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching booking statistics:", error);
      throw error;
    }
  },

  // Get top tours
  getTopTours: async (limit: number = 10): Promise<TopTour[]> => {
    try {
      const response = await axios.get<ApiResponse<TopTour[]>>(
        `${API_URL}/statistics/top-tours?limit=${limit}`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching top tours:", error);
      throw error;
    }
  },

  // Get user statistics
  getUserStats: async (
    startDate?: string,
    endDate?: string
  ): Promise<UserStats> => {
    try {
      const params = new URLSearchParams();
      if (startDate) params.append("startDate", startDate);
      if (endDate) params.append("endDate", endDate);

      const response = await axios.get<ApiResponse<UserStats>>(
        `${API_URL}/statistics/users?${params.toString()}`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching user statistics:", error);
      throw error;
    }
  },

  // Get voucher statistics
  getVoucherStats: async (): Promise<VoucherStats> => {
    try {
      const response = await axios.get<ApiResponse<VoucherStats>>(
        `${API_URL}/statistics/vouchers`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching voucher statistics:", error);
      throw error;
    }
  },

  // Get monthly revenue
  getMonthlyRevenue: async (year?: number): Promise<MonthlyRevenueData[]> => {
    try {
      const currentYear = year || new Date().getFullYear();
      const response = await axios.get<ApiResponse<MonthlyRevenueData[]>>(
        `${API_URL}/statistics/monthly-revenue?year=${currentYear}`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching monthly revenue:", error);
      throw error;
    }
  },

  // Get payment statistics
  getPaymentStats: async (): Promise<PaymentStats> => {
    try {
      const response = await axios.get<ApiResponse<PaymentStats>>(
        `${API_URL}/statistics/payments`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching payment statistics:", error);
      throw error;
    }
  },

  // Get review statistics
  getReviewStats: async (): Promise<ReviewStats> => {
    try {
      const response = await axios.get<ApiResponse<ReviewStats>>(
        `${API_URL}/statistics/reviews`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching review statistics:", error);
      throw error;
    }
  },

  // Get top customers
  getTopCustomers: async (limit: number = 20): Promise<TopCustomer[]> => {
    try {
      const response = await axios.get<ApiResponse<TopCustomer[]>>(
        `${API_URL}/statistics/top-customers?limit=${limit}`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching top customers:", error);
      throw error;
    }
  },
};

export default StatisticsService;
