import axios from "axios";
import { API_URL } from "../models/url";
import { TourType } from "../models/TourTypes";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };
};

const TourTypeService = {
  getAllTourTypes: async (): Promise<TourType[]> => {
    try {
      const response = await axios.get(`${API_URL}/tour-types`);
      return response.data.data || [];
    } catch (error) {
      console.error("Error fetching tour types:", error);
      throw error;
    }
  },

  createTourType: async (data: Partial<TourType>): Promise<TourType> => {
    try {
      const response = await axios.post(
        `${API_URL}/tour-types/add`,
        data,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error creating tour type:", error);
      throw error;
    }
  },

  updateTourType: async (
    id: string,
    data: Partial<TourType>
  ): Promise<TourType> => {
    try {
      const response = await axios.put(
        `${API_URL}/tour-types/update/${id}`,
        data,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error updating tour type:", error);
      throw error;
    }
  },

  deleteTourType: async (id: string): Promise<boolean> => {
    try {
      const response = await axios.delete(
        `${API_URL}/tour-types/delete/${id}`,
        getAuthHeaders()
      );
      return response.data.success;
    } catch (error) {
      console.error("Error deleting tour type:", error);
      throw error;
    }
  },
};

export default TourTypeService;
