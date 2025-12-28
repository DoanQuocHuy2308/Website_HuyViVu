import axios from "axios";
import { API_URL } from "../models/url";
import { Contacts } from "../models/Contacts";

export const contactService = {
  createContact: async (data: any) => {
    try {
      const response = await axios.post(`${API_URL}/contacts/add`, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};
