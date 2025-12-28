import { useState, useEffect, useRef } from "react";
import DestinationsService from "../service/destinations";
import { Destinations } from "../models/Destinations";
import { Toast } from "primereact/toast";

export const useDestinations = () => {
  const [destinations, setDestinations] = useState<Destinations[]>([]);
  const [loading, setLoading] = useState(true);
  const toast = useRef<Toast>(null);

  const loadDestinations = async () => {
    try {
      setLoading(true);
      const data = await DestinationsService.getAllDestinations();
      if (data) {
        setDestinations(data);
      }
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải danh sách địa điểm",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDestinations();
  }, []);

  const checkPermission = () => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const user = JSON.parse(userStr);
      // Assuming Admin and Staff can manage destinations
      if (["Admin", "Staff"].includes(user.role)) {
        return true;
      }
    }
    toast.current?.show({
      severity: "error",
      summary: "Không có quyền",
      detail: "Bạn không có quyền thực hiện chức năng này",
    });
    return false;
  };

  const createDestination = async (data: FormData) => {
    if (!checkPermission()) return false;

    try {
      await DestinationsService.createDestination(data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã thêm địa điểm mới",
      });
      await loadDestinations();
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Thêm địa điểm thất bại",
      });
      return false;
    }
  };

  const updateDestination = async (id: string, data: FormData) => {
    if (!checkPermission()) return false;

    try {
      await DestinationsService.updateDestination(id, data);
      await loadDestinations();
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Cập nhật địa điểm thành công",
      });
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

  const deleteDestination = async (id: string) => {
    if (!checkPermission()) return;

    try {
      await DestinationsService.deleteDestination(id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa địa điểm",
      });
      await loadDestinations();
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa thất bại",
      });
    }
  };

  return {
    destinations,
    loading,
    toast,
    refreshDestinations: loadDestinations,
    createDestination,
    updateDestination,
    deleteDestination,
  };
};
