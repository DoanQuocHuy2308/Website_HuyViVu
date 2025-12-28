import axios from "axios";
import { TourNotes } from "../models/TourNotes";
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

const TourNoteService = {
  getNotesByTourId: async (tourId: string) => {
    try {
      const response = await axios.get(
        `${API_URL}/tour-notes/${tourId}`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching notes:", error);
      return [];
    }
  },

  createNote: async (tourId: string, data: Partial<TourNotes>) => {
    try {
      const response = await axios.post(
        `${API_URL}/tour-notes/add/${tourId}`,
        data,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error creating note:", error);
      throw error;
    }
  },

  updateNote: async (id: string, data: Partial<TourNotes>) => {
    try {
      const response = await axios.put(
        `${API_URL}/tour-notes/update/${id}`,
        data,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error updating note:", error);
      throw error;
    }
  },

  deleteNote: async (id: string) => {
    try {
      const response = await axios.delete(
        `${API_URL}/tour-notes/delete/${id}`,
        getAuthHeaders()
      );
      return response.data.success;
    } catch (error) {
      console.error("Error deleting note:", error);
      return false;
    }
  },

  deleteAllNotes: async (tourId: string) => {
    try {
      const response = await axios.delete(
        `${API_URL}/tour-notes/delete-all/${tourId}`,
        getAuthHeaders()
      );
      return response.data.success;
    } catch (error) {
      console.error("Error deleting all notes:", error);
      return false;
    }
  },
};

export default TourNoteService;
