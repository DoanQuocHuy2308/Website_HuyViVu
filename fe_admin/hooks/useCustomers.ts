import { useState, useEffect, useRef } from "react";
import UserService from "@/service/userService";
import { Users } from "@/models/Users";
import { Toast } from "primereact/toast";

export const useCustomers = () => {
  const [customers, setCustomers] = useState<Users[]>([]);
  const [loading, setLoading] = useState(true);
  const toast = useRef<Toast>(null);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      const data = await UserService.getAllUsers();
      if (data) {
        const customers = data.filter(
          (u) => u.role === "customer" || u.role === "Customer"
        );
        setCustomers(customers);
      }
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải danh sách khách hàng",
      });
    } finally {
      setLoading(false);
    }
  };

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

  const deleteCustomer = async (id: string) => {
    if (!checkPermission()) return;

    try {
      await UserService.deleteUser(id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa khách hàng",
      });
      await loadCustomers();
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa thất bại",
      });
    }
  };

  const updateCustomerStatus = async (id: string, currentStatus: string) => {
    if (!checkPermission()) return;

    try {
      const newStatus = currentStatus === "Active" ? "Blocked" : "Active";
      await UserService.updateUser(id, { status: newStatus });
      await loadCustomers();
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: `Đã ${newStatus === "Active" ? "mở khóa" : "khóa"} khách hàng`,
      });
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Cập nhật trạng thái thất bại",
      });
    }
  };

  return {
    customers,
    loading,
    toast,
    refreshCustomers: loadCustomers,
    deleteCustomer,
    updateCustomerStatus,
  };
};
