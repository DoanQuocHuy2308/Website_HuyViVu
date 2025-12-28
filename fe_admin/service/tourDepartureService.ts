import axios from "axios";
import { API_URL } from "../models/url";
import { TourDepartures } from "../models/TourDepartures";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };
};

const TourDepartureService = {
  getDeparturesByTourId: async (tourId: string): Promise<TourDepartures[]> => {
    try {
      const response = await axios.get(
        `${API_URL}/tour-departures/${tourId}`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching tour departures:", error);
      throw error;
    }
  },

  createDeparture: async (
    tourId: string,
    data: Partial<TourDepartures>
  ): Promise<TourDepartures> => {
    try {
      const response = await axios.post(
        `${API_URL}/tour-departures/add/${tourId}`,
        data,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error creating tour departure:", error);
      throw error;
    }
  },

  updateDeparture: async (
    id: string,
    data: Partial<TourDepartures>
  ): Promise<TourDepartures> => {
    try {
      const response = await axios.put(
        `${API_URL}/tour-departures/update/${id}`,
        data,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error updating tour departure:", error);
      throw error;
    }
  },

  deleteDeparture: async (id: string): Promise<boolean> => {
    try {
      await axios.delete(
        `${API_URL}/tour-departures/delete/${id}`,
        getAuthHeaders()
      );
      return true;
    } catch (error) {
      console.error("Error deleting tour departure:", error);
      throw error;
    }
  },

  deleteAllDepartures: async (tourId: string): Promise<boolean> => {
    try {
      await axios.delete(
        `${API_URL}/tour-departures/delete-all/${tourId}`,
        getAuthHeaders()
      );
      return true;
    } catch (error) {
      console.error("Error deleting all tour departures:", error);
      throw error;
    }
  },
};

export default TourDepartureService;
