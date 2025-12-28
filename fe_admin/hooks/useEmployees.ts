import { useState, useEffect, useRef } from "react";
import UserService from "../service/userService";
import { Users } from "../models/Users";
import { Toast } from "primereact/toast";

export const useEmployees = () => {
  const [employees, setEmployees] = useState<Users[]>([]);
  const [loading, setLoading] = useState(true);
  const toast = useRef<Toast>(null);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const data = await UserService.getAllUsers();
      if (data) {
        const staffList = data.filter(
          (u) =>
            u.role === "admin" ||
            u.role === "staff" ||
            u.role === "guide" ||
            u.role === "Admin" ||
            u.role === "Staff" ||
            u.role === "Guide"
        );
        setEmployees(staffList);
      }
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải danh sách nhân viên",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const checkPermission = () => {
    const userStr = JSON.parse(localStorage.getItem("user") || "{}");
    if (userStr) {
      if (userStr.role === "Admin") {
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

  const createEmployee = async (data: FormData | Partial<Users>) => {
    if (!checkPermission()) return false;

    try {
      await UserService.createUser(data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã thêm nhân viên mới",
      });
      await loadEmployees();
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Thêm nhân viên thất bại",
      });
      return false;
    }
  };

  const updateEmployee = async (
    id: string,
    data: FormData | Partial<Users>
  ) => {
    if (!checkPermission()) return false;

    try {
      await UserService.updateUser(id, data);
      await loadEmployees();
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Cập nhật nhân viên thành công",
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

  const deleteEmployee = async (id: string) => {
    if (!checkPermission()) return;

    try {
      await UserService.deleteUser(id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa nhân viên",
      });
      await loadEmployees();
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa thất bại",
      });
    }
  };

  const toggleStatus = async (id: string, currentStatus: string) => {
    if (!checkPermission()) return;

    try {
      const isBlocked = currentStatus?.toLowerCase() === "blocked";
      const newStatus = isBlocked ? "Active" : "Blocked";

      await UserService.updateUser(id, { status: newStatus });
      await loadEmployees();
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: `Đã ${isBlocked ? "mở khóa" : "khóa"} nhân viên`,
      });
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Thay đổi trạng thái thất bại",
      });
    }
  };

  return {
    employees,
    loading,
    toast,
    refreshEmployees: loadEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee,
    toggleStatus,
  };
};
