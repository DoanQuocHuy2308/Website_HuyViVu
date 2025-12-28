import { useState, useRef, useCallback } from "react";
import TourReviewService from "../service/tourReviewService";
import { TourReviews } from "../models/TourReviews";
import { Toast } from "primereact/toast";

export const useTourReviews = () => {
  const [reviews, setReviews] = useState<TourReviews[]>([]);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadReviews = useCallback(async (tourId: string) => {
    try {
      setLoading(true);
      const data = await TourReviewService.getReviewsByTourId(tourId);
      if (data) {
        setReviews(data);
      } else {
        setReviews([]);
      }
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải danh sách đánh giá",
      });
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteReview = async (id: string, tourId: string) => {
    try {
      await TourReviewService.deleteReview(id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa đánh giá",
      });
      await loadReviews(tourId);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa đánh giá thất bại",
      });
      return false;
    }
  };

  return {
    reviews,
    loading,
    toast,
    loadReviews,
    deleteReview,
  };
};
