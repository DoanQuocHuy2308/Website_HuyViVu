"use client";

import React, { useEffect, useState, useRef } from "react";
import { useVouchers } from "@/hooks/useVouchers";
import { Vouchers } from "@/models/Vouchers";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Dropdown } from "primereact/dropdown";
import { Calendar } from "primereact/calendar";
import { InputNumber } from "primereact/inputnumber";
import { Toast } from "primereact/toast";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Tag } from "primereact/tag";
import { ProgressBar } from "primereact/progressbar";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

export default function VoucherManagement() {
  useDocumentTitle("Quản lý Voucher");

  const {
    vouchers,
    loading,
    loadVouchers,
    createVoucher,
    updateVoucher,
    deleteVoucher,
  } = useVouchers();
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [dialog, setDialog] = useState<boolean>(false);
  const [editMode, setEditMode] = useState<boolean>(false);
  const [selectedVoucher, setSelectedVoucher] = useState<Vouchers | null>(null);
  const toast = useRef<Toast>(null);

  // Form state
  const [formData, setFormData] = useState<Partial<Vouchers>>({
    code: "",
    name: "",
    description: "",
    discount_type: "Percentage",
    discount_value: 0,
    start_date: new Date(),
    end_date: new Date(),
    total_count: 0,
    used_count: 0,
    status: "active",
  });

  useEffect(() => {
    loadVouchers();
  }, []);

  const openNew = () => {
    setFormData({
      code: "",
      name: "",
      description: "",
      discount_type: "Percentage",
      discount_value: 0,
      start_date: new Date(),
      end_date: new Date(),
      total_count: 0,
      used_count: 0,
      status: "active",
    });
    setEditMode(false);
    setDialog(true);
  };

  const openEdit = (voucher: Vouchers) => {
    setFormData({
      ...voucher,
      start_date: new Date(voucher.start_date),
      end_date: new Date(voucher.end_date),
    });
    setSelectedVoucher(voucher);
    setEditMode(true);
    setDialog(true);
  };

  const hideDialog = () => {
    setDialog(false);
    setSelectedVoucher(null);
  };

  const handleSave = async () => {
    try {
      // Validation
      if (!formData.code || !formData.name) {
        toast.current?.show({
          severity: "warn",
          summary: "Cảnh báo",
          detail: "Vui lòng điền đầy đủ thông tin bắt buộc",
          life: 3000,
        });
        return;
      }

      if (
        formData.start_date &&
        formData.end_date &&
        formData.start_date >= formData.end_date
      ) {
        toast.current?.show({
          severity: "warn",
          summary: "Cảnh báo",
          detail: "Ngày kết thúc phải sau ngày bắt đầu",
          life: 3000,
        });
        return;
      }

      if (editMode && selectedVoucher) {
        await updateVoucher(selectedVoucher.id, formData);
        toast.current?.show({
          severity: "success",
          summary: "Thành công",
          detail: "Cập nhật voucher thành công",
          life: 3000,
        });
      } else {
        await createVoucher(formData);
        toast.current?.show({
          severity: "success",
          summary: "Thành công",
          detail: "Tạo voucher mới thành công",
          life: 3000,
        });
      }
      hideDialog();
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Có lỗi xảy ra khi lưu voucher",
        life: 3000,
      });
    }
  };

  const confirmDelete = (voucher: Vouchers) => {
    confirmDialog({
      message: `Bạn có chắc chắn muốn xóa voucher "${voucher.name}"?`,
      header: "Xác nhận xóa",
      icon: "pi pi-exclamation-triangle",
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
      acceptClassName: "p-button-danger",
      accept: async () => {
        try {
          await deleteVoucher(voucher.id);
          toast.current?.show({
            severity: "success",
            summary: "Thành công",
            detail: "Xóa voucher thành công",
            life: 3000,
          });
        } catch (error) {
          toast.current?.show({
            severity: "error",
            summary: "Lỗi",
            detail: "Có lỗi xảy ra khi xóa voucher",
            life: 3000,
          });
        }
      },
    });
  };

  // Column templates
  const codeBodyTemplate = (rowData: Vouchers) => {
    return (
      <div className="flex items-center gap-2">
        <i className="pi pi-ticket text-cyan-500"></i>
        <span className="font-semibold text-gray-800">{rowData.code}</span>
      </div>
    );
  };

  const discountBodyTemplate = (rowData: Vouchers) => {
    return (
      <div className="flex items-center gap-2">
        {rowData.discount_type === "Percentage" ? (
          <Tag
            value={`${rowData.discount_value}%`}
            severity="success"
            className="px-3 py-1"
          />
        ) : (
          <Tag
            value={`${Number(rowData.discount_value).toLocaleString()} VNĐ`}
            severity="info"
            className="px-3 py-1"
          />
        )}
      </div>
    );
  };

  const dateBodyTemplate = (rowData: Vouchers) => {
    return (
      <div className="text-sm">
        <div className="text-gray-600">
          <i className="pi pi-calendar mr-1"></i>
          {new Date(rowData.start_date).toLocaleDateString("vi-VN")}
        </div>
        <div className="text-gray-600">
          <i className="pi pi-calendar mr-1"></i>
          {new Date(rowData.end_date).toLocaleDateString("vi-VN")}
        </div>
      </div>
    );
  };

  const usageBodyTemplate = (rowData: Vouchers) => {
    const percentage =
      rowData.total_count > 0
        ? (rowData.used_count / rowData.total_count) * 100
        : 0;
    return (
      <div className="w-full">
        <div className="text-xs text-gray-600 mb-1">
          {rowData.used_count} / {rowData.total_count}
        </div>
        <ProgressBar value={percentage} showValue={false} className="h-2" />
      </div>
    );
  };

  const statusBodyTemplate = (rowData: Vouchers) => {
    return (
      <Tag
        value={rowData.status === "Active" ? "Hoạt động" : "Không hoạt động"}
        severity={rowData.status === "Active" ? "success" : "danger"}
        className="px-3 py-1"
      />
    );
  };

  const actionBodyTemplate = (rowData: Vouchers) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-pencil"
          rounded
          outlined
          className="p-button-warning"
          onClick={() => openEdit(rowData)}
          tooltip="Chỉnh sửa"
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

  const discountTypes = [
    { label: "Phần trăm (%)", value: "Percentage" },
    { label: "Số tiền cố định (VNĐ)", value: "Fixed" },
  ];

  const statusOptions = [
    { label: "Hoạt động", value: "Active" },
    { label: "Không hoạt động", value: "Inactive" },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-cyan-50 py-2 px-4">
      <Toast ref={toast} />
      <ConfirmDialog />
      <div className="mb-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
            <i className="pi pi-ticket text-white text-2xl"></i>
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-linear-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Quản lý Voucher
            </h1>
            <p className="text-gray-600 text-sm">
              Quản lý mã giảm giá cho hệ thống
            </p>
          </div>
        </div>
      </div>
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 overflow-hidden">
        <div className="p-6 bg-linear-to-r from-cyan-500/10 to-blue-500/10 border-b border-gray-200">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full md:w-96">
              <i className="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
              <InputText
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
                placeholder="Tìm kiếm theo mã hoặc tên..."
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-cyan-500 transition-all"
              />
            </div>
            <Button
              label="Tạo Voucher Mới"
              icon="pi pi-plus"
              onClick={openNew}
              className="bg-linear-to-r from-cyan-500 to-blue-600 border-0 px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all"
            />
          </div>
        </div>

        <div className="p-6">
          <DataTable
            value={vouchers}
            loading={loading}
            globalFilter={globalFilter}
            emptyMessage="Không có voucher nào"
            paginator
            rows={10}
            rowsPerPageOptions={[5, 10, 25, 50]}
            className="custom-datatable"
            stripedRows
          >
            <Column
              field="code"
              header="Mã Voucher"
              body={codeBodyTemplate}
              sortable
            />
            <Column field="name" header="Tên" sortable />
            <Column
              field="discount_value"
              header="Giảm giá"
              body={discountBodyTemplate}
              sortable
            />
            <Column header="Thời gian" body={dateBodyTemplate} />
            <Column header="Sử dụng" body={usageBodyTemplate} />
            <Column
              field="status"
              header="Trạng thái"
              body={statusBodyTemplate}
              sortable
            />
            <Column
              header="Thao tác"
              body={actionBodyTemplate}
              style={{ width: "150px" }}
            />
          </DataTable>
        </div>
      </div>

      {/* Dialog */}
      <Dialog
        visible={dialog}
        style={{ width: "600px" }}
        header={
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <i className="pi pi-ticket text-white"></i>
            </div>
            <span className="text-xl font-semibold">
              {editMode ? "Chỉnh sửa Voucher" : "Tạo Voucher Mới"}
            </span>
          </div>
        }
        modal
        className="p-fluid"
        onHide={hideDialog}
      >
        <div className="space-y-4 pt-4">
          {/* Code */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Mã Voucher <span className="text-red-500">*</span>
            </label>
            <InputText
              value={formData.code}
              onChange={(e) =>
                setFormData({ ...formData, code: e.target.value.toUpperCase() })
              }
              placeholder="VD: SUMMER2024"
              className="w-full rounded-lg"
              disabled={editMode}
            />
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Tên Voucher <span className="text-red-500">*</span>
            </label>
            <InputText
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="VD: Giảm giá mùa hè"
              className="w-full rounded-lg"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Mô tả
            </label>
            <InputTextarea
              value={formData.description || ""}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Mô tả chi tiết về voucher..."
              rows={3}
              className="w-full rounded-lg"
            />
          </div>

          {/* Discount Type & Value */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Loại giảm giá
              </label>
              <Dropdown
                value={formData.discount_type}
                options={discountTypes}
                onChange={(e) =>
                  setFormData({ ...formData, discount_type: e.value })
                }
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Giá trị
              </label>
              <InputNumber
                value={formData.discount_value}
                onValueChange={(e) =>
                  setFormData({ ...formData, discount_value: e.value || 0 })
                }
                mode="decimal"
                minFractionDigits={0}
                maxFractionDigits={2}
                className="w-full"
              />
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Ngày bắt đầu
              </label>
              <Calendar
                value={formData.start_date}
                onChange={(e) =>
                  setFormData({ ...formData, start_date: e.value as Date })
                }
                dateFormat="dd/mm/yy"
                className="w-full"
                showIcon
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Ngày kết thúc
              </label>
              <Calendar
                value={formData.end_date}
                onChange={(e) =>
                  setFormData({ ...formData, end_date: e.value as Date })
                }
                dateFormat="dd/mm/yy"
                className="w-full"
                showIcon
              />
            </div>
          </div>

          {/* Max Uses */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Số lượt sử dụng tối đa
            </label>
            <InputNumber
              value={formData.total_count}
              onValueChange={(e) =>
                setFormData({ ...formData, total_count: e.value || 0 })
              }
              mode="decimal"
              minFractionDigits={0}
              className="w-full"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Trạng thái
            </label>
            <Dropdown
              value={formData.status}
              options={statusOptions}
              onChange={(e) => setFormData({ ...formData, status: e.value })}
              className="w-full"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
          <Button
            label="Hủy"
            icon="pi pi-times"
            onClick={hideDialog}
            className="p-button-text"
          />
          <Button
            label="Lưu"
            icon="pi pi-check"
            onClick={handleSave}
            className="bg-linear-to-r from-cyan-500 to-blue-600 border-0"
          />
        </div>
      </Dialog>
    </div>
  );
}
