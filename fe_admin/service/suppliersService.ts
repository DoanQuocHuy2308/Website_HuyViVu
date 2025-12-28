import axios from "axios";
import { Supplier } from "../models/Suppliers";
import { API_URL } from "../models/url";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const suppliersService = {
  getAll: async (): Promise<Supplier[]> => {
    try {
      const response = await axios.get(API_URL+"/suppliers");
      return response.data.data;
    } catch (error) {
      console.error("Error fetching suppliers:", error);
      throw error;
    }
  },

  getById: async (id: string): Promise<Supplier> => {
    try {
      const response = await axios.get(`${API_URL}/suppliers/${id}`);
      return response.data.data;
    } catch (error) {
      console.error(`Error fetching supplier with id ${id}:`, error);
      throw error;
    }
  },

  create: async (supplier: Omit<Supplier, "id">): Promise<Supplier> => {
    try {
      const response = await axios.post(
        `${API_URL}/suppliers/add`,
        supplier,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error creating supplier:", error);
      throw error;
    }
  },

  update: async (
    id: string,
    supplier: Partial<Supplier>
  ): Promise<Supplier> => {
    try {
      const response = await axios.put(
        `${API_URL}/suppliers/update/${id}`,
        supplier,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error(`Error updating supplier with id ${id}:`, error);
      throw error;
    }
  },

  delete: async (id: string): Promise<void> => {
    try {
      await axios.delete(`${API_URL}/suppliers/delete/${id}`, getAuthHeaders());
    } catch (error) {
      console.error(`Error deleting supplier with id ${id}:`, error);
      throw error;
    }
  },
};
