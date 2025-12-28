import axios from "axios";
import { API_URL } from "../models/url";
import { ServiceType } from "../models/ServiceType";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };
};

export const serviceTypeService = {
  getAll: async (): Promise<ServiceType[]> => {
    try {
      const response = await axios.get(
        `${API_URL}/service-type`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching service types:", error);
      throw error;
    }
  },

  getById: async (id: string): Promise<ServiceType> => {
    try {
      const response = await axios.get(
        `${API_URL}/service-type/${id}`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching service type details:", error);
      throw error;
    }
  },

  create: async (data: Partial<ServiceType>): Promise<ServiceType> => {
    try {
      const response = await axios.post(
        `${API_URL}/service-type/add`,
        data,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error creating service type:", error);
      throw error;
    }
  },

  update: async (
    id: string,
    data: Partial<ServiceType>
  ): Promise<ServiceType> => {
    try {
      const response = await axios.put(
        `${API_URL}/service-type/update/${id}`,
        data,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error updating service type:", error);
      throw error;
    }
  },

  delete: async (id: string): Promise<boolean> => {
    try {
      const response = await axios.delete(
        `${API_URL}/service-type/delete/${id}`,
        getAuthHeaders()
      );
      return response.data.success || true;
    } catch (error) {
      console.error("Error deleting service type:", error);
      throw error;
    }
  },
};
