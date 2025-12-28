import { useState } from "react";
import { BookingTour } from "@/models/BookingTour";
import bookingService from "@/service/bookingService";

export const useBookings = () => {
  const [bookings, setBookings] = useState<BookingTour[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Load all bookings
  const loadBookings = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await bookingService.getAllBookings();
      setBookings(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err.message || "Failed to load bookings");
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  // Approve booking
  const approveBooking = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const updatedBooking = await bookingService.approveBooking(id);
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? updatedBooking : b))
      );
      return updatedBooking;
    } catch (err: any) {
      setError(err.message || "Failed to approve booking");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Reject booking
  const rejectBooking = async (id: string, reason: string) => {
    setLoading(true);
    setError(null);
    try {
      const updatedBooking = await bookingService.rejectBooking(id, reason);
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? updatedBooking : b))
      );
      return updatedBooking;
    } catch (err: any) {
      setError(err.message || "Failed to reject booking");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete booking
  const deleteBooking = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await bookingService.deleteBooking(id);
      setBookings((prev) => prev.filter((b) => b.id !== id));
    } catch (err: any) {
      setError(err.message || "Failed to delete booking");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Export booking to PDF
  const exportBooking = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const blob = await bookingService.exportBookingToPDF(id);

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Booking_${id}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      setError(err.message || "Failed to export booking");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    bookings,
    loading,
    error,
    loadBookings,
    approveBooking,
    rejectBooking,
    deleteBooking,
    exportBooking,
  };
};
