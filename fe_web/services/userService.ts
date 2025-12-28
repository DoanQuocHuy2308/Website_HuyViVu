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

export const userService = {
  getUser: async (id: string) => {
    try {
      const response = await axios.get(`${API_URL}/users/${id}`, getHeaders());
      // API returns data: { success: true, message, data: user }
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  updateProfile: async (id: string, formData: FormData) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(`${API_URL}/users/update/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  changePassword: async (id: string, data: any) => {
    try {
      const response = await axios.put(
        `${API_URL}/users/change-password/${id}`,
        data,
        getHeaders()
      );
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  deactivateAccount: async (id: string) => {
    try {
      const response = await axios.put(
        `${API_URL}/users/update/${id}`,
        { status: "Blocked" },
        getHeaders()
      );
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },
};
