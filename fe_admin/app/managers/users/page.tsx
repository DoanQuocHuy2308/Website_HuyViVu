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
import { Dialog } from "primereact/dialog";
import { Dropdown } from "primereact/dropdown";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { classNames } from "primereact/utils";
import { Image } from "primereact/image";
import { Users } from "@/models/Users";
import { API_URL } from "@/models/url";
import { useEmployees } from "@/hooks/useEmployees";

import { useDocumentTitle } from "../../../hooks/useDocumentTitle";
export default function UsersPage() {
  const {
    employees,
    loading,
    toast,
    createEmployee,
    updateEmployee,
    deleteEmployee,
    toggleStatus,
  } = useEmployees();
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [userDialog, setUserDialog] = useState(false);
  const [user, setUser] = useState<Partial<Users>>({});
  const [submitted, setSubmitted] = useState(false);
  useDocumentTitle("Quản lý nhân viên");

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  const openNew = () => {
    setUser({
      role: "Staff",
      sex: "Nam",
      country: "Vietnam",
      status: "Active",
    });
    setSelectedFile(null);
    setObjectUrl(null);
    setSubmitted(false);
    setUserDialog(true);
  };

  const confirmDeleteEmployee = (employee: Users) => {
    confirmDialog({
      message: "Bạn có chắc chắn muốn xóa nhân viên này?",
      header: "Xác nhận xóa",
      icon: "pi pi-info-circle",
      defaultFocus: "reject",
      acceptClassName: "p-button-danger",
      accept: () => deleteEmployee(employee.id),
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
    });
  };

  const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setObjectUrl(URL.createObjectURL(file));
    }
  };

  const hideDialog = () => {
    setSubmitted(false);
    setUserDialog(false);
  };

  const saveUser = async () => {
    setSubmitted(true);

    if (user.name && user.email) {
      let success = false;

      let payload: any = { ...user };

      if (selectedFile) {
        const formData = new FormData();
        Object.keys(user).forEach((key) => {
          const value = user[key as keyof Users];
          if (value !== null && value !== undefined) {
            formData.append(key, String(value));
          }
        });
        formData.append("avatar", selectedFile);
        payload = formData;
      }

      if (user.id) {
        success = await updateEmployee(user.id, payload);
      } else {
        if (!selectedFile && !user.password) payload.password = "123456";
        if (selectedFile && !user.password)
          (payload as FormData).append("password", "123456");

        success = await createEmployee(payload);
      }

      if (success) {
        setUserDialog(false);
        setUser({});
        setSelectedFile(null);
        setObjectUrl(null);
      }
    }
  };

  const editUser = (user: Users) => {
    setUser({ ...user });
    setSelectedFile(null);
    setObjectUrl(null);
    setUserDialog(true);
  };

  const onInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    name: string
  ) => {
    const val = (e.target && e.target.value) || "";
    setUser((prev) => ({ ...prev, [name]: val }));
  };

  const header = (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight flex items-center gap-2">
          Quản Lý Nhân Viên
          <span className="text-sm font-normal text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
            {employees.length}
          </span>
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Quản lý đội ngũ nhân viên và phân quyền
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
          label="Thêm mới"
          icon="pi pi-plus"
          className="whitespace-nowrap bg-linear-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 border-none rounded-full px-6 py-2.5 shadow-lg shadow-teal-500/30 transition-all transform hover:scale-105"
          onClick={openNew}
        />
      </div>
    </div>
  );

  // ... (Body Templates logic similar to before but with refined classes) ...
  const userBodyTemplate = (rowData: Users) => (
    <div className="flex items-center gap-3">
      <Avatar
        image={rowData.avatar ? API_URL + rowData.avatar : undefined}
        label={
          !rowData.avatar ? rowData.name.charAt(0).toUpperCase() : undefined
        }
        shape="circle"
        className="bg-purple-50 text-purple-600 w-10 h-10 border border-purple-100 shadow-sm font-bold"
      />
      <div className="flex flex-col">
        <span className="font-bold text-gray-700 text-sm">{rowData.name}</span>
        <span className="text-xs text-gray-400">{rowData.email}</span>
      </div>
    </div>
  );

  const roleBodyTemplate = (rowData: Users) => {
    const roleMap: Record<string, { label: string; color: string }> = {
      Admin: { label: "Quản trị viên", color: "bg-red-50 text-red-700" },
      Staff: { label: "Nhân viên", color: "bg-blue-50 text-blue-700" },
      Guide: { label: "Hướng dẫn viên", color: "bg-orange-50 text-orange-700" },
    };
    const roleInfo = roleMap[rowData.role] || {
      label: rowData.role,
      color: "bg-gray-100 text-gray-700",
    };

    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-bold ${roleInfo.color}`}
      >
        {roleInfo.label}
      </span>
    );
  };

  const statusBodyTemplate = (rowData: Users) => {
    const isBlocked = rowData.status?.toLowerCase() === "blocked";
    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-bold ${
          isBlocked ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"
        }`}
      >
        {isBlocked ? "Đã khóa" : "Hoạt động"}
      </span>
    );
  };

  const actionBodyTemplate = (rowData: Users) => {
    const isBlocked = rowData.status?.toLowerCase() === "blocked";
    return (
      <div className="flex gap-2 justify-end">
        <Button
          icon="pi pi-pencil"
          rounded
          text
          severity="info"
          className="w-8 h-8 hover:bg-blue-50 text-blue-600"
          onClick={() => editUser(rowData)}
          tooltip="Chỉnh sửa"
        />
        <Button
          icon={isBlocked ? "pi pi-lock" : "pi pi-lock-open"}
          rounded
          text
          severity={isBlocked ? "danger" : "success"}
          className="w-8 h-8"
          onClick={() => toggleStatus(rowData.id, rowData.status)}
          tooltip={isBlocked ? "Mở khóa" : "Khóa tài khoản"}
        />
        <Button
          icon="pi pi-trash"
          rounded
          text
          severity="danger"
          className="w-8 h-8 hover:bg-red-50 text-red-600"
          onClick={() => confirmDeleteEmployee(rowData)}
          tooltip="Xóa nhân viên"
        />
      </div>
    );
  };

  const userDialogFooter = (
    <div className="flex justify-end gap-2 pt-4 border-t border-gray-100">
      <Button
        label="Hủy"
        icon="pi pi-times"
        outlined
        onClick={hideDialog}
        className="px-6 rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50"
      />
      <Button
        label="Lưu thay đổi"
        icon="pi pi-check"
        onClick={saveUser}
        className="px-6 rounded-xl bg-teal-600 border-none hover:bg-teal-700 shadow-md shadow-teal-500/20"
      />
    </div>
  );

  const roles = [
    { label: "Quản trị viên (Admin)", value: "Admin" },
    { label: "Nhân viên (Staff)", value: "Staff" },
    { label: "Hướng dẫn viên (Guide)", value: "Guide" },
  ];

  return (
    <div className="animate-fade-in relative min-h-screen bg-gray-50/50">
      <Toast ref={toast} />
      <ConfirmDialog />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-4 hover:transform hover:-translate-y-1 transition-transform duration-300">
          <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600">
            <i className="pi pi-id-card text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Tổng nhân viên</p>
            <h3 className="text-2xl font-bold text-gray-800">
              {employees.length}
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-4 hover:transform hover:-translate-y-1 transition-transform duration-300">
          <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600">
            <i className="pi pi-shield text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Quản trị viên</p>
            <h3 className="text-2xl font-bold text-gray-800">
              {employees.filter((e) => e.role === "Admin").length}
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-4 hover:transform hover:-translate-y-1 transition-transform duration-300">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
            <i className="pi pi-user text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Nhân viên/Guide</p>
            <h3 className="text-2xl font-bold text-gray-800">
              {employees.filter((e) => e.role !== "Admin").length}
            </h3>
          </div>
        </div>
      </div>

      <div className="card bg-white rounded-3xl border border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.05)] p-6 overflow-hidden">
        <DataTable
          value={employees}
          paginator
          rows={10}
          header={header}
          loading={loading}
          globalFilter={globalFilter}
          emptyMessage={
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <i className="pi pi-id-card text-5xl mb-4 opacity-20"></i>
              <span className="text-gray-500">
                Không tìm thấy nhân viên nào.
              </span>
            </div>
          }
          className="p-datatable-custom"
          rowClassName={() => `hover:bg-gray-50 transition-colors group`}
        >
          <Column
            body={userBodyTemplate}
            header="Họ tên & Email"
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
            body={roleBodyTemplate}
            header="Vai trò"
            sortable
            field="role"
            style={{ minWidth: "150px" }}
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
            style={{ minWidth: "140px" }}
          />
        </DataTable>
      </div>

      <Dialog
        visible={userDialog}
        style={{ width: "38rem" }}
        breakpoints={{ "960px": "75vw", "641px": "90vw" }}
        header={
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                user.id
                  ? "bg-blue-50 text-blue-600"
                  : "bg-teal-50 text-teal-600"
              }`}
            >
              <i
                className={`pi ${user.id ? "pi-pencil" : "pi-plus"} text-lg`}
              ></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                {user.id ? "Cập Nhật Nhân Viên" : "Thêm Mới Nhân Viên"}
              </h3>
              <p className="text-xs text-gray-500 font-normal">
                Thông tin tài khoản và quyền hạn
              </p>
            </div>
          </div>
        }
        modal
        className="p-fluid glass-dialog"
        contentClassName="!py-6"
        footer={userDialogFooter}
        onHide={hideDialog}
      >
        <div className="flex flex-col gap-4">
          {/* Avatar Upload */}
          <div className="field">
            <label className="font-semibold mb-2 block text-gray-700 text-sm">
              Ảnh đại diện
            </label>
            {!user.avatar && !selectedFile && (
              <div className="w-full">
                <label
                  htmlFor="dropzone-file"
                  className="group flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer bg-gray-50 hover:bg-teal-50 hover:border-teal-400 transition-all duration-300 ease-in-out"
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
                    <div className="mb-2 p-3 rounded-full bg-white shadow-sm group-hover:scale-110 transition-transform duration-300">
                      <i className="pi pi-camera text-xl text-gray-400 group-hover:text-teal-500"></i>
                    </div>
                    <p className="text-xs text-gray-500 group-hover:text-teal-600 font-medium">
                      Tải ảnh lên
                    </p>
                  </div>
                  <input
                    id="dropzone-file"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={onFileSelect}
                  />
                </label>
              </div>
            )}
            {(user.avatar || selectedFile) && (
              <div className="flex items-center gap-4 p-3 border border-gray-100 rounded-2xl bg-gray-50/50">
                <div className="relative group">
                  <Image
                    src={
                      selectedFile && objectUrl
                        ? objectUrl
                        : user.avatar
                        ? API_URL + user.avatar
                        : undefined
                    }
                    width="100"
                    height="100"
                    className="rounded-xl shadow-sm object-cover"
                    preview
                    imageClassName="rounded-xl object-cover w-20 h-20"
                  />
                  <Button
                    icon="pi pi-times"
                    rounded
                    severity="danger"
                    className="absolute -top-2 -right-2 w-6 h-6 p-0 shadow-md ring-2 ring-white transform scale-0 group-hover:scale-100 transition-transform"
                    onClick={() => {
                      setSelectedFile(null);
                      setObjectUrl(null);
                      setUser((prev) => ({ ...prev, avatar: null }));
                    }}
                  />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-800 truncate mb-1">
                    {selectedFile ? selectedFile.name : "Ảnh hiện tại"}
                  </p>
                  <label
                    htmlFor="change-file"
                    className="text-xs text-teal-600 font-semibold cursor-pointer hover:underline"
                  >
                    Thay đổi
                  </label>
                  <input
                    id="change-file"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={onFileSelect}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="field">
              <label
                htmlFor="name"
                className="font-semibold mb-2 block text-gray-700 text-sm"
              >
                Họ và Tên <span className="text-red-500">*</span>
              </label>
              <InputText
                id="name"
                value={user.name || ""}
                onChange={(e) => onInputChange(e, "name")}
                className={classNames("w-full rounded-xl", {
                  "p-invalid": submitted && !user.name,
                })}
                placeholder="Nhập họ tên"
              />
            </div>
            <div className="field">
              <label
                htmlFor="email"
                className="font-semibold mb-2 block text-gray-700 text-sm"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <InputText
                id="email"
                value={user.email || ""}
                onChange={(e) => onInputChange(e, "email")}
                className={classNames("w-full rounded-xl", {
                  "p-invalid": submitted && !user.email,
                })}
                placeholder="name@example.com"
              />
            </div>
          </div>

          {!user.id && (
            <div className="field">
              <label
                htmlFor="password"
                className="font-semibold mb-2 block text-gray-700 text-sm"
              >
                Mật khẩu
              </label>
              <InputText
                id="password"
                type="password"
                value={user.password || ""}
                onChange={(e) => onInputChange(e, "password")}
                className="w-full rounded-xl"
                placeholder="Mặc định: 123456"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="field">
              <label
                htmlFor="phone"
                className="font-semibold mb-2 block text-gray-700 text-sm"
              >
                Số điện thoại
              </label>
              <InputText
                id="phone"
                value={user.phone || ""}
                onChange={(e) => onInputChange(e, "phone")}
                className="w-full rounded-xl"
                placeholder="09xxxxxxxx"
              />
            </div>
            <div className="field">
              <label
                htmlFor="role"
                className="font-semibold mb-2 block text-gray-700 text-sm"
              >
                Vai trò
              </label>
              <Dropdown
                id="role"
                value={user.role}
                onChange={(e) =>
                  setUser((prev) => ({ ...prev, role: e.value }))
                }
                options={roles}
                optionLabel="label"
                optionValue="value"
                className="w-full rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="field">
              <label
                htmlFor="sex"
                className="font-semibold mb-2 block text-gray-700 text-sm"
              >
                Giới tính
              </label>
              <Dropdown
                id="sex"
                value={user.sex}
                onChange={(e) => setUser((prev) => ({ ...prev, sex: e.value }))}
                options={["Nam", "Nữ", "Khác"]}
                className="w-full rounded-xl"
              />
            </div>
            <div className="field">
              <label
                htmlFor="country"
                className="font-semibold mb-2 block text-gray-700 text-sm"
              >
                Quốc tịch
              </label>
              <InputText
                id="country"
                value={user.country || ""}
                onChange={(e) => onInputChange(e, "country")}
                className="w-full rounded-xl"
              />
            </div>
          </div>
          <div className="field">
            <label
              htmlFor="address"
              className="font-semibold mb-2 block text-gray-700 text-sm"
            >
              Địa chỉ
            </label>
            <InputText
              id="address"
              value={user.address || ""}
              onChange={(e) => onInputChange(e, "address")}
              className="w-full rounded-xl"
              placeholder="Nhập địa chỉ..."
            />
          </div>
        </div>
      </Dialog>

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
        .p-dialog .p-dialog-header {
          border-bottom: 1px solid #f3f4f6;
          padding: 1.5rem;
          background: #fff;
          border-top-left-radius: 1.5rem;
          border-top-right-radius: 1.5rem;
        }
        .p-dialog .p-dialog-content {
          padding: 2rem 2rem;
          background: #fff;
        }
        .p-dialog .p-dialog-footer {
          border-top: 1px solid #f3f4f6;
          padding: 1.25rem 1.5rem;
          border-bottom-left-radius: 1.5rem;
          border-bottom-right-radius: 1.5rem;
          background: #fafafa;
        }
      `}</style>
    </div>
  );
}
