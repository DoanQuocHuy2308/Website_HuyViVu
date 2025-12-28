import { useState, useRef } from "react";
import { Toast } from "primereact/toast";
import TourDepartureService from "../service/tourDepartureService";
import { TourDepartures } from "../models/TourDepartures";

export const useTourDepartures = () => {
  const [departures, setDepartures] = useState<TourDepartures[]>([]);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadDepartures = async (tourId: string) => {
    setLoading(true);
    try {
      const data = await TourDepartureService.getDeparturesByTourId(tourId);
      setDepartures(data);
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải danh sách lịch khởi hành",
        life: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  const createDeparture = async (
    tourId: string,
    data: Partial<TourDepartures>
  ) => {
    try {
      await TourDepartureService.createDeparture(tourId, data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã thêm lịch khởi hành",
        life: 3000,
      });
      loadDepartures(tourId);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Thêm lịch khởi hành thất bại",
        life: 3000,
      });
      return false;
    }
  };

  const updateDeparture = async (
    id: string,
    tourId: string,
    data: Partial<TourDepartures>
  ) => {
    try {
      await TourDepartureService.updateDeparture(id, data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Cập nhật lịch khởi hành thành công",
        life: 3000,
      });
      loadDepartures(tourId);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Cập nhật lịch khởi hành thất bại",
        life: 3000,
      });
      return false;
    }
  };

  const deleteDeparture = async (id: string, tourId: string) => {
    try {
      await TourDepartureService.deleteDeparture(id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa lịch khởi hành",
        life: 3000,
      });
      loadDepartures(tourId);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa lịch khởi hành thất bại",
        life: 3000,
      });
      return false;
    }
  };

  const deleteAllDepartures = async (tourId: string) => {
    try {
      await TourDepartureService.deleteAllDepartures(tourId);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa tất cả lịch khởi hành",
        life: 3000,
      });
      loadDepartures(tourId);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa tất cả thất bại",
        life: 3000,
      });
      return false;
    }
  };

  return {
    departures,
    loading,
    toast,
    loadDepartures,
    createDeparture,
    updateDeparture,
    deleteDeparture,
    deleteAllDepartures,
    setDepartures, // Exporting setter if manual manipulation is needed (rare but useful)
  };
};
