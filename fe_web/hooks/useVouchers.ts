import { useRef, useState, useEffect } from "react";
import { voucherService } from "@/services/voucherService";
import { Vouchers } from "@/models/Vouchers";
import { Toast } from "primereact/toast";

export const useVouchers = () => {
  const [vouchers, setVouchers] = useState<Vouchers[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const toast = useRef<Toast>(null);

  useEffect(() => {
    const fetchVouchers = async () => {
      try {
        const res = await voucherService.getValidVouchers();
        if (res.success) {
          setVouchers(res.data);
        }
      } catch (err: any) {
        setError(err.message || "Failed to fetch vouchers");
      } finally {
        setLoading(false);
      }
    };

    fetchVouchers();
  }, []);
  return { vouchers, loading, error };
};
