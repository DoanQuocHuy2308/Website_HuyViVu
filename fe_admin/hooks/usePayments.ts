import { useState } from "react";
import { Payments } from "@/models/Payments";
import paymentService from "@/service/paymentService";

export const usePayments = () => {
  const [payments, setPayments] = useState<Payments[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Load all payments
  const loadPayments = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await paymentService.getAllPayments();
      setPayments(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err.message || "Failed to load payments");
      setPayments([]);
    } finally {
      setLoading(false);
    }
  };

  // Update payment
  const updatePayment = async (id: string, data: Partial<Payments>) => {
    setLoading(true);
    setError(null);
    try {
      const updatedPayment = await paymentService.updatePayment(id, data);
      setPayments((prev) =>
        prev.map((p) => (p.id === id ? updatedPayment : p))
      );
      return updatedPayment;
    } catch (err: any) {
      setError(err.message || "Failed to update payment");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete payment
  const deletePayment = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await paymentService.deletePayment(id);
      setPayments((prev) => prev.filter((p) => p.id !== id));
    } catch (err: any) {
      setError(err.message || "Failed to delete payment");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Export to Excel
  const exportToExcel = async () => {
    setLoading(true);
    setError(null);
    try {
      const blob = await paymentService.exportPaymentsToExcel();

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Payments_${new Date().toISOString().split("T")[0]}.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      setError(err.message || "Failed to export payments");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    payments,
    loading,
    error,
    loadPayments,
    updatePayment,
    deletePayment,
    exportToExcel,
  };
};
