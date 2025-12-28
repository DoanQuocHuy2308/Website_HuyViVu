import { useState, useCallback } from "react";
import { Supplier } from "../models/Suppliers";
import { suppliersService } from "../service/suppliersService";

export const useSuppliers = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadSuppliers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await suppliersService.getAll();
      setSuppliers(data);
    } catch (err) {
      setError("Failed to load suppliers");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const addSupplier = async (supplier: Omit<Supplier, "id">) => {
    setLoading(true);
    setError(null);
    try {
      const newSupplier = await suppliersService.create(supplier);
      setSuppliers((prev) => [...prev, newSupplier]);
      return newSupplier;
    } catch (err) {
      setError("Failed to create supplier");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const editSupplier = async (id: string, supplier: Partial<Supplier>) => {
    setLoading(true);
    setError(null);
    try {
      const updatedSupplier = await suppliersService.update(id, supplier);
      setSuppliers((prev) =>
        prev.map((s) => (s.id === id ? updatedSupplier : s))
      );
      return updatedSupplier;
    } catch (err) {
      setError("Failed to update supplier");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeSupplier = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await suppliersService.delete(id);
      setSuppliers((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      setError("Failed to delete supplier");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    suppliers,
    loading,
    error,
    loadSuppliers,
    addSupplier,
    editSupplier,
    removeSupplier,
  };
};
