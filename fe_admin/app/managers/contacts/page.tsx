"use client";
import React, { useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { Dialog } from "primereact/dialog";
import { Tag } from "primereact/tag";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import { confirmDialog, ConfirmDialog } from "primereact/confirmdialog";
import { useContacts } from "@/hooks/useContacts";
import { Contact } from "@/service/contactService";
import { Card } from "primereact/card";
import { Toolbar } from "primereact/toolbar";

export default function ContactsManager() {
  const { contacts, loading, toast, updateStatus, deleteContact } =
    useContacts();
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [detailsVisible, setDetailsVisible] = useState(false);
  const [globalFilter, setGlobalFilter] = useState("");

  const statusOptions = [
    { label: "Chờ xử lý", value: "Pending" },
    { label: "Đang xử lý", value: "Processed" },
    { label: "Đã giải quyết", value: "Resolved" },
    { label: "Đã hủy", value: "Ignored" },
  ];

  const getSeverity = (status: string) => {
    switch (status) {
      case "Pending":
        return "warning";
      case "Processed":
        return "info";
      case "Resolved":
        return "success";
      case "Ignored":
        return "danger";
      default:
        return null;
    }
  };

  const getStatusLabel = (status: string) => {
    const option = statusOptions.find((opt) => opt.value === status);
    return option ? option.label : status;
  };

  const statusBodyTemplate = (rowData: Contact) => {
    return (
      <Tag
        value={getStatusLabel(rowData.status)}
        severity={getSeverity(rowData.status)}
        className="px-3"
      />
    );
  };

  const actionBodyTemplate = (rowData: Contact) => {
    return (
      <div className="flex gap-2 justify-center">
        <Button
          icon="pi pi-eye"
          rounded
          text
          severity="help"
          onClick={() => {
            setSelectedContact(rowData);
            setDetailsVisible(true);
          }}
          tooltip="Xem chi tiết"
          tooltipOptions={{ position: "bottom" }}
        />
        <Button
          icon="pi pi-trash"
          rounded
          text
          severity="danger"
          onClick={() => confirmDelete(rowData)}
          tooltip="Xóa"
          tooltipOptions={{ position: "bottom" }}
        />
      </div>
    );
  };

  const confirmDelete = (contact: Contact) => {
    confirmDialog({
      message: (
        <div className="flex flex-col items-center">
          <i className="pi pi-exclamation-triangle text-4xl text-yellow-500 mb-3" />
          <span className="text-gray-700">
            Bạn có chắc chắn muốn xóa liên hệ từ <b>{contact.name}</b>?
          </span>
        </div>
      ),
      header: "Xác nhận xóa",
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
      acceptClassName: "p-button-danger",
      accept: () => deleteContact(contact.id),
      style: { width: "400px" },
      className: "shadow-lg rounded-xl overflow-hidden",
    });
  };

  const onStatusChange = (status: string) => {
    if (selectedContact) {
      updateStatus(selectedContact.id, status);
      setSelectedContact({ ...selectedContact, status });
    }
  };

  const leftToolbarTemplate = () => {
    return (
      <h4 className="text-xl font-bold text-gray-800 m-0 flex items-center gap-2">
        <i className="pi pi-fw pi-inbox text-teal-600"></i> Quản lý Liên Hệ
        Khách Hàng
      </h4>
    );
  };

  const rightToolbarTemplate = () => {
    return (
      <span className="p-input-icon-left w-full sm:w-auto">
        <i className="pi pi-search text-gray-400" />
        <InputText
          type="search"
          onInput={(e) => setGlobalFilter((e.target as HTMLInputElement).value)}
          placeholder="Tìm kiếm..."
          className="w-full sm:w-64 p-inputtext-sm rounded-lg"
        />
      </span>
    );
  };

  return (
    <div className="p-4">
      <Toast ref={toast} />
      <ConfirmDialog />

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <Toolbar
          className="mb-4 bg-transparent border-none p-0 flex-wrap gap-2"
          left={leftToolbarTemplate}
          right={rightToolbarTemplate}
        ></Toolbar>

        <DataTable
          value={contacts}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25]}
          loading={loading}
          dataKey="id"
          filters={{ global: { value: globalFilter, matchMode: "contains" } }}
          emptyMessage="Không tìm thấy liên hệ nào."
          className="p-datatable-gridlines p-datatable-sm"
          stripedRows
          tableStyle={{ minWidth: "60rem" }}
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
          currentPageReportTemplate="Hiển thị {first} đến {last} trong tổng số {totalRecords} liên hệ"
        >
          <Column
            field="name"
            header="Họ Tên"
            sortable
            style={{ minWidth: "12rem" }}
            className="font-semibold text-gray-700"
          />
          <Column
            field="email"
            header="Email"
            sortable
            style={{ minWidth: "15rem" }}
          />
          <Column
            field="phone"
            header="SĐT"
            sortable
            style={{ minWidth: "10rem" }}
          />
          <Column
            field="message"
            header="Nội Dung"
            sortable
            style={{ minWidth: "10rem" }}
          />
          <Column
            field="createdAt"
            header="Ngày gửi"
            sortable
            body={(rowData) =>
              new Date(rowData.createdAt).toLocaleDateString("vi-VN", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })
            }
            style={{ minWidth: "12rem" }}
          />
          <Column
            field="status"
            header="Trạng thái"
            body={statusBodyTemplate}
            sortable
            style={{ minWidth: "10rem" }}
            align="center"
          />
          <Column
            body={actionBodyTemplate}
            exportable={false}
            style={{ minWidth: "8rem" }}
            align="center"
            header="Thao tác"
          />
        </DataTable>
      </div>

      <Dialog
        header={
          <div className="flex items-center gap-2 text-xl font-bold text-gray-800">
            <i className="pi pi-envelope text-teal-600"></i>
            Chi Tiết Liên Hệ
          </div>
        }
        visible={detailsVisible}
        style={{ width: "50vw" }}
        breakpoints={{ "960px": "75vw", "641px": "90vw" }}
        contentClassName="!p-0"
        onHide={() => setDetailsVisible(false)}
        footer={
          <div className="pt-2 border-t mt-4 flex justify-end">
            <Button
              label="Đóng"
              icon="pi pi-times"
              onClick={() => setDetailsVisible(false)}
              className="p-button-text p-button-secondary"
            />
          </div>
        }
        className="rounded-xl overflow-hidden shadow-2xl"
      >
        {selectedContact && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-1">
            <div className="md:col-span-1 space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 h-full">
                <h5 className="font-bold text-gray-700 mb-3 border-b pb-2">
                  Thông tin người gửi
                </h5>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-500 block text-xs uppercase tracking-wide">
                      Họ tên
                    </span>
                    <span className="font-medium text-gray-800 text-base">
                      {selectedContact.name}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-xs uppercase tracking-wide">
                      Email
                    </span>
                    <a
                      href={`mailto:${selectedContact.email}`}
                      className="font-medium text-teal-600 hover:underline"
                    >
                      {selectedContact.email}
                    </a>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-xs uppercase tracking-wide">
                      Số điện thoại
                    </span>
                    <span className="font-medium text-gray-800">
                      {selectedContact.phone || "Không xác định"}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-xs uppercase tracking-wide">
                      Thời gian
                    </span>
                    <span className="font-medium text-gray-800">
                      {selectedContact.createdAt
                        ? new Date(selectedContact.createdAt).toLocaleString(
                            "vi-VN"
                          )
                        : "N/A"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 space-y-4">
              <div className="p-4 border rounded-xl shadow-sm bg-white h-full flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h5 className="font-bold text-gray-700">Nội dung tin nhắn</h5>
                  <Tag
                    value={getStatusLabel(selectedContact.status)}
                    severity={getSeverity(selectedContact.status)}
                  />
                </div>

                <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 grow text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {selectedContact.message}
                </div>

                <div className="mt-4 pt-4 border-t">
                  <label className="text-sm font-semibold text-gray-600 mb-2 block">
                    Cập nhật trạng thái xử lý:
                  </label>
                  <Dropdown
                    value={selectedContact.status}
                    options={statusOptions}
                    onChange={(e) => onStatusChange(e.value)}
                    placeholder="Chọn trạng thái"
                    className="w-full md:w-1/2 p-inputtext-sm"
                    itemTemplate={(option) => (
                      <Tag
                        value={option.label}
                        severity={getSeverity(option.value)}
                      />
                    )}
                    valueTemplate={(option, props) => {
                      if (option) {
                        return (
                          <Tag
                            value={option.label}
                            severity={getSeverity(option.value)}
                          />
                        );
                      }
                      return props.placeholder;
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
