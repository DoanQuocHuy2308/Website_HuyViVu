"use client";

import React, { useEffect, useState, useRef, useMemo } from "react";
import { usePayments } from "@/hooks/usePayments";
import { Payments } from "@/models/Payments";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import { Toast } from "primereact/toast";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Tag } from "primereact/tag";
import { Card } from "primereact/card";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

export default function PaymentManagement() {
  const {
    payments,
    loading,
    loadPayments,
    updatePayment,
    deletePayment,
    exportToExcel,
  } = usePayments();
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [methodFilter, setMethodFilter] = useState<string>("All");
  const [statusDialog, setStatusDialog] = useState<boolean>(false);
  const [selectedPayment, setSelectedPayment] = useState<Payments | null>(null);
  const [newStatus, setNewStatus] = useState<string>("");
  const toast = useRef<Toast>(null);

  useEffect(() => {
    loadPayments();
  }, []);

  useDocumentTitle("Quản lý thanh toán");

  const handleExport = async () => {
    try {
      await exportToExcel();
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Xuất file Excel thành công",
        life: 3000,
      });
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể xuất file Excel",
        life: 3000,
      });
    }
  };

  // Filter payments based on status and method
  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const matchesStatus =
        statusFilter === "All" || payment.status === statusFilter;
      const matchesMethod =
        methodFilter === "All" || payment.method === methodFilter;
      return matchesStatus && matchesMethod;
    });
  }, [payments, statusFilter, methodFilter]);

  // Calculate statistics
  const statistics = useMemo(() => {
    const total = payments.length;
    const totalAmount = payments.reduce((sum, p) => sum + Number(p.amount), 0);
    const pending = payments.filter((p) => p.status === "Pending").length;
    const completed = payments.filter((p) => p.status === "Completed").length;
    const failed = payments.filter((p) => p.status === "Failed").length;

    return { total, totalAmount, pending, completed, failed };
  }, [payments]);

  const openStatusDialog = (payment: Payments) => {
    setSelectedPayment(payment);
    setNewStatus(payment.status);
    setStatusDialog(true);
  };

  const hideStatusDialog = () => {
    setStatusDialog(false);
    setSelectedPayment(null);
  };

  const handleUpdateStatus = async () => {
    if (!selectedPayment) return;

    try {
      await updatePayment(selectedPayment.id, { status: newStatus });
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Cập nhật trạng thái thanh toán thành công",
        life: 3000,
      });
      hideStatusDialog();
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Có lỗi xảy ra khi cập nhật trạng thái",
        life: 3000,
      });
    }
  };

  const confirmDelete = (payment: Payments) => {
    confirmDialog({
      message: `Bạn có chắc chắn muốn xóa giao dịch "${payment.transaction_code}"?`,
      header: "Xác nhận xóa",
      icon: "pi pi-exclamation-triangle",
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
      acceptClassName: "p-button-danger",
      accept: async () => {
        try {
          await deletePayment(payment.id);
          toast.current?.show({
            severity: "success",
            summary: "Thành công",
            detail: "Xóa giao dịch thành công",
            life: 3000,
          });
        } catch (error) {
          toast.current?.show({
            severity: "error",
            summary: "Lỗi",
            detail: "Có lỗi xảy ra khi xóa giao dịch",
            life: 3000,
          });
        }
      },
    });
  };

  // Column templates
  const transactionCodeTemplate = (rowData: Payments) => {
    return (
      <div className="flex items-center gap-2">
        <i className="pi pi-hashtag text-purple-500"></i>
        <span className="font-semibold text-gray-800">
          {rowData.transaction_code || "N/A"}
        </span>
      </div>
    );
  };

  const userTemplate = (rowData: Payments) => {
    return (
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <i className="pi pi-user text-blue-500 text-xs"></i>
          <span className="font-semibold text-gray-800">
            {rowData.user?.name || "N/A"}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <i className="pi pi-envelope"></i>
          <span>{rowData.user?.email || "N/A"}</span>
        </div>
        {rowData.user?.phone && (
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <i className="pi pi-phone"></i>
            <span>{rowData.user.phone}</span>
          </div>
        )}
      </div>
    );
  };

  const amountTemplate = (rowData: Payments) => {
    return (
      <div className="flex items-center gap-2">
        <i className="pi pi-money-bill text-green-500"></i>
        <span className="font-bold text-green-600">
          {Number(rowData.amount).toLocaleString()} VNĐ
        </span>
      </div>
    );
  };

  const methodTemplate = (rowData: Payments) => {
    const methodIcons: Record<string, string> = {
      "QR Code": "pi-qrcode",
      Momo: "pi-qrcode",
      "Bank Transfer": "pi-building",
      "Credit Card": "pi-credit-card",
      "E-Wallet": "pi-wallet",
      Cash: "pi-money-bill",
    };

    const methodColors: Record<string, string> = {
      "QR Code": "text-gray-600",
      Momo: "text-pink-600",
      "Bank Transfer": "text-blue-600",
      "Credit Card": "text-purple-600",
      "E-Wallet": "text-orange-600",
      Cash: "text-green-600",
    };

    return (
      <div className="flex items-center gap-2">
        <i
          className={`pi ${methodIcons[rowData.method] || "pi-circle"} ${
            methodColors[rowData.method] || "text-gray-600"
          }`}
        ></i>
        <span>{rowData.method}</span>
      </div>
    );
  };

  const statusTemplate = (rowData: Payments) => {
    const statusSeverity: Record<
      string,
      "success" | "warning" | "danger" | "info"
    > = {
      Completed: "success",
      Pending: "warning",
      Failed: "danger",
      Refunded: "info",
    };

    return (
      <Tag
        value={
          rowData.status === "Completed"
            ? "Hoàn thành"
            : rowData.status === "Pending"
            ? "Đang xử lý"
            : rowData.status === "Failed"
            ? "Thất bại"
            : "Hoàn tiền"
        }
        severity={statusSeverity[rowData.status] || "info"}
        className="px-3 py-1"
      />
    );
  };

  const dateTemplate = (rowData: Payments) => {
    return (
      <div className="text-sm text-gray-600">
        <i className="pi pi-calendar mr-1"></i>
        {rowData.createdAt
          ? new Date(rowData.createdAt).toLocaleString("vi-VN")
          : "N/A"}
      </div>
    );
  };

  const actionTemplate = (rowData: Payments) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-pencil"
          rounded
          outlined
          className="p-button-warning"
          onClick={() => openStatusDialog(rowData)}
          tooltip="Cập nhật trạng thái"
          tooltipOptions={{ position: "top" }}
        />
        <Button
          icon="pi pi-trash"
          rounded
          outlined
          className="p-button-danger"
          onClick={() => confirmDelete(rowData)}
          tooltip="Xóa"
          tooltipOptions={{ position: "top" }}
        />
      </div>
    );
  };

  const statusOptions = [
    { label: "Tất cả", value: "All" },
    { label: "Đang xử lý", value: "Pending" },
    { label: "Hoàn thành", value: "Completed" },
    { label: "Thất bại", value: "Failed" },
    { label: "Hoàn tiền", value: "Refunded" },
  ];

  const methodOptions = [
    { label: "Tất cả", value: "All" },
    { label: "Momo", value: "Momo" },
    { label: "QR Code", value: "QR Code" },
    { label: "Chuyển khoản", value: "Bank Transfer" },
    { label: "Thẻ tín dụng", value: "Credit Card" },
    { label: "Ví điện tử", value: "E-Wallet" },
    { label: "Tiền mặt", value: "Cash" },
  ];

  const updateStatusOptions = [
    { label: "Đang xử lý", value: "Pending" },
    { label: "Hoàn thành", value: "Completed" },
    { label: "Thất bại", value: "Failed" },
    { label: "Hoàn tiền", value: "Refunded" },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-purple-50 to-pink-50 py-6 px-4">
      <Toast ref={toast} />
      <ConfirmDialog />

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-3">
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-br from-purple-500 to-pink-600 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
            <div className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-300">
              <i className="pi pi-wallet text-white text-3xl"></i>
            </div>
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-linear-to-br from-purple-600 via-pink-600 to-purple-600 bg-clip-text text-transparent mb-1">
              Quản lý Thanh toán
            </h1>
            <p className="text-gray-600 text-sm flex items-center gap-2">
              <i className="pi pi-chart-line text-purple-500"></i>
              Theo dõi và quản lý các giao dịch thanh toán
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="group relative">
          <div className="absolute inset-0 bg-linear-to-br from-blue-400 to-blue-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <Card className="relative bg-white/90 backdrop-blur-xl shadow-xl border-0 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-blue-500 to-blue-600 rounded-xl blur-md opacity-50"></div>
                <div className="relative w-14 h-14 rounded-xl bg-linear-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
                  <i className="pi pi-list text-white text-2xl"></i>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">
                  Tổng giao dịch
                </p>
                <p className="text-3xl font-bold bg-linear-to-br from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  {Number(statistics.total).toLocaleString()}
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
                <div className="absolute inset-0 bg-linear-to-br from-yellow-500 to-orange-500 rounded-xl blur-md opacity-50"></div>
                <div className="relative w-14 h-14 rounded-xl bg-linear-to-br from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg">
                  <i className="pi pi-clock text-white text-2xl"></i>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">
                  Đang xử lý
                </p>
                <p className="text-3xl font-bold bg-linear-to-br from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                  {Number(statistics.pending).toLocaleString()}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Completed */}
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
              <div>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">
                  Hoàn thành
                </p>
                <p className="text-3xl font-bold bg-linear-to-br from-emerald-600 to-teal-700 bg-clip-text text-transparent">
                  {Number(statistics.completed).toLocaleString()}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Failed */}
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
              <div>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">
                  Thất bại
                </p>
                <p className="text-3xl font-bold bg-linear-to-br from-red-600 to-rose-700 bg-clip-text text-transparent">
                  {Number(statistics.failed).toLocaleString()}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Main Card */}
      <div className="relative group">
        <div className="absolute inset-0 bg-linear-to-br from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
        <div className="relative bg-white/90 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/40 overflow-hidden">
          {/* Toolbar */}
          <div className="p-6 bg-linear-to-br from-purple-500/10 via-pink-500/10 to-purple-500/10 border-b border-purple-200/50">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
              <div className="relative w-full md:w-96 group/search">
                <div className="absolute inset-0 bg-linear-to-br from-purple-500 to-pink-500 rounded-xl blur-md opacity-0 group-hover/search:opacity-20 transition-opacity duration-300"></div>
                <i className="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-purple-400 z-10"></i>
                <InputText
                  value={globalFilter}
                  onChange={(e) => setGlobalFilter(e.target.value)}
                  placeholder="Tìm kiếm theo mã giao dịch hoặc tên người dùng..."
                  className="relative w-full pl-12 pr-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-200 transition-all shadow-sm hover:shadow-md"
                />
              </div>
              <div className="flex gap-3">
                <Dropdown
                  value={statusFilter}
                  options={statusOptions}
                  onChange={(e) => setStatusFilter(e.value)}
                  placeholder="Lọc theo trạng thái"
                  className="w-48 shadow-sm hover:shadow-md transition-shadow"
                />
                <Dropdown
                  value={methodFilter}
                  options={methodOptions}
                  onChange={(e) => setMethodFilter(e.value)}
                  placeholder="Lọc theo phương thức"
                  className="w-48 shadow-sm hover:shadow-md transition-shadow"
                />
                <Button
                  label="Xuất Excel"
                  icon="pi pi-file-excel"
                  onClick={handleExport}
                  className="bg-linear-to-br from-green-500 to-emerald-600 border-0 shadow-lg hover:shadow-xl transition-all"
                  loading={loading}
                />
              </div>
            </div>
          </div>

          {/* DataTable */}
          <div className="p-6">
            <DataTable
              value={filteredPayments}
              loading={loading}
              globalFilter={globalFilter}
              emptyMessage="Không có giao dịch nào"
              paginator
              rows={10}
              rowsPerPageOptions={[5, 10, 25, 50]}
              className="custom-datatable"
              stripedRows
            >
              <Column
                field="transaction_code"
                header="Mã giao dịch"
                body={transactionCodeTemplate}
                sortable
              />
              <Column header="Người dùng" body={userTemplate} />
              <Column
                field="amount"
                header="Số tiền"
                body={amountTemplate}
                sortable
              />
              <Column
                field="method"
                header="Phương thức"
                body={methodTemplate}
                sortable
              />
              <Column
                field="status"
                header="Trạng thái"
                body={statusTemplate}
                sortable
              />
              <Column header="Ngày tạo" body={dateTemplate} sortable />
              <Column
                header="Thao tác"
                body={actionTemplate}
                style={{ width: "150px" }}
              />
            </DataTable>
          </div>

          {/* Total Amount Summary */}
          <div className="px-6 pb-6">
            <div className="relative group">
              <div className="absolute inset-0 bg-linear-to-br from-green-400 via-emerald-500 to-teal-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-linear-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-linear-to-br from-green-500 to-emerald-600 rounded-2xl blur-lg opacity-50"></div>
                      <div className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-xl">
                        <i className="pi pi-wallet text-white text-3xl"></i>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 font-medium mb-1">
                        Tổng doanh thu từ {filteredPayments.length} giao dịch
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold bg-linear-to-br from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
                          {Number(statistics.totalAmount).toLocaleString()}
                        </span>
                        <span className="text-2xl font-semibold text-green-600">
                          VNĐ
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-center px-6 py-3 bg-white/80 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                      <p className="text-xs text-gray-500 mb-1 font-medium">
                        Trung bình
                      </p>
                      <p className="text-xl font-bold text-green-600">
                        {filteredPayments.length > 0
                          ? (
                              statistics.totalAmount / filteredPayments.length
                            ).toLocaleString(undefined, {
                              maximumFractionDigits: 0,
                            })
                          : 0}{" "}
                        VNĐ
                      </p>
                    </div>
                    <div className="text-center px-6 py-3 bg-white/80 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                      <p className="text-xs text-gray-500 mb-1 font-medium">
                        Cao nhất
                      </p>
                      <p className="text-xl font-bold text-emerald-600">
                        {filteredPayments.length > 0
                          ? Math.max(
                              ...filteredPayments.map((p) => Number(p.amount))
                            ).toLocaleString()
                          : 0}{" "}
                        VNĐ
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Update Dialog */}
      <Dialog
        visible={statusDialog}
        style={{ width: "450px" }}
        header={
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-linear-to-br from-purple-500 to-pink-600 flex items-center justify-center">
              <i className="pi pi-pencil text-white"></i>
            </div>
            <span className="text-xl font-semibold">Cập nhật trạng thái</span>
          </div>
        }
        modal
        className="p-fluid"
        onHide={hideStatusDialog}
      >
        <div className="space-y-4 pt-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Mã giao dịch
            </label>
            <InputText
              value={selectedPayment?.transaction_code || "N/A"}
              disabled
              className="w-full rounded-lg bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Số tiền
            </label>
            <InputText
              value={`${selectedPayment?.amount.toLocaleString()} VNĐ`}
              disabled
              className="w-full rounded-lg bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Trạng thái mới <span className="text-red-500">*</span>
            </label>
            <Dropdown
              value={newStatus}
              options={updateStatusOptions}
              onChange={(e) => setNewStatus(e.value)}
              className="w-full"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
          <Button
            label="Hủy"
            icon="pi pi-times"
            onClick={hideStatusDialog}
            className="p-button-text"
          />
          <Button
            label="Cập nhật"
            icon="pi pi-check"
            onClick={handleUpdateStatus}
            className="bg-linear-to-r from-purple-500 to-pink-600 border-0"
          />
        </div>
      </Dialog>
    </div>
  );
}
