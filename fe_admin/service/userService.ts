import axios from "axios";
import { API_URL } from "../models/url";
import { Users } from "../models/Users";

const UserService = {
  getAllUsers: async (): Promise<Users[]> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data.data;
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  },

  deleteUser: async (id: string): Promise<boolean> => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/users/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return true;
    } catch (error) {
      console.error("Error deleting user:", error);
      throw error;
    }
  },

  updateUser: async (
    id: string,
    data: FormData | Partial<Users>
  ): Promise<Users> => {
    try {
      const token = localStorage.getItem("token");
      const isFormData = data instanceof FormData;

      const response = await axios.put(`${API_URL}/users/update/${id}`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": isFormData
            ? "multipart/form-data"
            : "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  },

  createUser: async (data: FormData | Partial<Users>): Promise<Users> => {
    try {
      const token = localStorage.getItem("token");
      const isFormData = data instanceof FormData;

      const response = await axios.post(`${API_URL}/users/add`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": isFormData
            ? "multipart/form-data"
            : "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  },
};

export default UserService;
