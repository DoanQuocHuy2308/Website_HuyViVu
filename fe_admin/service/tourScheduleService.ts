import axios from "axios";
import { TourSchedules } from "../models/TourSchedules";
import { API_URL } from "../models/url";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };
};

const TourScheduleService = {
  getSchedulesByTourId: async (tourId: string) => {
    try {
      const response = await axios.get(
        `${API_URL}/tour-schedules/${tourId}`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching schedules:", error);
      return [];
    }
  },

  createSchedule: async (tourId: string, data: Partial<TourSchedules>) => {
    try {
      const response = await axios.post(
        `${API_URL}/tour-schedules/add/${tourId}`,
        data,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error creating schedule:", error);
      throw error;
    }
  },

  updateSchedule: async (id: string, data: Partial<TourSchedules>) => {
    try {
      const response = await axios.put(
        `${API_URL}/tour-schedules/update/${id}`,
        data,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error updating schedule:", error);
      throw error;
    }
  },

  deleteSchedule: async (id: string) => {
    try {
      const response = await axios.delete(
        `${API_URL}/tour-schedules/delete/${id}`,
        getAuthHeaders()
      );
      return response.data.success;
    } catch (error) {
      console.error("Error deleting schedule:", error);
      return false;
    }
  },

  deleteAllSchedules: async (tourId: string) => {
    try {
      const response = await axios.delete(
        `${API_URL}/tour-schedules/delete/${tourId}`,
        getAuthHeaders()
      );
      return response.data.success;
    } catch (error) {
      console.error("Error deleting all schedules:", error);
      return false;
    }
  },
};

export default TourScheduleService;
