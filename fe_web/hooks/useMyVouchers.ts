import { userVoucherService } from "@/services/userVoucherService";
import { useEffect, useState } from "react";
import { UserVouchers } from "@/models/UserVouchers";

export const useMyVouchers = () => {
  const [vouchers, setVouchers] = useState<UserVouchers[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMyVouchers = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }
      const response = await userVoucherService.getMyVouchers();
      setVouchers(response);
      setLoading(false);
    } catch (error: any) {
      setError(error.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMyVouchers();
  }, []);

  const saveVoucher = async (voucherId: string) => {
    try {
      const response = await userVoucherService.saveVoucher(voucherId);
      setVouchers([...vouchers, response.data]);
      setLoading(false);
    } catch (error: any) {
      throw error;
    }
  };
  return { vouchers, loading, error, saveVoucher, loadMyVouchers };
};
