"use client";

import React, { useEffect, useState, useRef, useMemo } from "react";
import { useBookings } from "@/hooks/useBookings";
import { BookingTour } from "@/models/BookingTour";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Toast } from "primereact/toast";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Tag } from "primereact/tag";
import { Card } from "primereact/card";
import { Dropdown } from "primereact/dropdown";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

export default function BookingManagement() {
  const {
    bookings,
    loading,
    loadBookings,
    approveBooking,
    rejectBooking,
    deleteBooking,
    exportBooking,
  } = useBookings();
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [rejectDialog, setRejectDialog] = useState<boolean>(false);
  const [detailDialog, setDetailDialog] = useState<boolean>(false);
  const [selectedBooking, setSelectedBooking] = useState<BookingTour | null>(
    null
  );
  const [rejectReason, setRejectReason] = useState<string>("");
  const toast = useRef<Toast>(null);

  useEffect(() => {
    loadBookings();
  }, []);

  useDocumentTitle("Quản lý đơn hàng");

  const statusOptions = [
    { label: "Tất cả", value: "All" },
    { label: "Chờ xác nhận", value: "Pending" },
    { label: "Đã xác nhận", value: "Confirmed" },
    { label: "Đã hủy", value: "Cancelled" },
    { label: "Từ chối", value: "Rejected" },
  ];

  // Filter bookings
  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesStatus =
        statusFilter === "All" || booking.status === statusFilter;
      const matchesSearch =
        !globalFilter ||
        booking.id.toLowerCase().includes(globalFilter.toLowerCase()) ||
        booking.user?.name
          ?.toLowerCase()
          .includes(globalFilter.toLowerCase()) ||
        booking.tour?.name?.toLowerCase().includes(globalFilter.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [bookings, statusFilter, globalFilter]);

  // Calculate statistics
  const statistics = useMemo(() => {
    const total = bookings.length;
    const pending = bookings.filter((b) => b.status === "Pending").length;
    const confirmed = bookings.filter((b) => b.status === "Confirmed").length;
    const cancelled = bookings.filter((b) => b.status === "Cancelled").length;
    const rejected = bookings.filter((b) => b.status === "Rejected").length;
    const totalRevenue = bookings
      .filter((b) => b.status === "Confirmed")
      .reduce((sum, b) => sum + Number(b.final_price), 0);

    return { total, pending, confirmed, cancelled, rejected, totalRevenue };
  }, [bookings]);

  // Handle approve
  const handleApprove = async (booking: BookingTour) => {
    try {
      await approveBooking(booking.id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Xác nhận đơn hàng thành công",
        life: 3000,
      });
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể xác nhận đơn hàng",
        life: 3000,
      });
    }
  };

  // Handle reject
  const handleReject = async () => {
    if (!selectedBooking || !rejectReason.trim()) {
      toast.current?.show({
        severity: "warn",
        summary: "Cảnh báo",
        detail: "Vui lòng nhập lý do từ chối",
        life: 3000,
      });
      return;
    }

    try {
      await rejectBooking(selectedBooking.id, rejectReason);
      setRejectDialog(false);
      setRejectReason("");
      setSelectedBooking(null);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Từ chối đơn hàng thành công",
        life: 3000,
      });
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể từ chối đơn hàng",
        life: 3000,
      });
    }
  };

  // Handle delete
  const handleDelete = (booking: BookingTour) => {
    confirmDialog({
      message: `Bạn có chắc chắn muốn xóa đơn hàng ${booking.id}?`,
      header: "Xác nhận xóa",
      icon: "pi pi-exclamation-triangle",
      accept: async () => {
        try {
          await deleteBooking(booking.id);
          toast.current?.show({
            severity: "success",
            summary: "Thành công",
            detail: "Xóa đơn hàng thành công",
            life: 3000,
          });
        } catch (error) {
          toast.current?.show({
            severity: "error",
            summary: "Lỗi",
            detail: "Không thể xóa đơn hàng",
            life: 3000,
          });
        }
      },
    });
  };

  // Handle export
  const handleExport = async (booking: BookingTour) => {
    try {
      await exportBooking(booking.id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Xuất file PDF thành công",
        life: 3000,
      });
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể xuất file PDF",
        life: 3000,
      });
    }
  };

  // Show detail dialog
  const showDetailDialog = (booking: BookingTour) => {
    setSelectedBooking(booking);
    setDetailDialog(true);
  };

  // Templates
  const statusTemplate = (rowData: BookingTour) => {
    const statusConfig: Record<
      string,
      { severity: "success" | "warning" | "danger" | "info"; label: string }
    > = {
      Pending: { severity: "warning", label: "Chờ xác nhận" },
      Confirmed: { severity: "success", label: "Đã xác nhận" },
      Cancelled: { severity: "danger", label: "Đã hủy" },
      Rejected: { severity: "danger", label: "Từ chối" },
    };
    const config = statusConfig[rowData.status] || {
      severity: "info",
      label: rowData.status,
    };
    return <Tag value={config.label} severity={config.severity} />;
  };

  const priceTemplate = (rowData: BookingTour) => {
    return (
      <span className="font-semibold">
        {Number(rowData.final_price).toLocaleString()} VNĐ
      </span>
    );
  };

  const dateTemplate = (rowData: BookingTour) => {
    return new Date(rowData.booking_date).toLocaleDateString("vi-VN");
  };

  const tourTemplate = (rowData: BookingTour) => {
    return (
      <div className="flex flex-col">
        <span className="font-semibold text-purple-700">
          {rowData.tour?.name || "N/A"}
        </span>
        <span className="text-xs text-gray-500">
          Khởi hành:{" "}
          {rowData.departure?.departure_date
            ? new Date(rowData.departure.departure_date).toLocaleDateString(
                "vi-VN"
              )
            : "N/A"}
        </span>
      </div>
    );
  };

  const customerTemplate = (rowData: BookingTour) => {
    return (
      <div className="flex flex-col">
        <span className="font-semibold">{rowData.user?.name || "N/A"}</span>
        <span className="text-xs text-gray-500">
          {rowData.user?.email || "N/A"}
        </span>
        <span className="text-xs text-gray-500">
          {rowData.user?.phone || "N/A"}
        </span>
      </div>
    );
  };

  const quantityTemplate = (rowData: BookingTour) => {
    const total =
      rowData.adult_quantity +
      rowData.child_quantity +
      rowData.toddler_quantity +
      rowData.infant_quantity;
    return (
      <div className="flex flex-col text-sm">
        <span className="font-bold text-blue-600">{total} người</span>
        <span className="text-xs text-gray-500">
          NL: {rowData.adult_quantity} | TE: {rowData.child_quantity} | EB:{" "}
          {rowData.toddler_quantity} | EM: {rowData.infant_quantity}
        </span>
      </div>
    );
  };

  const actionTemplate = (rowData: BookingTour) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-eye"
          rounded
          text
          severity="info"
          onClick={() => showDetailDialog(rowData)}
          tooltip="Xem chi tiết"
        />
        {rowData.status === "Pending" && (
          <>
            <Button
              icon="pi pi-check"
              rounded
              text
              severity="success"
              onClick={() => handleApprove(rowData)}
              tooltip="Xác nhận"
            />
            <Button
              icon="pi pi-times"
              rounded
              text
              severity="danger"
              onClick={() => {
                setSelectedBooking(rowData);
                setRejectDialog(true);
              }}
              tooltip="Từ chối"
            />
          </>
        )}
        <Button
          icon="pi pi-file-pdf"
          rounded
          text
          severity="help"
          onClick={() => handleExport(rowData)}
          tooltip="Xuất PDF"
        />
        <Button
          icon="pi pi-trash"
          rounded
          text
          severity="danger"
          onClick={() => handleDelete(rowData)}
          tooltip="Xóa"
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 py-6 px-4">
      <Toast ref={toast} />
      <ConfirmDialog />

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-3">
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
            <div className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-300">
              <i className="pi pi-shopping-cart text-white text-3xl"></i>
            </div>
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-linear-to-br from-blue-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent mb-1">
              Quản lý Đơn hàng
            </h1>
            <p className="text-gray-600 text-sm flex items-center gap-2">
              <i className="pi pi-calendar text-blue-500"></i>
              Theo dõi và quản lý các đơn đặt tour
            </p>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div className="group relative">
          <div className="absolute inset-0 bg-linear-to-br from-blue-400 to-blue-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <Card className="relative bg-white/90 backdrop-blur-xl shadow-xl border-0 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-blue-500 to-blue-600 rounded-xl blur-md opacity-50"></div>
                <div className="relative w-14 h-14 rounded-xl bg-linear-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
                  <i className="pi pi-shopping-bag text-white text-2xl"></i>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">
                  Tổng đơn
                </p>
                <p className="text-3xl font-bold bg-linear-to-br from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  {statistics.total}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Pending */}
        <div className="group relative">
          <div className="absolute inset-0 bg-linear-to-br from-yellow-400 to-orange-500 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <Card className="relative bg-white/90 backdrop-blur-xl shadow-xl border-0 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-yellow-500 to-orange-600 rounded-xl blur-md opacity-50"></div>
                <div className="relative w-14 h-14 rounded-xl bg-linear-to-br from-yellow-500 to-orange-600 flex items-center justify-center shadow-lg">
                  <i className="pi pi-clock text-white text-2xl"></i>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">
                  Chờ xác nhận
                </p>
                <p className="text-3xl font-bold bg-linear-to-br from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                  {statistics.pending}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Confirmed */}
        <div className="group relative">
          <div className="absolute inset-0 bg-linear-to-br from-emerald-400 to-teal-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <Card className="relative bg-white/90 backdrop-blur-xl shadow-xl border-0 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-emerald-500 to-teal-600 rounded-xl blur-md opacity-50"></div>
                <div className="relative w-14 h-14 rounded-xl bg-linear-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                  <i className="pi pi-check-circle text-white text-2xl"></i>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">
                  Đã xác nhận
                </p>
                <p className="text-3xl font-bold bg-linear-to-br from-emerald-600 to-teal-700 bg-clip-text text-transparent">
                  {statistics.confirmed}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Cancelled */}
        <div className="group relative">
          <div className="absolute inset-0 bg-linear-to-br from-red-400 to-rose-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <Card className="relative bg-white/90 backdrop-blur-xl shadow-xl border-0 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-red-500 to-rose-600 rounded-xl blur-md opacity-50"></div>
                <div className="relative w-14 h-14 rounded-xl bg-linear-to-br from-red-500 to-rose-600 flex items-center justify-center shadow-lg">
                  <i className="pi pi-times-circle text-white text-2xl"></i>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">
                  Đã hủy
                </p>
                <p className="text-3xl font-bold bg-linear-to-br from-red-600 to-rose-700 bg-clip-text text-transparent">
                  {statistics.cancelled}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Rejected */}
        <div className="group relative">
          <div className="absolute inset-0 bg-linear-to-br from-gray-400 to-gray-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <Card className="relative bg-white/90 backdrop-blur-xl shadow-xl border-0 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-gray-500 to-gray-600 rounded-xl blur-md opacity-50"></div>
                <div className="relative w-14 h-14 rounded-xl bg-linear-to-br from-gray-500 to-gray-600 flex items-center justify-center shadow-lg">
                  <i className="pi pi-ban text-white text-2xl"></i>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">
                  Từ chối
                </p>
                <p className="text-3xl font-bold bg-linear-to-br from-gray-600 to-gray-700 bg-clip-text text-transparent">
                  {statistics.rejected}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Main Card */}
      <div className="relative group">
        <div className="absolute inset-0 bg-linear-to-br from-blue-500/20 to-indigo-500/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
        <div className="relative bg-white/90 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/40 overflow-hidden">
          {/* Toolbar */}
          <div className="p-6 bg-linear-to-br from-blue-500/10 via-indigo-500/10 to-blue-500/10 border-b border-blue-200/50">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
              <div className="relative w-full md:w-96 group/search">
                <div className="absolute inset-0 bg-linear-to-br from-blue-500 to-indigo-500 rounded-xl blur-md opacity-0 group-hover/search:opacity-20 transition-opacity duration-300"></div>
                <i className="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-blue-400 z-10"></i>
                <InputText
                  value={globalFilter}
                  onChange={(e) => setGlobalFilter(e.target.value)}
                  placeholder="Tìm kiếm theo mã đơn, khách hàng, tour..."
                  className="relative w-full pl-12 pr-4 py-3 rounded-xl border-2 border-blue-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all shadow-sm hover:shadow-md"
                />
              </div>
              <Dropdown
                value={statusFilter}
                options={statusOptions}
                onChange={(e) => setStatusFilter(e.value)}
                placeholder="Lọc theo trạng thái"
                className="w-full md:w-48 shadow-sm hover:shadow-md transition-shadow"
              />
            </div>
          </div>

          {/* DataTable */}
          <div className="p-6">
            <DataTable
              value={filteredBookings}
              loading={loading}
              globalFilter={globalFilter}
              emptyMessage="Không có đơn hàng nào"
              paginator
              rows={10}
              rowsPerPageOptions={[5, 10, 25, 50]}
              className="custom-datatable"
              stripedRows
              showGridlines
            >
              <Column
                header="Khách hàng"
                body={customerTemplate}
                sortable
                style={{ minWidth: "200px" }}
              />
              <Column
                header="Tour"
                body={tourTemplate}
                sortable
                style={{ minWidth: "250px" }}
              />
              <Column
                header="Số lượng"
                body={quantityTemplate}
                sortable
                style={{ minWidth: "150px" }}
              />
              <Column
                header="Tổng tiền"
                body={priceTemplate}
                sortable
                style={{ minWidth: "150px" }}
              />
              <Column
                header="Ngày đặt"
                body={dateTemplate}
                sortable
                style={{ minWidth: "120px" }}
              />
              <Column
                field="status"
                header="Trạng thái"
                body={statusTemplate}
                sortable
                style={{ minWidth: "150px" }}
              />
              <Column
                header="Thao tác"
                body={actionTemplate}
                style={{ minWidth: "250px" }}
              />
            </DataTable>
          </div>

          {/* Revenue Summary */}
          <div className="px-6 pb-6">
            <div className="relative group">
              <div className="absolute inset-0 bg-linear-to-br from-purple-400 via-pink-500 to-purple-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-linear-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-linear-to-br from-purple-500 to-pink-600 rounded-2xl blur-lg opacity-50"></div>
                      <div className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-xl">
                        <i className="pi pi-dollar text-white text-3xl"></i>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 font-medium mb-1">
                        Tổng doanh thu từ {statistics.confirmed} đơn đã xác nhận
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold bg-linear-to-br from-purple-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                          {statistics.totalRevenue.toLocaleString()}
                        </span>
                        <span className="text-2xl font-semibold text-purple-600">
                          VNĐ
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-center px-6 py-3 bg-white/80 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                      <p className="text-xs text-gray-500 mb-1 font-medium">
                        Trung bình/đơn
                      </p>
                      <p className="text-xl font-bold text-purple-600">
                        {statistics.confirmed > 0
                          ? (
                              statistics.totalRevenue / statistics.confirmed
                            ).toLocaleString(undefined, {
                              maximumFractionDigits: 0,
                            })
                          : 0}{" "}
                        VNĐ
                      </p>
                    </div>
                    <div className="text-center px-6 py-3 bg-white/80 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                      <p className="text-xs text-gray-500 mb-1 font-medium">
                        Tỉ lệ xác nhận
                      </p>
                      <p className="text-xl font-bold text-pink-600">
                        {statistics.total > 0
                          ? (
                              (statistics.confirmed / statistics.total) *
                              100
                            ).toFixed(1)
                          : 0}
                        %
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reject Dialog */}
      <Dialog
        visible={rejectDialog}
        onHide={() => {
          setRejectDialog(false);
          setRejectReason("");
          setSelectedBooking(null);
        }}
        header="Từ chối đơn hàng"
        style={{ width: "500px" }}
        className="custom-dialog"
      >
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Lý do từ chối *
            </label>
            <InputTextarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              rows={5}
              className="w-full"
              placeholder="Nhập lý do từ chối đơn hàng..."
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button
              label="Hủy"
              icon="pi pi-times"
              onClick={() => {
                setRejectDialog(false);
                setRejectReason("");
                setSelectedBooking(null);
              }}
              className="p-button-text"
            />
            <Button
              label="Xác nhận từ chối"
              icon="pi pi-check"
              onClick={handleReject}
              className="bg-linear-to-br from-red-500 to-rose-600 border-0"
            />
          </div>
        </div>
      </Dialog>

      {/* Detail Dialog */}
      <Dialog
        visible={detailDialog}
        onHide={() => {
          setDetailDialog(false);
          setSelectedBooking(null);
        }}
        header={
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
              <i className="pi pi-file-o text-xl"></i>
            </div>
            <div>
              <span className="font-bold text-gray-800 text-lg block">
                Chi tiết đơn hàng
              </span>
              <span className="text-sm text-gray-500 font-normal">
                Mã đơn: {selectedBooking?.id}
              </span>
            </div>
          </div>
        }
        style={{ width: "900px", maxHeight: "90vh" }}
        className="custom-dialog"
        contentClassName="p-0"
      >
        {selectedBooking && (
          <div className="flex flex-col max-h-[75vh] overflow-y-auto">
            {/* Status Banner */}
            <div className="sticky top-0 z-10 bg-white border-b border-gray-100 p-4 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm font-medium">
                  Trạng thái đơn hàng:
                </span>
                {statusTemplate(selectedBooking)}
              </div>
              <div className="text-sm text-gray-500">
                Ngày đặt:{" "}
                <span className="font-medium text-gray-900">
                  {new Date(selectedBooking.booking_date).toLocaleString(
                    "vi-VN"
                  )}
                </span>
              </div>
            </div>

            <div className="p-6 space-y-6 bg-gray-50/50">
              {/* Main Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Customer Info */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                  <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2 pb-3 border-b border-gray-50">
                    <i className="pi pi-user text-teal-600 bg-teal-50 p-2 rounded-lg"></i>
                    Thông tin khách hàng
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-id-card"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Họ và tên
                        </p>
                        <p className="text-gray-900 font-medium">
                          {selectedBooking.user?.name || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-envelope"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Email
                        </p>
                        <p className="text-gray-900 font-medium">
                          {selectedBooking.user?.email || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-phone"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Số điện thoại
                        </p>
                        <p className="text-gray-900 font-medium">
                          {selectedBooking.user?.phone || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-globe"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Địa chỉ
                        </p>
                        <p className="text-gray-900 font-medium">
                          {selectedBooking.user?.address || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-globe"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Quốc gia
                        </p>
                        <p className="text-gray-900 font-medium">
                          {selectedBooking.user?.country || "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tour Info */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                  <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2 pb-3 border-b border-gray-50">
                    <i className="pi pi-map text-blue-600 bg-blue-50 p-2 rounded-lg"></i>
                    Thông tin Tour
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-flag"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Tên Tour
                        </p>
                        <p className="text-gray-900 font-medium line-clamp-2">
                          {selectedBooking.tour?.name || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-calendar"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Ngày khởi hành
                        </p>
                        <p className="text-gray-900 font-medium">
                          {selectedBooking.departure?.departure_date
                            ? new Date(
                                selectedBooking.departure.departure_date
                              ).toLocaleDateString("vi-VN")
                            : "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-users"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Số lượng khách
                        </p>
                        <div className="flex flex-wrap gap-2 mt-1">
                          <Tag
                            value={`Người lớn: ${selectedBooking.adult_quantity}`}
                            severity="info"
                            className="bg-blue-50 text-blue-700 border border-blue-100"
                          />
                          {selectedBooking.child_quantity > 0 && (
                            <Tag
                              value={`Trẻ em: ${selectedBooking.child_quantity}`}
                              severity="success"
                              className="bg-green-50 text-green-700 border border-green-100"
                            />
                          )}
                          {(selectedBooking.toddler_quantity > 0 ||
                            selectedBooking.infant_quantity > 0) && (
                            <Tag
                              value={`Em bé: ${
                                selectedBooking.toddler_quantity +
                                selectedBooking.infant_quantity
                              }`}
                              severity="warning"
                              className="bg-orange-50 text-orange-700 border border-orange-100"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Note Section - New Field */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2 pb-3 border-b border-gray-50">
                  <i className="pi pi-align-left text-orange-600 bg-orange-50 p-2 rounded-lg"></i>
                  Ghi chú đơn hàng
                </h3>
                <div className="bg-yellow-50/50 p-4 rounded-xl border border-yellow-100 text-gray-700 leading-relaxed italic">
                  {selectedBooking.note ? (
                    <>
                      <i className="pi pi-info-circle mr-2 text-yellow-600"></i>
                      {selectedBooking.note}
                    </>
                  ) : (
                    <span className="text-gray-400 not-italic">
                      Không có ghi chú nào cho đơn hàng này.
                    </span>
                  )}
                </div>
              </div>

              {/* Travelers List */}
              {selectedBooking.tour_booking_customers &&
                selectedBooking.tour_booking_customers.length > 0 && (
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2 pb-3 border-b border-gray-50">
                      <i className="pi pi-users text-purple-600 bg-purple-50 p-2 rounded-lg"></i>
                      Danh sách người đi (
                      {selectedBooking.tour_booking_customers.length} khách)
                    </h3>
                    <div className="overflow-hidden rounded-xl border border-gray-200">
                      <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-6 py-3 font-semibold">STT</th>
                            <th className="px-6 py-3 font-semibold">
                              Họ và tên
                            </th>
                            <th className="px-6 py-3 font-semibold">
                              Ngày sinh
                            </th>
                            <th className="px-6 py-3 font-semibold">Tuổi</th>
                            <th className="px-6 py-3 font-semibold">
                              Giới tính
                            </th>
                            <th className="px-6 py-3 font-semibold text-right">
                              Giá áp dụng
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {selectedBooking.tour_booking_customers.map(
                            (customer, index) => (
                              <tr
                                key={customer.id}
                                className="bg-white hover:bg-gray-50 transition-colors"
                              >
                                <td className="px-6 py-4">{index + 1}</td>
                                <td className="px-6 py-4 font-medium text-gray-900">
                                  {customer.full_name}
                                </td>
                                <td className="px-6 py-4">
                                  {new Date(
                                    customer.birthday
                                  ).toLocaleDateString("vi-VN")}
                                </td>
                                <td className="px-6 py-4">
                                  {customer.age} tuổi
                                </td>
                                <td className="px-6 py-4">
                                  <Tag
                                    value={
                                      customer.gender === "Male" ? "Nam" : "Nữ"
                                    }
                                    severity={
                                      customer.gender === "Male"
                                        ? "info"
                                        : "danger"
                                    }
                                    className="px-2"
                                  />
                                </td>
                                <td className="px-6 py-4 text-right font-medium text-emerald-600">
                                  {Number(
                                    customer.price_applied
                                  ).toLocaleString()}{" "}
                                  VNĐ
                                </td>
                              </tr>
                            )
                          )}
                        </tbody>
                        <tfoot className="bg-gray-50 border-t border-gray-200 font-semibold text-gray-900">
                          <tr>
                            <td
                              colSpan={5}
                              className="px-6 py-3 text-right text-gray-600"
                            >
                              Tổng cộng:
                            </td>
                            <td className="px-6 py-3 text-right text-emerald-600">
                              {selectedBooking.tour_booking_customers
                                .reduce(
                                  (sum, c) => sum + Number(c.price_applied),
                                  0
                                )
                                .toLocaleString()}{" "}
                              VNĐ
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>
                )}

              {/* Payment Summary */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2 pb-3 border-b border-gray-50">
                  <i className="pi pi-wallet text-emerald-600 bg-emerald-50 p-2 rounded-lg"></i>
                  Chi tiết thanh toán
                </h3>
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-gray-50 rounded-xl p-6">
                  <div className="space-y-3 w-full md:w-1/2">
                    <div className="flex justify-between text-gray-600">
                      <span>Phương thức thanh toán:</span>
                      <span className="font-medium text-gray-900">
                        {selectedBooking.payment?.method ||
                          "Thanh toán trực tiếp"}
                      </span>
                    </div>
                    {selectedBooking.voucher && (
                      <div className="flex justify-between text-purple-600">
                        <span>Voucher áp dụng:</span>
                        <span className="font-bold bg-purple-100 px-2 py-0.5 rounded text-xs">
                          {selectedBooking.voucher.code}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-gray-600">
                      <span>Tổng tiền tour:</span>
                      <span>
                        {Number(selectedBooking.total_price).toLocaleString()}{" "}
                        VNĐ
                      </span>
                    </div>
                    <div className="flex justify-between text-red-500">
                      <span>Giảm giá:</span>
                      <span>
                        -
                        {Number(
                          selectedBooking.discount_amount || 0
                        ).toLocaleString()}{" "}
                        VNĐ
                      </span>
                    </div>
                  </div>

                  <div className="hidden md:block w-px h-24 bg-gray-200"></div>

                  <div className="w-full md:w-1/2 flex flex-col items-end justify-center text-right">
                    <span className="text-gray-500 text-sm mb-1 uppercase tracking-wide font-medium">
                      Thành tiền
                    </span>
                    <span className="text-4xl font-extrabold text-emerald-600 tracking-tight">
                      {Number(selectedBooking.final_price).toLocaleString()}
                    </span>
                    <span className="text-emerald-600/70 font-medium">VNĐ</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
