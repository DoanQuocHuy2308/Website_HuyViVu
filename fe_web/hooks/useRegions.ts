import { useState, useCallback } from "react";
import axios from "axios";
import { Regions } from "@/models/Regions";
import { API_URL } from "@/models/url";

export const useRegions = () => {
  const [regions, setRegions] = useState<Regions[]>([]);
  const [loading, setLoading] = useState(false);

  const loadRegions = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/regions`);
      if (response.data && response.data.data) {
        setRegions(response.data.data);
      }
    } catch (error) {
      console.error("Error loading regions:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    regions,
    loading,
    loadRegions,
  };
};
