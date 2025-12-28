import axios from "axios";
import { API_URL } from "../models/url";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};
const ContentTypeMultipart = { "Content-Type": "multipart/form-data" };
const DestinationsService = {
  getAllDestinations: async () => {
    try {
      const response = await axios.get(`${API_URL}/destinations`, {
        headers: getAuthHeaders(),
      });
      return response.data.data;
    } catch (error) {
      console.error("Error fetching destinations:", error);
      return [];
    }
  },

  getDestinationById: async (id: string) => {
    try {
      const response = await axios.get(`${API_URL}/destinations/${id}`, {
        headers: getAuthHeaders(),
      });
      return response.data.data;
    } catch (error) {
      console.error("Error fetching destination:", error);
      return null;
    }
  },

  createDestination: async (data: FormData) => {
    try {
      const response = await axios.post(`${API_URL}/destinations/add`, data, {
        headers: {
          ...getAuthHeaders(),
          ...ContentTypeMultipart,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error creating destination:", error);
      throw error;
    }
  },

  updateDestination: async (id: string, data: FormData) => {
    try {
      const response = await axios.put(
        `${API_URL}/destinations/update/${id}`,
        data,
        {
          headers: {
            ...getAuthHeaders(),
            ...ContentTypeMultipart,
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error updating destination:", error);
      throw error;
    }
  },

  deleteDestination: async (id: string) => {
    try {
      const response = await axios.delete(
        `${API_URL}/destinations/delete/${id}`,
        {
          headers: getAuthHeaders(),
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error deleting destination:", error);
      throw error;
    }
  },
};

export default DestinationsService;
