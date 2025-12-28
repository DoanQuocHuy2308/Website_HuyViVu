"use client";

import { Card } from "primereact/card";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
} from "chart.js";
import { Doughnut, Bar, Line } from "react-chartjs-2";
import { useOverview, useMonthlyRevenue } from "../../../hooks/useStatistics";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";
import Link from "next/link";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement
);

export default function DashboardPage() {
  useDocumentTitle("Dashboard");

  const overview = useOverview();
  const monthlyRevenue = useMonthlyRevenue(new Date().getFullYear());

  // Format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(value);
  };

  // Monthly revenue chart data
  const monthlyRevenueData = {
    labels: monthlyRevenue.data.map((item) => `T${item.month}`),
    datasets: [
      {
        label: "Doanh thu",
        data: monthlyRevenue.data.map((item) => item.totalRevenue),
        backgroundColor: "rgba(59, 130, 246, 0.8)",
        borderColor: "rgb(59, 130, 246)",
        borderWidth: 2,
        tension: 0.4,
      },
    ],
  };

  // Revenue distribution doughnut
  const revenueDistribution = {
    labels: ["Tour", "Dịch vụ"],
    datasets: [
      {
        data: [
          overview.data?.revenue.totalTourRevenue || 0,
          overview.data?.revenue.totalServiceRevenue || 0,
        ],
        backgroundColor: ["rgba(59, 130, 246, 0.8)", "rgba(16, 185, 129, 0.8)"],
        borderColor: ["rgb(59, 130, 246)", "rgb(16, 185, 129)"],
        borderWidth: 2,
      },
    ],
  };

  // Quick actions
  const quickActions = [
    {
      label: "Thêm Tour",
      icon: "pi-plus-circle",
      href: "/managers/tours",
      color: "blue",
    },
    {
      label: "Quản lý Booking",
      icon: "pi-calendar",
      href: "/managers/bookings",
      color: "green",
    },
    {
      label: "Khách hàng",
      icon: "pi-users",
      href: "/managers/users",
      color: "purple",
    },
    {
      label: "Thống kê",
      icon: "pi-chart-bar",
      href: "/managers/statistics",
      color: "orange",
    },
  ];

  return (
    <div className="p-6 bg-linear-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-5xl font-bold text-gray-800 mb-3">Dashboard</h1>
        <p className="text-lg text-gray-600">
          Chào mừng trở lại! Đây là tổng quan hệ thống của bạn.
        </p>
      </div>

      {/* Overview Cards */}
      {overview.data && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Revenue Card */}
          <Card className="bg-white border-l-4 border-blue-500 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-2 font-semibold uppercase tracking-wide">
                  Tổng doanh thu
                </p>
                <h3 className="text-3xl font-bold text-gray-800 mb-1">
                  {formatCurrency(overview.data.revenue.totalRevenue)}
                </h3>
                <p className="text-gray-600 text-sm">
                  Tour: {formatCurrency(overview.data.revenue.totalTourRevenue)}
                </p>
              </div>
              <div className="bg-blue-100 p-4 rounded-xl">
                <i className="pi pi-dollar text-5xl text-blue-600"></i>
              </div>
            </div>
          </Card>

          {/* Total Bookings Card */}
          <Card className="bg-white border-l-4 border-green-500 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-2 font-semibold uppercase tracking-wide">
                  Tổng đặt chỗ
                </p>
                <h3 className="text-3xl font-bold text-gray-800 mb-1">
                  {overview.data.bookings.totalTourBookings +
                    overview.data.bookings.totalServiceBookings}
                </h3>
                <p className="text-gray-600 text-sm">
                  Chờ xử lý: {overview.data.bookings.pendingBookings}
                </p>
              </div>
              <div className="bg-green-100 p-4 rounded-xl">
                <i className="pi pi-shopping-cart text-5xl text-green-600"></i>
              </div>
            </div>
          </Card>

          {/* Users Card */}
          <Card className="bg-white border-l-4 border-purple-500 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-2 font-semibold uppercase tracking-wide">
                  Người dùng
                </p>
                <h3 className="text-3xl font-bold text-gray-800 mb-1">
                  {overview.data.users.total}
                </h3>
                <p className="text-gray-600 text-sm">
                  Hoạt động: {overview.data.users.active}
                </p>
              </div>
              <div className="bg-purple-100 p-4 rounded-xl">
                <i className="pi pi-users text-5xl text-purple-600"></i>
              </div>
            </div>
          </Card>

          {/* Tours & Services Card */}
          <Card className="bg-white border-l-4 border-orange-500 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-2 font-semibold uppercase tracking-wide">
                  Tours & Dịch vụ
                </p>
                <h3 className="text-3xl font-bold text-gray-800 mb-1">
                  {overview.data.tours.total + overview.data.services.total}
                </h3>
                <p className="text-gray-600 text-sm">
                  {overview.data.tours.total} tours,{" "}
                  {overview.data.services.total} dịch vụ
                </p>
              </div>
              <div className="bg-orange-100 p-4 rounded-xl">
                <i className="pi pi-map text-5xl text-orange-600"></i>
              </div>
            </div>
          </Card>
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card title="Doanh thu theo tháng" className="shadow-lg lg:col-span-2">
          <Line
            data={monthlyRevenueData}
            options={{
              responsive: true,
              maintainAspectRatio: true,
              plugins: {
                legend: { display: false },
              },
              scales: {
                y: {
                  beginAtZero: true,
                  ticks: {
                    callback: (value) => formatCurrency(Number(value)),
                  },
                },
              },
            }}
          />
        </Card>

        {/* Revenue Distribution */}
        <Card title="Phân bố doanh thu" className="shadow-lg">
          <Doughnut
            data={revenueDistribution}
            options={{
              responsive: true,
              maintainAspectRatio: true,
              plugins: {
                legend: { position: "bottom" },
              },
            }}
          />
        </Card>
      </div>

      {/* Quick Actions */}
      <Card title="Thao tác nhanh" className="shadow-lg mb-8 bg-white">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Link href="/managers/tours">
            <div className="bg-white border-2 border-blue-200 hover:border-blue-400 hover:bg-blue-50 p-6 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-lg">
              <div className="flex flex-col items-center text-center">
                <div className="bg-blue-100 p-4 rounded-full mb-4">
                  <i className="pi pi-plus-circle text-4xl text-blue-600"></i>
                </div>
                <span className="font-bold text-gray-800 text-base">
                  Thêm Tour
                </span>
              </div>
            </div>
          </Link>
          <Link href="/managers/bookings">
            <div className="bg-white border-2 border-green-200 hover:border-green-400 hover:bg-green-50 p-6 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-lg">
              <div className="flex flex-col items-center text-center">
                <div className="bg-green-100 p-4 rounded-full mb-4">
                  <i className="pi pi-calendar text-4xl text-green-600"></i>
                </div>
                <span className="font-bold text-gray-800 text-base">
                  Quản lý Booking
                </span>
              </div>
            </div>
          </Link>
          <Link href="/managers/users">
            <div className="bg-white border-2 border-purple-200 hover:border-purple-400 hover:bg-purple-50 p-6 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-lg">
              <div className="flex flex-col items-center text-center">
                <div className="bg-purple-100 p-4 rounded-full mb-4">
                  <i className="pi pi-users text-4xl text-purple-600"></i>
                </div>
                <span className="font-bold text-gray-800 text-base">
                  Khách hàng
                </span>
              </div>
            </div>
          </Link>
          <Link href="/managers/statistics">
            <div className="bg-white border-2 border-orange-200 hover:border-orange-400 hover:bg-orange-50 p-6 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-lg">
              <div className="flex flex-col items-center text-center">
                <div className="bg-orange-100 p-4 rounded-full mb-4">
                  <i className="pi pi-chart-bar text-4xl text-orange-600"></i>
                </div>
                <span className="font-bold text-gray-800 text-base">
                  Thống kê
                </span>
              </div>
            </div>
          </Link>
        </div>
      </Card>

      {/* Recent Activity & System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card title="Hoạt động gần đây" className="shadow-lg">
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
              <i className="pi pi-check-circle text-green-500 text-xl mt-1"></i>
              <div>
                <p className="font-semibold text-gray-800">
                  Booking mới được tạo
                </p>
                <p className="text-sm text-gray-600">
                  Tour Hà Nội - Hạ Long - 2 phút trước
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
              <i className="pi pi-user-plus text-purple-500 text-xl mt-1"></i>
              <div>
                <p className="font-semibold text-gray-800">
                  Khách hàng mới đăng ký
                </p>
                <p className="text-sm text-gray-600">
                  Nguyễn Văn A - 15 phút trước
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
              <i className="pi pi-dollar text-green-500 text-xl mt-1"></i>
              <div>
                <p className="font-semibold text-gray-800">
                  Thanh toán thành công
                </p>
                <p className="text-sm text-gray-600">
                  Booking #12345 - 30 phút trước
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* System Status */}
        <Card title="Trạng thái hệ thống" className="shadow-lg">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center gap-3">
                <i className="pi pi-check-circle text-green-500 text-2xl"></i>
                <div>
                  <p className="font-semibold text-gray-800">Server Status</p>
                  <p className="text-sm text-gray-600">Hoạt động bình thường</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-green-500 text-white text-xs font-semibold rounded-full">
                Online
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-3">
                <i className="pi pi-database text-blue-500 text-2xl"></i>
                <div>
                  <p className="font-semibold text-gray-800">Database</p>
                  <p className="text-sm text-gray-600">Kết nối ổn định</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-blue-500 text-white text-xs font-semibold rounded-full">
                Connected
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-3">
                <i className="pi pi-shield text-purple-500 text-2xl"></i>
                <div>
                  <p className="font-semibold text-gray-800">Security</p>
                  <p className="text-sm text-gray-600">Không có cảnh báo</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-purple-500 text-white text-xs font-semibold rounded-full">
                Secure
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
