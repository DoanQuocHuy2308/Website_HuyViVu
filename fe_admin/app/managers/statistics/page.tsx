"use client";

import React, { useState, useEffect } from "react";
import { Toast } from "primereact/toast";
import { Card } from "primereact/card";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Calendar } from "primereact/calendar";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { Dialog } from "primereact/dialog";
import { Tag } from "primereact/tag";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Bar, Pie } from "react-chartjs-2";
import * as XLSX from "xlsx";
import {
  useOverview,
  useMonthlyRevenue,
  useTopTours,
  useTopCustomers,
  useBookingStats,
  usePaymentStats,
  useReviewStats,
} from "../../../hooks/useStatistics";
import { TopTour, TopCustomer } from "../../../models/Statistics";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function StatisticsPage() {
  useDocumentTitle("Thống kê & Báo cáo");

  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [topToursLimit, setTopToursLimit] = useState(10);
  const [topCustomersLimit, setTopCustomersLimit] = useState(20);
  const [selectedTour, setSelectedTour] = useState<TopTour | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<TopCustomer | null>(
    null
  );
  const [tourDialogVisible, setTourDialogVisible] = useState(false);
  const [customerDialogVisible, setCustomerDialogVisible] = useState(false);

  // Fetch data using hooks
  const overview = useOverview();
  const monthlyRevenue = useMonthlyRevenue(selectedYear);
  const topTours = useTopTours(topToursLimit);
  const topCustomers = useTopCustomers(topCustomersLimit);
  const bookingStats = useBookingStats();
  const paymentStats = usePaymentStats();
  const reviewStats = useReviewStats();

  // Year options for dropdown
  const yearOptions = Array.from({ length: 5 }, (_, i) => {
    const year = new Date().getFullYear() - i;
    return { label: year.toString(), value: year };
  });

  // Export to Excel function
  const exportToExcel = (data: any[], filename: string) => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data");
    XLSX.writeFile(
      wb,
      `${filename}_${new Date().toISOString().split("T")[0]}.xlsx`
    );
  };

  // Monthly Revenue Chart Data
  const monthlyRevenueChartData = {
    labels: monthlyRevenue.data.map((item) => `Tháng ${item.month}`),
    datasets: [
      {
        label: "Doanh thu Tour",
        data: monthlyRevenue.data.map((item) => item.tourRevenue),
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.5)",
        tension: 0.4,
      },
      {
        label: "Doanh thu Dịch vụ",
        data: monthlyRevenue.data.map((item) => item.serviceRevenue),
        borderColor: "rgb(16, 185, 129)",
        backgroundColor: "rgba(16, 185, 129, 0.5)",
        tension: 0.4,
      },
    ],
  };

  // Booking Status Pie Chart Data
  const bookingStatusChartData = {
    labels: bookingStats.data?.tourBookings.map((item) => item.status) || [],
    datasets: [
      {
        label: "Số lượng",
        data: bookingStats.data?.tourBookings.map((item) => item.count) || [],
        backgroundColor: [
          "rgba(59, 130, 246, 0.8)",
          "rgba(16, 185, 129, 0.8)",
          "rgba(251, 191, 36, 0.8)",
          "rgba(239, 68, 68, 0.8)",
          "rgba(139, 92, 246, 0.8)",
        ],
        borderColor: [
          "rgb(59, 130, 246)",
          "rgb(16, 185, 129)",
          "rgb(251, 191, 36)",
          "rgb(239, 68, 68)",
          "rgb(139, 92, 246)",
        ],
        borderWidth: 1,
      },
    ],
  };

  // Payment Method Bar Chart Data
  const paymentMethodChartData = {
    labels: paymentStats.data?.byMethod.map((item) => item.method) || [],
    datasets: [
      {
        label: "Số lượng thanh toán",
        data: paymentStats.data?.byMethod.map((item) => item.count) || [],
        backgroundColor: "rgba(59, 130, 246, 0.8)",
        borderColor: "rgb(59, 130, 246)",
        borderWidth: 1,
      },
    ],
  };

  // Review Rating Distribution Chart Data
  const reviewRatingChartData = {
    labels:
      reviewStats.data?.distribution.map((item) => `${item.rating} sao`) || [],
    datasets: [
      {
        label: "Số lượng đánh giá",
        data: reviewStats.data?.distribution.map((item) => item.count) || [],
        backgroundColor: [
          "rgba(239, 68, 68, 0.8)",
          "rgba(251, 191, 36, 0.8)",
          "rgba(59, 130, 246, 0.8)",
          "rgba(16, 185, 129, 0.8)",
          "rgba(139, 92, 246, 0.8)",
        ],
      },
    ],
  };

  // Format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(value);
  };

  return (
    <div className="p-6 bg-linear-to-br from-gray-50 to-gray-100 min-h-screen">
      <Toast ref={overview.toast} />

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-5xl font-bold text-gray-800 mb-3">
          Thống kê & Báo cáo
        </h1>
        <p className="text-lg text-gray-600">
          Tổng quan về hoạt động kinh doanh
        </p>
      </div>

      {/* Overview Cards */}
      {overview.data && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white border-l-4 border-blue-500 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-2 font-semibold uppercase tracking-wide">
                  Tổng doanh thu
                </p>
                <h3 className="text-3xl font-bold text-gray-800">
                  {formatCurrency(overview.data.revenue.totalRevenue)}
                </h3>
              </div>
              <div className="bg-blue-100 p-4 rounded-xl">
                <i className="pi pi-dollar text-5xl text-blue-600"></i>
              </div>
            </div>
          </Card>

          <Card className="bg-white border-l-4 border-green-500 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-2 font-semibold uppercase tracking-wide">
                  Tổng đặt chỗ
                </p>
                <h3 className="text-3xl font-bold text-gray-800">
                  {overview.data.bookings.totalTourBookings +
                    overview.data.bookings.totalServiceBookings}
                </h3>
              </div>
              <div className="bg-green-100 p-4 rounded-xl">
                <i className="pi pi-shopping-cart text-5xl text-green-600"></i>
              </div>
            </div>
          </Card>

          <Card className="bg-white border-l-4 border-purple-500 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-2 font-semibold uppercase tracking-wide">
                  Người dùng
                </p>
                <h3 className="text-3xl font-bold text-gray-800">
                  {overview.data.users.total}
                </h3>
                <p className="text-gray-600 text-sm">
                  {overview.data.users.active} hoạt động
                </p>
              </div>
              <div className="bg-purple-100 p-4 rounded-xl">
                <i className="pi pi-users text-5xl text-purple-600"></i>
              </div>
            </div>
          </Card>

          <Card className="bg-white border-l-4 border-orange-500 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-2 font-semibold uppercase tracking-wide">
                  Tours & Dịch vụ
                </p>
                <h3 className="text-3xl font-bold text-gray-800">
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

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Monthly Revenue Chart */}
        <Card title="Doanh thu theo tháng" className="shadow-lg">
          <div className="mb-4">
            <Dropdown
              value={selectedYear}
              options={yearOptions}
              onChange={(e) => setSelectedYear(e.value)}
              placeholder="Chọn năm"
              className="w-full md:w-14rem"
            />
          </div>
          <Line
            data={monthlyRevenueChartData}
            options={{
              responsive: true,
              plugins: {
                legend: { position: "top" },
                title: { display: false },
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

        {/* Booking Status Pie Chart */}
        <Card title="Trạng thái đặt chỗ Tour" className="shadow-lg">
          <Pie
            data={bookingStatusChartData}
            options={{
              responsive: true,
              plugins: {
                legend: { position: "right" },
                title: { display: false },
              },
            }}
          />
        </Card>

        {/* Payment Method Chart */}
        <Card title="Phương thức thanh toán" className="shadow-lg">
          <Bar
            data={paymentMethodChartData}
            options={{
              responsive: true,
              plugins: {
                legend: { display: false },
                title: { display: false },
              },
              scales: {
                y: { beginAtZero: true },
              },
            }}
          />
        </Card>

        {/* Review Rating Distribution */}
        <Card title="Phân bố đánh giá" className="shadow-lg">
          <div className="mb-4">
            <div className="flex items-center gap-2">
              <i className="pi pi-star-fill text-yellow-400 text-2xl"></i>
              <span className="text-3xl font-bold">
                {reviewStats.data?.averageRating || "0"}
              </span>
              <span className="text-gray-600">
                ({reviewStats.data?.totalReviews || 0} đánh giá)
              </span>
            </div>
          </div>
          <Bar
            data={reviewRatingChartData}
            options={{
              responsive: true,
              indexAxis: "y",
              plugins: {
                legend: { display: false },
                title: { display: false },
              },
              scales: {
                x: { beginAtZero: true },
              },
            }}
          />
        </Card>
      </div>

      {/* Top Tours Table */}
      <Card
        title="Tour phổ biến nhất"
        className="shadow-lg mb-6"
        subTitle={
          <div className="flex items-center gap-2">
            <Dropdown
              value={topToursLimit}
              options={[
                { label: "Top 5", value: 5 },
                { label: "Top 10", value: 10 },
                { label: "Top 20", value: 20 },
              ]}
              onChange={(e) => setTopToursLimit(e.value)}
              className="w-32"
            />
            <Button
              label="Xuất Excel"
              icon="pi pi-file-excel"
              className="p-button-success"
              onClick={() =>
                exportToExcel(
                  topTours.data.map((t) => ({
                    "Tên Tour": t.tourName,
                    "Số lượt đặt": t.bookingCount,
                    "Doanh thu": t.totalRevenue,
                  })),
                  "top-tours"
                )
              }
            />
          </div>
        }
      >
        <DataTable
          value={topTours.data}
          loading={topTours.loading}
          paginator
          rows={10}
          className="p-datatable-sm"
        >
          <Column field="tourName" header="Tên Tour" sortable />
          <Column
            field="bookingCount"
            header="Số lượt đặt"
            sortable
            body={(rowData) => (
              <span className="font-semibold text-blue-600">
                {rowData.bookingCount}
              </span>
            )}
          />
          <Column
            field="totalRevenue"
            header="Doanh thu"
            sortable
            body={(rowData) => (
              <span className="font-semibold text-green-600">
                {formatCurrency(rowData.totalRevenue)}
              </span>
            )}
          />
          <Column
            header="Thao tác"
            body={(rowData) => (
              <Button
                label="Xem chi tiết"
                icon="pi pi-eye"
                className="p-button-sm p-button-info"
                onClick={() => {
                  setSelectedTour(rowData);
                  setTourDialogVisible(true);
                }}
              />
            )}
          />
        </DataTable>
      </Card>

      {/* Top Customers Table */}
      <Card
        title="Khách hàng tiềm năng"
        className="shadow-lg"
        subTitle={
          <div className="flex items-center gap-2">
            <Dropdown
              value={topCustomersLimit}
              options={[
                { label: "Top 10", value: 10 },
                { label: "Top 20", value: 20 },
                { label: "Top 50", value: 50 },
              ]}
              onChange={(e) => setTopCustomersLimit(e.value)}
              className="w-32"
            />
            <Button
              label="Xuất Excel"
              icon="pi pi-file-excel"
              className="p-button-success"
              onClick={() =>
                exportToExcel(
                  topCustomers.data.map((c) => ({
                    "Tên khách hàng": c.userName,
                    Email: c.userEmail,
                    "Số điện thoại": c.userPhone,
                    "Tổng đặt chỗ": c.totalBookings,
                    "Tổng chi tiêu": c.totalSpent,
                  })),
                  "top-customers"
                )
              }
            />
          </div>
        }
      >
        <DataTable
          value={topCustomers.data}
          loading={topCustomers.loading}
          paginator
          rows={10}
          className="p-datatable-sm"
        >
          <Column field="userName" header="Tên khách hàng" sortable />
          <Column field="userEmail" header="Email" sortable />
          <Column field="userPhone" header="Số điện thoại" />
          <Column
            field="totalBookings"
            header="Tổng đặt chỗ"
            sortable
            body={(rowData) => (
              <span className="font-semibold text-blue-600">
                {rowData.totalBookings}
              </span>
            )}
          />
          <Column
            field="totalSpent"
            header="Tổng chi tiêu"
            sortable
            body={(rowData) => (
              <span className="font-semibold text-green-600">
                {formatCurrency(rowData.totalSpent)}
              </span>
            )}
          />
          <Column
            header="Thao tác"
            body={(rowData) => (
              <Button
                label="Xem lịch sử"
                icon="pi pi-history"
                className="p-button-sm p-button-info"
                onClick={() => {
                  setSelectedCustomer(rowData);
                  setCustomerDialogVisible(true);
                }}
              />
            )}
          />
        </DataTable>
      </Card>

      {/* Tour Details Dialog */}
      <Dialog
        header="Chi tiết Tour"
        visible={tourDialogVisible}
        style={{ width: "50vw" }}
        onHide={() => setTourDialogVisible(false)}
      >
        {selectedTour ? (
          selectedTour.tourDetails ? (
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {selectedTour.tourDetails.name}
                </h3>
                <Tag
                  value={
                    selectedTour.tourDetails.status === 1
                      ? "Hoạt động"
                      : "Không hoạt động"
                  }
                  severity={
                    selectedTour.tourDetails.status === 1 ? "success" : "danger"
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Loại tour</p>
                  <p className="font-semibold">
                    {selectedTour.tourDetails.tourType}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Thời gian</p>
                  <p className="font-semibold">
                    {selectedTour.tourDetails.durationDays} ngày{" "}
                    {selectedTour.tourDetails.durationNights} đêm
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Điểm khởi hành</p>
                  <p className="font-semibold">
                    {selectedTour.tourDetails.startDestination}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Điểm đến</p>
                  <p className="font-semibold">
                    {selectedTour.tourDetails.endDestination}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Mô tả</p>
                <p className="text-gray-800">
                  {selectedTour.tourDetails.description}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Điểm nổi bật</p>
                <p className="text-gray-800">
                  {selectedTour.tourDetails.highlights}
                </p>
              </div>

              <div className="border-t pt-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-sm text-blue-600">Số lượt đặt</p>
                    <p className="text-2xl font-bold text-blue-700">
                      {selectedTour.bookingCount}
                    </p>
                  </div>
                  <div className="bg-green-50 p-3 rounded">
                    <p className="text-sm text-green-600">Tổng doanh thu</p>
                    <p className="text-2xl font-bold text-green-700">
                      {formatCurrency(selectedTour.totalRevenue)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-yellow-50 border border-yellow-200 p-4 rounded">
                <p className="text-yellow-800">
                  <i className="pi pi-exclamation-triangle mr-2"></i>
                  Không thể tải chi tiết tour. Chỉ hiển thị thông tin cơ bản.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {selectedTour.tourName}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-3 rounded">
                  <p className="text-sm text-blue-600">Số lượt đặt</p>
                  <p className="text-2xl font-bold text-blue-700">
                    {selectedTour.bookingCount}
                  </p>
                </div>
                <div className="bg-green-50 p-3 rounded">
                  <p className="text-sm text-green-600">Tổng doanh thu</p>
                  <p className="text-2xl font-bold text-green-700">
                    {formatCurrency(selectedTour.totalRevenue)}
                  </p>
                </div>
              </div>
            </div>
          )
        ) : (
          <p>Không có dữ liệu</p>
        )}
      </Dialog>

      {/* Customer Booking History Dialog */}
      <Dialog
        header="Lịch sử đặt chỗ"
        visible={customerDialogVisible}
        style={{ width: "70vw" }}
        onHide={() => setCustomerDialogVisible(false)}
      >
        {selectedCustomer && (
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {selectedCustomer.userName}
              </h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <p>
                  <span className="text-gray-600">Email:</span>{" "}
                  {selectedCustomer.userEmail}
                </p>
                <p>
                  <span className="text-gray-600">Điện thoại:</span>{" "}
                  {selectedCustomer.userPhone}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-blue-50 p-3 rounded">
                <p className="text-sm text-blue-600">Tổng đặt chỗ</p>
                <p className="text-2xl font-bold text-blue-700">
                  {selectedCustomer.totalBookings}
                </p>
              </div>
              <div className="bg-green-50 p-3 rounded">
                <p className="text-sm text-green-600">Tổng chi tiêu</p>
                <p className="text-xl font-bold text-green-700">
                  {formatCurrency(selectedCustomer.totalSpent)}
                </p>
              </div>
              <div className="bg-purple-50 p-3 rounded">
                <p className="text-sm text-purple-600">Tour / Dịch vụ</p>
                <p className="text-xl font-bold text-purple-700">
                  {selectedCustomer.tourBookings} /{" "}
                  {selectedCustomer.serviceBookings}
                </p>
              </div>
            </div>

            {/* Tour Bookings */}
            <div>
              <h4 className="font-semibold text-lg mb-2">
                Đặt Tour ({selectedCustomer.bookingHistory.tours.length})
              </h4>
              <DataTable
                value={selectedCustomer.bookingHistory.tours}
                className="p-datatable-sm"
                emptyMessage="Chưa có đặt tour nào"
              >
                <Column field="tourName" header="Tên Tour" />
                <Column
                  field="bookingDate"
                  header="Ngày đặt"
                  body={(rowData) =>
                    new Date(rowData.bookingDate).toLocaleDateString("vi-VN")
                  }
                />
                <Column
                  field="finalPrice"
                  header="Giá"
                  body={(rowData) => formatCurrency(rowData.finalPrice)}
                />
                <Column
                  field="status"
                  header="Trạng thái"
                  body={(rowData) => (
                    <Tag
                      value={rowData.status}
                      severity={
                        rowData.status === "Confirmed"
                          ? "success"
                          : rowData.status === "Pending"
                          ? "warning"
                          : "danger"
                      }
                    />
                  )}
                />
              </DataTable>
            </div>

            {/* Service Bookings */}
            <div>
              <h4 className="font-semibold text-lg mb-2">
                Đặt Dịch vụ ({selectedCustomer.bookingHistory.services.length})
              </h4>
              <DataTable
                value={selectedCustomer.bookingHistory.services}
                className="p-datatable-sm"
                emptyMessage="Chưa có đặt dịch vụ nào"
              >
                <Column field="serviceName" header="Tên Dịch vụ" />
                <Column
                  field="bookingDate"
                  header="Ngày đặt"
                  body={(rowData) =>
                    new Date(rowData.bookingDate).toLocaleDateString("vi-VN")
                  }
                />
                <Column
                  field="finalPrice"
                  header="Giá"
                  body={(rowData) => formatCurrency(rowData.finalPrice)}
                />
                <Column
                  field="status"
                  header="Trạng thái"
                  body={(rowData) => (
                    <Tag
                      value={rowData.status}
                      severity={
                        rowData.status === "Confirmed"
                          ? "success"
                          : rowData.status === "Pending"
                          ? "warning"
                          : "danger"
                      }
                    />
                  )}
                />
              </DataTable>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
