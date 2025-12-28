import axios from "axios";
import { API_URL } from "@/models/url";

export const profileService = {
  // Get current user profile
  getCurrentProfile: async (userId: string) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/users/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching profile:", error);
      throw error;
    }
  },

  // Update profile information
  updateProfile: async (userId: string, profileData: any) => {
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();

      Object.keys(profileData).forEach((key) => {
        if (
          profileData[key] !== null &&
          profileData[key] !== undefined &&
          profileData[key] !== ""
        ) {
          formData.append(key, profileData[key]);
        }
      });

      const response = await axios.put(
        `${API_URL}/users/update/${userId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      localStorage.setItem("user", JSON.stringify(response.data.user));
      return response.data;
    } catch (error: any) {
      console.error("Error updating profile:", error);
      throw new Error(
        error.response?.data?.message || "Failed to update profile"
      );
    }
  },

  // Update avatar
  updateAvatar: async (userId: string, file: File) => {
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("avatar", file);

      const response = await axios.put(
        `${API_URL}/users/update/${userId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return response.data;
    } catch (error: any) {
      console.error("Error updating avatar:", error);
      throw new Error(
        error.response?.data?.message || "Failed to update avatar"
      );
    }
  },

  // Change password
  changePassword: async (
    userId: string,
    currentPassword: string,
    newPassword: string
  ) => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${API_URL}/users/change-password/${userId}`,
        {
          currentPassword,
          newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (error: any) {
      console.error("Error changing password:", error);
      throw new Error(
        error.response?.data?.message || "Failed to change password"
      );
    }
  },
};
