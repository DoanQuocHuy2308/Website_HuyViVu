import { useState, useEffect, useRef } from "react";
import TourService from "../service/tourService";
import { Tour } from "../models/Tour";
import { Toast } from "primereact/toast";

export const useTours = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadTours = async () => {
    try {
      setLoading(true);
      const data = await TourService.getAllTours();
      setTours(data);
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải danh sách tour",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTours();
  }, []);

  const createTour = async (data: FormData) => {
    try {
      await TourService.createTour(data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã thêm tour mới",
      });
      await loadTours();
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Thêm tour thất bại",
      });
      return false;
    }
  };

  const updateTour = async (id: string, data: FormData) => {
    try {
      await TourService.updateTour(id, data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Cập nhật tour thành công",
      });
      await loadTours();
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Cập nhật tour thất bại",
      });
      return false;
    }
  };

  const deleteTour = async (id: string) => {
    try {
      await TourService.deleteTour(id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa tour",
      });
      await loadTours();
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa tour thất bại",
      });
      return false;
    }
  };

  return {
    tours,
    loading,
    toast,
    loadTours,
    createTour,
    updateTour,
    deleteTour,
  };
};
