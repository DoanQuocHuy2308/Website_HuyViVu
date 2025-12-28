"use client";
import React, { useState, useRef, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Dialog } from "primereact/dialog";
import { Card } from "primereact/card";
import { ServiceType } from "@/models/ServiceType";
import { useServiceTypes } from "@/hooks/useServiceTypes";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function ServiceTypesPage() {
  useDocumentTitle("Quản lý Loại Dịch Vụ");
  const {
    serviceTypes,
    loading,
    loadServiceTypes,
    addServiceType,
    editServiceType,
    removeServiceType,
  } = useServiceTypes();
  const toast = useRef<Toast>(null);

  const [typeDialog, setTypeDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [serviceType, setServiceType] = useState<Partial<ServiceType>>({});
  const [submitted, setSubmitted] = useState(false);
  const [globalFilter, setGlobalFilter] = useState<string>("");

  useEffect(() => {
    loadServiceTypes();
  }, []);

  const openNew = () => {
    setServiceType({});
    setSubmitted(false);
    setTypeDialog(true);
  };

  const hideDialog = () => {
    setSubmitted(false);
    setTypeDialog(false);
  };

  const hideDeleteDialog = () => {
    setDeleteDialog(false);
  };

  const editTypeAction = (type: ServiceType) => {
    setServiceType({ ...type });
    setTypeDialog(true);
  };

  const confirmDeleteType = (type: ServiceType) => {
    setServiceType(type);
    setDeleteDialog(true);
  };

  const saveType = async () => {
    setSubmitted(true);

    if (!serviceType.name?.trim()) {
      return;
    }

    let success = false;
    if (serviceType.id) {
      success = await editServiceType(serviceType.id, serviceType);
    } else {
      success = await addServiceType(serviceType);
    }

    if (success) {
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: serviceType.id
          ? "Cập nhật loại dịch vụ thành công"
          : "Tạo loại dịch vụ thành công",
        life: 3000,
      });
      setTypeDialog(false);
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Có lỗi xảy ra, vui lòng thử lại",
        life: 3000,
      });
    }
  };

  const deleteTypeAction = async () => {
    if (serviceType.id) {
      const success = await removeServiceType(serviceType.id);
      if (success) {
        toast.current?.show({
          severity: "success",
          summary: "Thành công",
          detail: "Xóa loại dịch vụ thành công",
          life: 3000,
        });
      } else {
        toast.current?.show({
          severity: "error",
          summary: "Lỗi",
          detail: "Xóa thất bại",
          life: 3000,
        });
      }
      setDeleteDialog(false);
      setServiceType({});
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 space-y-8 animate-fade-in">
      <Toast ref={toast} />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
            Quản lý Loại Dịch Vụ
          </h1>
          <p className="text-gray-500 font-medium">
            Phân loại và quản lý các danh mục dịch vụ du lịch (Khách sạn, Vé máy
            bay, v.v.)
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
          <div className="absolute inset-0 bg-linear-to-br from-teal-400 to-cyan-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <Card className="relative bg-white/90 backdrop-blur-xl shadow-xl border-0 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 rounded-2xl">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-teal-500 to-cyan-600 rounded-2xl blur-md opacity-40"></div>
                <div className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-lg">
                  <i className="pi pi-tags text-white text-3xl"></i>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">
                  Tổng số loại dịch vụ
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black bg-linear-to-br from-teal-600 to-cyan-700 bg-clip-text text-transparent">
                    {serviceTypes.length}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="group relative">
          <div className="absolute inset-0 bg-linear-to-br from-purple-400 to-pink-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <Card className="relative bg-white/90 backdrop-blur-xl shadow-xl border-0 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 rounded-2xl">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-purple-500 to-pink-600 rounded-2xl blur-md opacity-40"></div>
                <div className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
                  <i className="pi pi-cog text-white text-3xl"></i>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">
                  Trạng thái hệ thống
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-bold text-gray-700">
                    Hoạt động ổn định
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
          value={serviceTypes}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25]}
          currentPageReportTemplate="Hiển thị {first} đến {last} trong tổng số {totalRecords} mục"
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
          globalFilter={globalFilter}
          header={
            <div className="flex justify-between items-center bg-gray-50/50 p-4 rounded-xl">
              <h3 className="text-xl font-bold text-gray-700 flex items-center gap-2">
                <i className="pi pi-list text-teal-500"></i>
                Danh sách
              </h3>
              <span className="p-input-icon-left">
                <i className="pi pi-search text-gray-400" />
                <InputText
                  type="search"
                  onInput={(e) => setGlobalFilter(e.currentTarget.value)}
                  placeholder="Tìm kiếm..."
                  className="pl-10 pr-4 py-2 border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-teal-500 rounded-xl transition-all w-64 md:w-80 shadow-sm"
                />
              </span>
            </div>
          }
          emptyMessage={
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <i className="pi pi-inbox text-5xl text-gray-300 mb-4"></i>
              <p className="text-gray-500 text-lg">Không tìm thấy dữ liệu</p>
            </div>
          }
          className="p-datatable-lg custom-datatable"
          rowClassName={() => "hover:bg-gray-50 transition-colors duration-200"}
        >
          <Column
            field="name"
            header="Tên loại dịch vụ"
            sortable
            style={{ width: "30%" }}
            body={(rowData) => (
              <span className="font-bold text-gray-700 text-lg">
                {rowData.name}
              </span>
            )}
          ></Column>
          <Column
            field="description"
            header="Mô tả"
            style={{ width: "50%" }}
            body={(rowData) => (
              <span className="text-gray-500">
                {rowData.description || "-"}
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
                  onClick={() => editTypeAction(rowData)}
                />
                <Button
                  icon="pi pi-trash"
                  rounded
                  text
                  severity="danger"
                  className="text-red-600 hover:bg-red-50 w-10 h-10 transition-colors"
                  tooltip="Xóa"
                  onClick={() => confirmDeleteType(rowData)}
                />
              </div>
            )}
            header="Thao tác"
            style={{ width: "20%" }}
            alignHeader="center"
          ></Column>
        </DataTable>
      </div>

      {/* Create/Edit Dialog */}
      <Dialog
        visible={typeDialog}
        style={{ width: "500px" }}
        header={
          <div className="flex items-center gap-3 text-xl font-bold text-gray-800">
            <i
              className={`pi ${
                serviceType.id ? "pi-pencil" : "pi-plus-circle"
              } text-teal-600 text-2xl`}
            ></i>
            {serviceType.id
              ? "Chỉnh sửa Loại Dịch Vụ"
              : "Thêm mới Loại Dịch Vụ"}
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
              onClick={saveType}
              className="bg-linear-to-r from-teal-600 to-cyan-600 border-none shadow-lg shadow-teal-200 hover:shadow-teal-300 font-semibold px-6"
              loading={loading}
            />
          </div>
        }
        onHide={hideDialog}
        contentClassName="rounded-b-2xl"
      >
        <div className="space-y-6 pt-4">
          <div>
            <label className="text-gray-700 font-bold mb-2 block">
              Tên loại dịch vụ <span className="text-red-500">*</span>
            </label>
            <InputText
              value={serviceType.name || ""}
              onChange={(e) =>
                setServiceType({ ...serviceType, name: e.target.value })
              }
              required
              autoFocus
              className={`w-full ${
                submitted && !serviceType.name ? "p-invalid" : ""
              }`}
              placeholder="Ví dụ: Khách sạn, Vé máy bay..."
            />
            {submitted && !serviceType.name && (
              <small className="p-error">Tên là bắt buộc.</small>
            )}
          </div>

          <div>
            <label className="text-gray-700 font-bold mb-2 block">Mô tả</label>
            <InputTextarea
              value={serviceType.description || ""}
              onChange={(e) =>
                setServiceType({ ...serviceType, description: e.target.value })
              }
              rows={4}
              autoResize
              className="w-full"
              placeholder="Nhập mô tả chi tiết cho loại dịch vụ này"
            />
          </div>
        </div>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        visible={deleteDialog}
        style={{ width: "450px" }}
        header="Xác nhận xóa"
        modal
        footer={
          <div className="flex gap-2 justify-end">
            <Button
              label="Hủy bỏ"
              icon="pi pi-times"
              onClick={() => hideDeleteDialog()}
              className="p-button-text"
            />
            <Button
              label="Xóa"
              icon="pi pi-trash"
              severity="danger"
              onClick={deleteTypeAction}
              autoFocus
              loading={loading}
            />
          </div>
        }
        onHide={hideDeleteDialog}
      >
        <div className="flex items-center gap-4">
          <i className="pi pi-exclamation-triangle mr-3 text-4xl text-yellow-500" />
          <span className="text-lg">
            Bạn có chắc chắn muốn xóa <b>{serviceType.name}</b> không?
          </span>
        </div>
      </Dialog>
    </div>
  );
}
