import { useState, useCallback } from "react";
import axios from "axios";
import { Destinations } from "@/models/Destinations"; // Assuming Destination model name, file was named Destination.ts or Destinations.ts
import { API_URL } from "@/models/url";

export const useDestinations = () => {
  const [destinations, setDestinations] = useState<Destinations[]>([]);
  const [loading, setLoading] = useState(false);

  const loadDestinations = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/destinations`);
      if (response.data && response.data.data) {
        setDestinations(response.data.data);
      }
    } catch (error) {
      console.error("Error loading destinations:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    destinations,
    loading,
    loadDestinations,
  };
};
