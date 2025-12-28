import { useState, useEffect } from "react";
import { Tour } from "@/models/Tour";
import { tourService } from "@/services/tourService";

export const useTours = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const data = await tourService.getAllTours();
        setTours(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchTours();
  }, []);

  return { tours, loading };
};
