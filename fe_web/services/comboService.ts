import axios from "axios";
import { API_URL } from "../models/url";
import { Combo } from "../models/Combo";

export const comboService = {
  getAllCombos: async (): Promise<Combo[]> => {
    try {
      const response = await axios.get(`${API_URL}/combos`);
      if (response.data && response.data.data) {
        return response.data.data;
      }
      return [];
    } catch (error) {
      console.error("Error fetching combos:", error);
      return [];
    }
  },
};
