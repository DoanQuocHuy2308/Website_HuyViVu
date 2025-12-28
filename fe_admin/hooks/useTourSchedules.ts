import { useState, useRef, useCallback } from "react";
import TourScheduleService from "../service/tourScheduleService";
import { TourSchedules } from "../models/TourSchedules";
import { Toast } from "primereact/toast";

export const useTourSchedules = () => {
  const [schedules, setSchedules] = useState<TourSchedules[]>([]);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadSchedules = useCallback(async (tourId: string) => {
    try {
      setLoading(true);
      const data = await TourScheduleService.getSchedulesByTourId(tourId);
      if (data) {
        // Sort by day_number ascending
        const sorted = data.sort(
          (a: TourSchedules, b: TourSchedules) => a.day_number - b.day_number
        );
        setSchedules(sorted);
      } else {
        setSchedules([]);
      }
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải lịch trình tour",
      });
      setSchedules([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const createSchedule = async (
    tourId: string,
    data: Partial<TourSchedules>
  ) => {
    try {
      await TourScheduleService.createSchedule(tourId, data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã thêm lịch trình mới",
      });
      await loadSchedules(tourId);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Thêm lịch trình thất bại",
      });
      return false;
    }
  };

  const updateSchedule = async (
    id: string,
    tourId: string,
    data: Partial<TourSchedules>
  ) => {
    try {
      await TourScheduleService.updateSchedule(id, data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Cập nhật lịch trình thành công",
      });
      await loadSchedules(tourId);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Cập nhật thất bại",
      });
      return false;
    }
  };

  const deleteSchedule = async (id: string, tourId: string) => {
    try {
      await TourScheduleService.deleteSchedule(id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa lịch trình",
      });
      await loadSchedules(tourId);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa thất bại",
      });
      return false;
    }
  };

  const deleteAllSchedules = async (tourId: string) => {
    try {
      await TourScheduleService.deleteAllSchedules(tourId);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa tất cả lịch trình",
      });
      setSchedules([]);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa tất cả thất bại",
      });
      return false;
    }
  };

  return {
    schedules,
    loading,
    toast,
    loadSchedules,
    createSchedule,
    updateSchedule,
    deleteSchedule,
    deleteAllSchedules,
  };
};
