import axios from "axios";
import { TourReviews } from "../models/TourReviews";
import { API_URL } from "../models/url";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };
};

const TourReviewService = {
  getReviewsByTourId: async (tourId: string) => {
    try {
      const response = await axios.get(
        `${API_URL}/tour-reviews/${tourId}`,
        getAuthHeaders()
      );
      return response.data.data;
    } catch (error) {
      console.error("Error fetching reviews:", error);
      return [];
    }
  },

  deleteReview: async (id: string) => {
    try {
      const response = await axios.delete(
        `${API_URL}/tour-reviews/delete/${id}`,
        getAuthHeaders()
      );
      return response.data.success;
    } catch (error) {
      console.error("Error deleting review:", error);
      return false;
    }
  },
};

export default TourReviewService;
