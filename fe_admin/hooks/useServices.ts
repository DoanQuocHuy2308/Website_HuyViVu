import { useState, useCallback } from "react";
import { Services } from "../models/Services";
import { servicesService } from "../service/servicesService";

export const useServices = () => {
  const [services, setServices] = useState<Services[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadServices = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await servicesService.getAll();
      setServices(data);
    } catch (err) {
      setError("Failed to load services");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const addService = async (formData: FormData) => {
    setLoading(true);
    setError(null);
    try {
      const newService = await servicesService.create(formData);
      setServices((prev) => [...prev, newService]);
      return newService;
    } catch (err) {
      setError("Failed to create service");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const editService = async (id: string, formData: FormData) => {
    setLoading(true);
    setError(null);
    try {
      const updatedService = await servicesService.update(id, formData);
      setServices((prev) =>
        prev.map((s) => (s.id === id ? updatedService : s))
      );
      return updatedService;
    } catch (err) {
      setError("Failed to update service");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeService = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await servicesService.delete(id);
      setServices((prev) => prev.filter((s) => s.id !== id));
      return true;
    } catch (err) {
      setError("Failed to delete service");
      throw err;
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    services,
    loading,
    error,
    loadServices,
    addService,
    editService,
    removeService,
  };
};
