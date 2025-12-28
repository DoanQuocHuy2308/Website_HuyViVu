"use client";
import React, { useEffect, useState, useRef } from "react";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Dialog } from "primereact/dialog";
import { Toast } from "primereact/toast";
import { InputTextarea } from "primereact/inputtextarea";
import { classNames } from "primereact/utils";
import { Card } from "primereact/card";
import { useSuppliers } from "@/hooks/useSuppliers";
import { Supplier } from "@/models/Suppliers";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function SuppliersManager() {
  useDocumentTitle("Quản lý Nhà Cung Cấp");
  const {
    suppliers,
    loading,
    loadSuppliers,
    addSupplier,
    editSupplier,
    removeSupplier,
  } = useSuppliers();
  const [supplierDialog, setSupplierDialog] = useState(false);
  const [deleteSupplierDialog, setDeleteSupplierDialog] = useState(false);
  const [supplier, setSupplier] = useState<Partial<Supplier>>({});
  const [submitted, setSubmitted] = useState(false);
  const [globalFilter, setGlobalFilter] = useState("");
  const toast = useRef<Toast>(null);

  useEffect(() => {
    loadSuppliers();
  }, [loadSuppliers]);

  const openNew = () => {
    setSupplier({});
    setSubmitted(false);
    setSupplierDialog(true);
  };

  const hideDialog = () => {
    setSubmitted(false);
    setSupplierDialog(false);
  };

  const hideDeleteSupplierDialog = () => {
    setDeleteSupplierDialog(false);
  };

  const saveSupplier = async () => {
    setSubmitted(true);

    if (supplier.name?.trim()) {
      try {
        if (supplier.id) {
          await editSupplier(supplier.id, supplier);
          toast.current?.show({
            severity: "success",
            summary: "Thành công",
            detail: "Cập nhật nhà cung cấp thành công",
            life: 3000,
          });
        } else {
          await addSupplier(supplier as Omit<Supplier, "id">);
          toast.current?.show({
            severity: "success",
            summary: "Thành công",
            detail: "Thêm mới nhà cung cấp thành công",
            life: 3000,
          });
        }
        setSupplierDialog(false);
        setSupplier({});
      } catch (error) {
        toast.current?.show({
          severity: "error",
          summary: "Lỗi",
          detail: "Không thể lưu thông tin nhà cung cấp",
          life: 3000,
        });
      }
    }
  };

  const editSupplierAction = (supplier: Supplier) => {
    setSupplier({ ...supplier });
    setSupplierDialog(true);
  };

  const confirmDeleteSupplier = (supplier: Supplier) => {
    setSupplier(supplier);
    setDeleteSupplierDialog(true);
  };

  const deleteSupplierAction = async () => {
    if (supplier.id) {
      try {
        await removeSupplier(supplier.id);
        toast.current?.show({
          severity: "success",
          summary: "Thành công",
          detail: "Đã xóa nhà cung cấp",
          life: 3000,
        });
        setDeleteSupplierDialog(false);
        setSupplier({});
      } catch (error) {
        toast.current?.show({
          severity: "error",
          summary: "Lỗi",
          detail: "Không thể xóa nhà cung cấp",
          life: 3000,
        });
      }
    }
  };

  const onInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    name: string
  ) => {
    const val = (e.target && e.target.value) || "";
    setSupplier((prev) => ({ ...prev, [name]: val }));
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 space-y-8 animate-fade-in">
      <Toast ref={toast} />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
            Quản lý Nhà Cung Cấp
          </h1>
          <p className="text-gray-500 font-medium">
            Quản lý danh sách đối tác, khách sạn, hãng xe và các đơn vị cung ứng
            dịch vụ
          </p>
        </div>
        <Button
          label="Thêm mới"
          icon="pi pi-plus"
          className="p-button-rounded bg-linear-to-r from-teal-600 to-cyan-600 border-none shadow-lg shadow-teal-200 hover:shadow-teal-300 transition-all font-semibold px-6 py-3"
          onClick={openNew}
        />
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="group relative">
          <div className="absolute inset-0 bg-linear-to-br from-blue-400 to-indigo-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <Card className="relative bg-white/90 backdrop-blur-xl shadow-xl border-0 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 rounded-2xl">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl blur-md opacity-40"></div>
                <div className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                  <i className="pi pi-users text-white text-3xl"></i>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">
                  Tổng số nhà cung cấp
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black bg-linear-to-br from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                    {suppliers.length}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="group relative">
          <div className="absolute inset-0 bg-linear-to-br from-emerald-400 to-teal-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <Card className="relative bg-white/90 backdrop-blur-xl shadow-xl border-0 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 rounded-2xl">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-emerald-500 to-teal-600 rounded-2xl blur-md opacity-40"></div>
                <div className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                  <i className="pi pi-check-circle text-white text-3xl"></i>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">
                  Trạng thái hoạt động
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-gray-700">
                    Hệ thống ổn định
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <DataTable
          value={suppliers}
          selectionMode="single"
          dataKey="id"
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25]}
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
          currentPageReportTemplate="Hiển thị {first} đến {last} trong tổng số {totalRecords} nhà cung cấp"
          globalFilter={globalFilter}
          header={
            <div className="flex flex-col md:flex-row justify-between items-center bg-gray-50/50 p-4 rounded-xl gap-4">
              <h3 className="text-xl font-bold text-gray-700 flex items-center gap-2">
                <i className="pi pi-list text-teal-500"></i>
                Danh sách nhà cung cấp
              </h3>
              <span className="p-input-icon-left w-full md:w-auto">
                <i className="pi pi-search text-gray-400" />
                <InputText
                  type="search"
                  onInput={(e) => setGlobalFilter(e.currentTarget.value)}
                  placeholder="Tìm kiếm theo tên, email..."
                  className="pl-10 pr-4 py-2 border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-teal-500 rounded-xl transition-all w-full md:w-80 shadow-sm"
                />
              </span>
            </div>
          }
          loading={loading}
          emptyMessage={
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <i className="pi pi-building text-5xl text-gray-300 mb-4"></i>
              <p className="text-gray-500 text-lg">
                Không tìm thấy nhà cung cấp nào
              </p>
            </div>
          }
          className="p-datatable-lg custom-datatable"
          rowClassName={() => "hover:bg-gray-50 transition-colors duration-200"}
        >
          <Column
            field="name"
            header="Tên nhà cung cấp"
            sortable
            style={{ minWidth: "14rem" }}
            body={(rowData) => (
              <span className="font-bold text-gray-700 text-lg">
                {rowData.name}
              </span>
            )}
          ></Column>
          <Column
            header="Thông tin liên hệ"
            style={{ minWidth: "16rem" }}
            body={(rowData) => (
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-gray-700">
                  <i className="pi pi-phone text-teal-500 text-sm"></i>
                  <span>{rowData.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <i className="pi pi-envelope text-blue-500 text-sm"></i>
                  <span>{rowData.email}</span>
                </div>
              </div>
            )}
          ></Column>
          <Column
            field="address"
            header="Địa chỉ"
            sortable
            style={{ minWidth: "16rem" }}
            body={(rowData) => (
              <span className="text-gray-600 block line-clamp-2">
                {rowData.address}
              </span>
            )}
          ></Column>
          <Column
            body={(rowData) => (
              <div className="flex gap-2 justify-center">
                <Button
                  icon="pi pi-pencil"
                  rounded
                  text
                  className="text-blue-600 hover:bg-blue-50 w-10 h-10 transition-colors"
                  tooltip="Chỉnh sửa"
                  onClick={() => editSupplierAction(rowData)}
                />
                <Button
                  icon="pi pi-trash"
                  rounded
                  text
                  severity="danger"
                  className="text-red-600 hover:bg-red-50 w-10 h-10 transition-colors"
                  tooltip="Xóa"
                  onClick={() => confirmDeleteSupplier(rowData)}
                />
              </div>
            )}
            header="Thao tác"
            style={{ minWidth: "8rem" }}
            alignHeader="center"
          ></Column>
        </DataTable>
      </div>

      <Dialog
        visible={supplierDialog}
        style={{ width: "600px" }}
        breakpoints={{ "960px": "75vw", "641px": "90vw" }}
        header={
          <div className="flex items-center gap-3 text-xl font-bold text-gray-800">
            <i
              className={`pi ${
                supplier.id ? "pi-user-edit" : "pi-user-plus"
              } text-teal-600 text-2xl`}
            ></i>
            {supplier.id ? "Chỉnh sửa Nhà Cung Cấp" : "Thêm mới Nhà Cung Cấp"}
          </div>
        }
        modal
        className="p-fluid custom-dialog"
        footer={
          <div className="flex gap-2 justify-end pt-4 border-t border-gray-100">
            <Button
              label="Hủy bỏ"
              icon="pi pi-times"
              onClick={hideDialog}
              className="p-button-text p-button-secondary font-medium"
            />
            <Button
              label="Lưu thay đổi"
              icon="pi pi-check"
              onClick={saveSupplier}
              className="bg-linear-to-r from-teal-600 to-cyan-600 border-none shadow-lg shadow-teal-200 hover:shadow-teal-300 font-semibold px-6"
            />
          </div>
        }
        onHide={hideDialog}
        contentClassName="rounded-b-2xl"
      >
        <div className="space-y-4 pt-4">
          <div className="field">
            <label
              htmlFor="name"
              className="text-gray-700 font-bold mb-2 block"
            >
              Tên nhà cung cấp <span className="text-red-500">*</span>
            </label>
            <InputText
              id="name"
              value={supplier.name || ""}
              onChange={(e) => onInputChange(e, "name")}
              required
              autoFocus
              className={classNames("w-full", {
                "p-invalid": submitted && !supplier.name,
              })}
              placeholder="Nhập tên nhà cung cấp"
            />
            {submitted && !supplier.name && (
              <small className="p-error">Tên là bắt buộc.</small>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="field">
              <label
                htmlFor="phone"
                className="text-gray-700 font-bold mb-2 block"
              >
                Số điện thoại
              </label>
              <InputText
                id="phone"
                value={supplier.phone || ""}
                onChange={(e) => onInputChange(e, "phone")}
                placeholder="09xx..."
              />
            </div>
            <div className="field">
              <label
                htmlFor="email"
                className="text-gray-700 font-bold mb-2 block"
              >
                Email
              </label>
              <InputText
                id="email"
                value={supplier.email || ""}
                onChange={(e) => onInputChange(e, "email")}
                placeholder="example@domain.com"
              />
            </div>
          </div>

          <div className="field">
            <label
              htmlFor="address"
              className="text-gray-700 font-bold mb-2 block"
            >
              Địa chỉ
            </label>
            <InputTextarea
              id="address"
              value={supplier.address || ""}
              onChange={(e) => onInputChange(e, "address")}
              rows={3}
              className="w-full"
              placeholder="Nhập địa chỉ đầy đủ"
            />
          </div>

          <div className="field">
            <label
              htmlFor="description"
              className="text-gray-700 font-bold mb-2 block"
            >
              Mô tả
            </label>
            <InputTextarea
              id="description"
              value={supplier.description || ""}
              onChange={(e) => onInputChange(e, "description")}
              rows={3}
              className="w-full"
              placeholder="Ghi chú thêm về nhà cung cấp này"
            />
          </div>
        </div>
      </Dialog>

      <Dialog
        visible={deleteSupplierDialog}
        style={{ width: "450px" }}
        header="Xác nhận xóa"
        modal
        footer={
          <div className="flex gap-2 justify-end">
            <Button
              label="Hủy bỏ"
              icon="pi pi-times"
              onClick={hideDeleteSupplierDialog}
              className="p-button-text"
            />
            <Button
              label="Xóa"
              icon="pi pi-trash"
              severity="danger"
              onClick={deleteSupplierAction}
              autoFocus
            />
          </div>
        }
        onHide={hideDeleteSupplierDialog}
      >
        <div className="flex items-center gap-4">
          <i className="pi pi-exclamation-triangle mr-3 text-4xl text-yellow-500" />
          {supplier && (
            <span className="text-lg">
              Bạn có chắc chắn muốn xóa <b>{supplier.name}</b> không?
            </span>
          )}
        </div>
      </Dialog>
    </div>
  );
}
