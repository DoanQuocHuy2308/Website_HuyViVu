import { useState, useEffect, useRef } from "react";
import StatisticsService from "../service/statisticsService";
import {
  OverviewStats,
  RevenueStats,
  BookingStats,
  TopTour,
  UserStats,
  VoucherStats,
  MonthlyRevenueData,
  PaymentStats,
  ReviewStats,
  TopCustomer,
} from "../models/Statistics";
import { Toast } from "primereact/toast";

// Hook for overview statistics
export const useOverview = () => {
  const [data, setData] = useState<OverviewStats | null>(null);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await StatisticsService.getOverview();
      setData(result);
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải thống kê tổng quan",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return { data, loading, toast, reload: loadData };
};

// Hook for revenue statistics
export const useRevenueStats = (startDate?: string, endDate?: string) => {
  const [data, setData] = useState<RevenueStats | null>(null);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await StatisticsService.getRevenueStats(
        startDate,
        endDate
      );
      setData(result);
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải thống kê doanh thu",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [startDate, endDate]);

  return { data, loading, toast, reload: loadData };
};

// Hook for booking statistics
export const useBookingStats = () => {
  const [data, setData] = useState<BookingStats | null>(null);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await StatisticsService.getBookingStats();
      setData(result);
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải thống kê đặt chỗ",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return { data, loading, toast, reload: loadData };
};

// Hook for top tours
export const useTopTours = (limit: number = 10) => {
  const [data, setData] = useState<TopTour[]>([]);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await StatisticsService.getTopTours(limit);
      setData(result);
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải danh sách tour phổ biến",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [limit]);

  return { data, loading, toast, reload: loadData };
};

// Hook for monthly revenue
export const useMonthlyRevenue = (year?: number) => {
  const [data, setData] = useState<MonthlyRevenueData[]>([]);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await StatisticsService.getMonthlyRevenue(year);
      setData(result);
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải doanh thu theo tháng",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [year]);

  return { data, loading, toast, reload: loadData };
};

// Hook for top customers
export const useTopCustomers = (limit: number = 20) => {
  const [data, setData] = useState<TopCustomer[]>([]);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await StatisticsService.getTopCustomers(limit);
      setData(result);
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

  useEffect(() => {
    loadData();
  }, [limit]);

  return { data, loading, toast, reload: loadData };
};

// Hook for payment statistics
export const usePaymentStats = () => {
  const [data, setData] = useState<PaymentStats | null>(null);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await StatisticsService.getPaymentStats();
      setData(result);
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải thống kê thanh toán",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return { data, loading, toast, reload: loadData };
};

// Hook for review statistics
export const useReviewStats = () => {
  const [data, setData] = useState<ReviewStats | null>(null);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await StatisticsService.getReviewStats();
      setData(result);
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải thống kê đánh giá",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return { data, loading, toast, reload: loadData };
};

// Hook for voucher statistics
export const useVoucherStats = () => {
  const [data, setData] = useState<VoucherStats | null>(null);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await StatisticsService.getVoucherStats();
      setData(result);
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải thống kê voucher",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return { data, loading, toast, reload: loadData };
};

// Hook for user statistics
export const useUserStats = (startDate?: string, endDate?: string) => {
  const [data, setData] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await StatisticsService.getUserStats(startDate, endDate);
      setData(result);
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải thống kê người dùng",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [startDate, endDate]);

  return { data, loading, toast, reload: loadData };
};
