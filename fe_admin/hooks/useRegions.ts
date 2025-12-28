import { useState, useEffect, useRef } from "react";
import RegionService from "../service/regionService";
import { Regions } from "../models/Regions";
import { Toast } from "primereact/toast";

export const useRegions = () => {
  const [regions, setRegions] = useState<Regions[]>([]);
  const [loading, setLoading] = useState(true);
  const toast = useRef<Toast>(null);

  const loadRegions = async () => {
    try {
      setLoading(true);
      const data = await RegionService.getAllRegions();
      if (data) {
        setRegions(data);
      }
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải danh sách vùng miền",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRegions();
  }, []);

  const checkPermission = () => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const user = JSON.parse(userStr);
      if (user.role === "Admin" || user.role === "Staff") {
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

  const createRegion = async (data: Partial<Regions>) => {
    if (!checkPermission()) return false;

    try {
      await RegionService.createRegion(data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã thêm vùng miền mới",
      });
      await loadRegions();
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Thêm vùng miền thất bại",
      });
      return false;
    }
  };

  const updateRegion = async (id: string, data: Partial<Regions>) => {
    if (!checkPermission()) return false;

    try {
      await RegionService.updateRegion(id, data);
      await loadRegions();
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Cập nhật vùng miền thành công",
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

  const deleteRegion = async (id: string) => {
    if (!checkPermission()) return;

    try {
      await RegionService.deleteRegion(id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa vùng miền",
      });
      await loadRegions();
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa thất bại",
      });
    }
  };

  return {
    regions,
    loading,
    toast,
    refreshRegions: loadRegions,
    createRegion,
    updateRegion,
    deleteRegion,
  };
};
