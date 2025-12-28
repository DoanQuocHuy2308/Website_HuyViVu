import axios from "axios";
import { BookingTour } from "@/models/BookingTour";
import { API_URL } from "../models/url";

const bookingService = {
  // Get all bookings (Admin/Staff)
  getAllBookings: async (): Promise<BookingTour[]> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/booking-tour/all/bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.data;
    } catch (error) {
      console.error("Error fetching bookings:", error);
      throw error;
    }
  },

  // Get booking by ID
  getBookingById: async (id: string): Promise<BookingTour> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${API_URL}/booking-tour/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data.data;
    } catch (error) {
      console.error("Error fetching booking:", error);
      throw error;
    }
  },

  // Approve booking
  approveBooking: async (id: string): Promise<BookingTour> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${API_URL}/booking-tour/approve/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data.data;
    } catch (error) {
      console.error("Error approving booking:", error);
      throw error;
    }
  },

  // Reject booking
  rejectBooking: async (id: string, reason: string): Promise<BookingTour> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.put(
        `${API_URL}/booking-tour/reject/${id}`,
        { reason },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data.data;
    } catch (error) {
      console.error("Error rejecting booking:", error);
      throw error;
    }
  },

  // Delete booking
  deleteBooking: async (id: string): Promise<void> => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/booking-tour/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.error("Error deleting booking:", error);
      throw error;
    }
  },

  // Export booking to PDF
  exportBookingToPDF: async (id: string): Promise<Blob> => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `${API_URL}/booking-tour/export-pdf/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          responseType: "blob",
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error exporting booking:", error);
      throw error;
    }
  },
};

export default bookingService;
