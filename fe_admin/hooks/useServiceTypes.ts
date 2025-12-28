import { useState, useCallback } from "react";
import { ServiceType } from "../models/ServiceType";
import { serviceTypeService } from "../service/serviceTypeService";

export const useServiceTypes = () => {
  const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadServiceTypes = useCallback(async () => {
    setLoading(true);
    try {
      const data = await serviceTypeService.getAll();
      setServiceTypes(data);
      setError(null);
    } catch (err) {
      setError("Failed to load service types");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const addServiceType = async (data: Partial<ServiceType>) => {
    setLoading(true);
    try {
      const newItem = await serviceTypeService.create(data);
      setServiceTypes((prev) => [...prev, newItem]);
      return true;
    } catch (err) {
      console.error(err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const editServiceType = async (id: string, data: Partial<ServiceType>) => {
    setLoading(true);
    try {
      const updatedItem = await serviceTypeService.update(id, data);
      setServiceTypes((prev) =>
        prev.map((item) => (item.id === id ? updatedItem : item))
      );
      return true;
    } catch (err) {
      console.error(err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const removeServiceType = async (id: string) => {
    setLoading(true);
    try {
      await serviceTypeService.delete(id);
      setServiceTypes((prev) => prev.filter((item) => item.id !== id));
      return true;
    } catch (err) {
      console.error(err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    serviceTypes,
    loading,
    error,
    loadServiceTypes,
    addServiceType,
    editServiceType,
    removeServiceType,
  };
};
