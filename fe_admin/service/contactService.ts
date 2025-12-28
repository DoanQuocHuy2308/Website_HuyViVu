import axios from "axios";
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

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status: string;
  createdAt: string;
}

const ContactService = {
  getAllContacts: async (): Promise<Contact[]> => {
    try {
      const response = await axios.get(`${API_URL}/contacts`, getAuthHeaders());
      return response.data.data || [];
    } catch (error) {
      console.error("Error fetching contacts:", error);
      throw error;
    }
  },

  getContactById: async (id: string): Promise<Contact> => {
    try {
      const response = await axios.get(
        `${API_URL}/contacts/${id}`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching contact details:", error);
      throw error;
    }
  },

  updateContactStatus: async (id: string, status: string): Promise<Contact> => {
    try {
      const response = await axios.put(
        `${API_URL}/contacts/update-status/${id}`,
        { status },
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error updating contact status:", error);
      throw error;
    }
  },

  deleteContact: async (id: string): Promise<boolean> => {
    try {
      const response = await axios.delete(
        `${API_URL}/contacts/delete/${id}`,
        getAuthHeaders()
      );
      return response.data.success;
    } catch (error) {
      console.error("Error deleting contact:", error);
      throw error;
    }
  },
};

export default ContactService;
