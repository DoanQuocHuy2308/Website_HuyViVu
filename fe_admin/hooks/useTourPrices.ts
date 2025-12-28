import { useState, useRef, useCallback } from "react";
import TourPriceService from "../service/tourPriceService";
import { TourPrices } from "../models/TourPrices";
import { Toast } from "primereact/toast";

export const useTourPrices = () => {
  const [prices, setPrices] = useState<TourPrices[]>([]);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadPrices = useCallback(async (departureId: string) => {
    try {
      setLoading(true);
      const data = await TourPriceService.getPricesByDepartureId(departureId);
      if (data) {
        setPrices(data);
      } else {
        setPrices([]);
      }
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải bảng giá",
      });
      setPrices([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const createPrice = async (
    departureId: string,
    data: Partial<TourPrices>
  ) => {
    try {
      await TourPriceService.createPrice(departureId, data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã thêm giá mới",
      });
      await loadPrices(departureId);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Thêm giá thất bại",
      });
      return false;
    }
  };

  const updatePrice = async (
    id: string,
    departureId: string,
    data: Partial<TourPrices>
  ) => {
    try {
      await TourPriceService.updatePrice(id, data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Cập nhật giá thành công",
      });
      await loadPrices(departureId);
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

  const deletePrice = async (id: string, departureId: string) => {
    try {
      await TourPriceService.deletePrice(id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa giá",
      });
      await loadPrices(departureId);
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
    prices,
    loading,
    toast,
    loadPrices,
    createPrice,
    updatePrice,
    deletePrice,
  };
};
