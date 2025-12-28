import { useState } from "react";
import { Vouchers } from "@/models/Vouchers";
import voucherService from "@/service/voucherService";

export const useVouchers = () => {
  const [vouchers, setVouchers] = useState<Vouchers[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Load all vouchers
  const loadVouchers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await voucherService.getAllVouchers();
      setVouchers(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err.message || "Failed to load vouchers");
      setVouchers([]); 
    } finally {
      setLoading(false);
    }
  };

  // Create voucher
  const createVoucher = async (data: Partial<Vouchers>) => {
    setLoading(true);
    setError(null);
    try {
      const newVoucher = await voucherService.createVoucher(data);
      setVouchers((prev) => [...prev, newVoucher]);
      return newVoucher;
    } catch (err: any) {
      setError(err.message || "Failed to create voucher");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update voucher
  const updateVoucher = async (id: string, data: Partial<Vouchers>) => {
    setLoading(true);
    setError(null);
    try {
      const updatedVoucher = await voucherService.updateVoucher(id, data);
      setVouchers((prev) =>
        prev.map((v) => (v.id === id ? updatedVoucher : v))
      );
      return updatedVoucher;
    } catch (err: any) {
      setError(err.message || "Failed to update voucher");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete voucher
  const deleteVoucher = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await voucherService.deleteVoucher(id);
      setVouchers((prev) => prev.filter((v) => v.id !== id));
    } catch (err: any) {
      setError(err.message || "Failed to delete voucher");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    vouchers,
    loading,
    error,
    loadVouchers,
    createVoucher,
    updateVoucher,
    deleteVoucher,
  };
};
