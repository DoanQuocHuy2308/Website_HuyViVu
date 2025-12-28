import { useState, useEffect, useRef } from "react";
import TourTypeService from "../service/tourTypeService";
import { TourType } from "../models/TourTypes";
import { Toast } from "primereact/toast";

export const useTourTypes = () => {
  const [tourTypes, setTourTypes] = useState<TourType[]>([]);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadTourTypes = async () => {
    try {
      setLoading(true);
      const data = await TourTypeService.getAllTourTypes();
      if (data) {
        setTourTypes(data);
      } else {
        setTourTypes([]);
      }
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải danh sách loại tour",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTourTypes();
  }, []);

  const createTourType = async (data: Partial<TourType>) => {
    try {
      await TourTypeService.createTourType(data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã thêm loại tour mới",
      });
      await loadTourTypes();
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Thêm loại tour thất bại",
      });
      return false;
    }
  };

  const updateTourType = async (id: string, data: Partial<TourType>) => {
    try {
      await TourTypeService.updateTourType(id, data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Cập nhật loại tour thành công",
      });
      await loadTourTypes();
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

  const deleteTourType = async (id: string) => {
    try {
      await TourTypeService.deleteTourType(id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa loại tour",
      });
      await loadTourTypes();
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

  return {
    tourTypes,
    loading,
    toast,
    loadTourTypes,
    createTourType,
    updateTourType,
    deleteTourType,
  };
};
