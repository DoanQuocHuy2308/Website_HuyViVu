"use client";
import React, { useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { Tag } from "primereact/tag";
import { Avatar } from "primereact/avatar";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Users } from "@/models/Users";
import { API_URL } from "@/models/url";
import { useCustomers } from "@/hooks/useCustomers";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

export default function Customers() {
  const { customers, loading, toast, deleteCustomer, updateCustomerStatus } =
    useCustomers();
  const [globalFilter, setGlobalFilter] = useState<string>("");

  useDocumentTitle("Quản lý khách hàng");

  const confirmDeleteCustomer = (customer: Users) => {
    confirmDialog({
      message: "Bạn có chắc chắn muốn xóa khách hàng này?",
      header: "Xác nhận xóa",
      icon: "pi pi-info-circle",
      defaultFocus: "reject",
      acceptClassName: "p-button-danger",
      accept: () => deleteCustomer(customer.id),
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
    });
  };

  const header = (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight flex items-center gap-2">
          Quản Lý Khách Hàng
          <span className="text-sm font-normal text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
            {customers.length}
          </span>
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Quản lý thông tin và tài khoản người dùng
        </p>
      </div>
      <div className="flex items-center gap-3 w-full md:w-auto">
        <IconField iconPosition="left" className="flex-1 md:w-64">
          <InputIcon className="pi pi-search text-gray-400" />
          <InputText
            type="search"
            onInput={(e) => setGlobalFilter(e.currentTarget.value)}
            placeholder="Tìm kiếm..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full border-none bg-gray-50 text-gray-700 placeholder-gray-400 shadow-inner focus:bg-white focus:ring-2 focus:ring-teal-100 transition-all font-medium"
          />
        </IconField>
        <Button
          label="Export"
          icon="pi pi-download"
          className="whitespace-nowrap bg-teal-50 text-teal-700 border-none rounded-full px-6 py-2.5 hover:bg-teal-100 transition-all"
          onClick={() => {}} 
        />
      </div>
    </div>
  );

  const userBodyTemplate = (rowData: Users) => {
    return (
      <div className="flex items-center gap-3">
        <Avatar
          image={rowData.avatar ? API_URL + rowData.avatar : undefined}
          label={
            !rowData.avatar ? rowData.name.charAt(0).toUpperCase() : undefined
          }
          shape="circle"
          className="bg-teal-100 text-teal-700 w-10 h-10 border border-teal-200 shadow-sm font-bold"
        />
        <div className="flex flex-col">
          <span className="font-bold text-gray-700 text-sm">
            {rowData.name}
          </span>
          <span className="text-xs text-gray-400">{rowData.email}</span>
        </div>
      </div>
    );
  };

  const statusBodyTemplate = (rowData: Users) => {
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-bold ${
          rowData.status === "Blocked"
            ? "bg-red-50 text-red-600"
            : "bg-green-50 text-green-600"
        }`}
      >
        {rowData.status === "Blocked" ? "Đã khóa" : "Hoạt động"}
      </span>
    );
  };

  const actionBodyTemplate = (rowData: Users) => {
    return (
      <div className="flex gap-2 justify-end">
        <Button
          icon={rowData.status === "Blocked" ? "pi pi-lock" : "pi pi-lock-open"}
          rounded
          text
          severity={rowData.status === "Blocked" ? "danger" : "success"}
          aria-label="Status"
          tooltip={rowData.status === "Blocked" ? "Mở khóa" : "Khóa tài khoản"}
          className="w-8 h-8"
          onClick={() => updateCustomerStatus(rowData.id, rowData.status)}
        />
        <Button
          icon="pi pi-trash"
          rounded
          text
          severity="danger"
          aria-label="Delete"
          tooltip="Xóa tài khoản"
          className="w-8 h-8 hover:bg-red-50 text-red-600"
          onClick={() => confirmDeleteCustomer(rowData)}
        />
      </div>
    );
  };

  return (
    <div className="animate-fade-in relative min-h-screen bg-gray-50/50">
      <Toast ref={toast} />
      <ConfirmDialog />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-4 hover:transform hover:-translate-y-1 transition-transform duration-300">
          <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600">
            <i className="pi pi-users text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Tổng khách hàng</p>
            <h3 className="text-2xl font-bold text-gray-800">
              {customers.length}
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-4 hover:transform hover:-translate-y-1 transition-transform duration-300">
          <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-green-600">
            <i className="pi pi-check-circle text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Đang hoạt động</p>
            <h3 className="text-2xl font-bold text-gray-800">
              {
                customers.filter(
                  (c) => c.status === "Active" || c.status === "active"
                ).length
              }
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-4 hover:transform hover:-translate-y-1 transition-transform duration-300">
          <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center text-red-600">
            <i className="pi pi-ban text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Đã khóa</p>
            <h3 className="text-2xl font-bold text-gray-800">
              {customers.filter((c) => c.status === "Blocked").length}
            </h3>
          </div>
        </div>
      </div>

      <div className="card bg-white rounded-3xl border border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.05)] p-6 overflow-hidden">
        <DataTable
          value={customers}
          paginator
          rows={10}
          header={header}
          loading={loading}
          globalFilter={globalFilter}
          emptyMessage={
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <i className="pi pi-users text-5xl mb-4 opacity-20"></i>
              <span className="text-gray-500">
                Không tìm thấy khách hàng nào.
              </span>
            </div>
          }
          className="p-datatable-custom"
          rowClassName={() => `hover:bg-gray-50 transition-colors group`}
        >
          <Column
            body={userBodyTemplate}
            header="Người dùng"
            sortable
            field="name"
            style={{ minWidth: "250px" }}
          />
          <Column
            field="phone"
            header="Số điện thoại"
            style={{ minWidth: "150px" }}
            className="text-gray-600 font-medium"
          />
          <Column
            field="address"
            header="Địa chỉ"
            style={{ minWidth: "250px" }}
            className="text-gray-500 text-sm"
          />
          <Column
            body={statusBodyTemplate}
            header="Trạng thái"
            sortable
            style={{ minWidth: "120px" }}
          />
          <Column
            body={actionBodyTemplate}
            exportable={false}
            style={{ minWidth: "100px" }}
          />
        </DataTable>
      </div>

      <style jsx global>{`
        .p-datatable-custom .p-datatable-header {
          background: transparent;
          border: none;
          padding-bottom: 1.5rem;
        }
        .p-datatable-custom .p-datatable-thead > tr > th {
          background: #f8fafc;
          color: #64748b;
          font-weight: 700;
          font-size: 0.825rem;
          text-transform: uppercase;
          letter-spacing: 0.025em;
          border-bottom: 2px solid #e2e8f0;
          padding: 1.25rem 1rem;
        }
        .p-datatable-custom .p-datatable-tbody > tr > td {
          padding: 1.25rem 1rem;
          border-bottom: 1px solid #f1f5f9;
          vertical-align: middle;
        }
        .p-datatable-custom .p-datatable-tbody > tr:last-child > td {
          border-bottom: none;
        }
        .p-datatable-custom .p-paginator {
          background: transparent;
          border: none;
          padding-top: 1rem;
        }
      `}</style>
    </div>
  );
}
