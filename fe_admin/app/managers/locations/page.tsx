"use client";
import React, { useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { Dialog } from "primereact/dialog";
import { Dropdown } from "primereact/dropdown";
import { Image } from "primereact/image";
import { classNames } from "primereact/utils";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Destinations } from "@/models/Destinations";
import { API_URL } from "@/models/url";
import { useDestinations } from "@/hooks/useDestinations";
import { useRegions } from "@/hooks/useRegions";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

export default function LocationsPage() {
  const {
    destinations,
    loading,
    toast,
    createDestination,
    updateDestination,
    deleteDestination,
  } = useDestinations();
  const { regions } = useRegions();

  useDocumentTitle("Quản lý địa điểm");

  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [locationDialog, setLocationDialog] = useState(false);
  const [location, setLocation] = useState<Partial<Destinations>>({});
  const [submitted, setSubmitted] = useState(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  const openNew = () => {
    setLocation({});
    setSelectedFile(null);
    setObjectUrl(null);
    setSubmitted(false);
    setLocationDialog(true);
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
    setLocationDialog(false);
  };

  const saveLocation = async () => {
    setSubmitted(true);

    if (location.name && location.region_id) {
      let success = false;
      const formData = new FormData();

      if (location.name) formData.append("name", location.name);
      if (location.region_id) formData.append("region_id", location.region_id);
      if (location.description)
        formData.append("description", location.description);
      if (selectedFile) {
        formData.append("image", selectedFile);
      }

      if (location.id) {
        success = await updateDestination(location.id, formData);
      } else {
        if (!selectedFile) {
          toast.current?.show({
            severity: "error",
            summary: "Lỗi",
            detail: "Vui lòng chọn hình ảnh",
          });
          return;
        }
        success = await createDestination(formData);
      }

      if (success) {
        setLocationDialog(false);
        setLocation({});
        setSelectedFile(null);
        setObjectUrl(null);
      }
    }
  };

  const editLocation = (item: Destinations) => {
    setLocation({ ...item });
    setSelectedFile(null);
    setObjectUrl(null);
    setLocationDialog(true);
  };

  const confirmDeleteLocation = (location: Destinations) => {
    confirmDialog({
      message: "Bạn có chắc chắn muốn xóa địa điểm này?",
      header: "Xác nhận xóa",
      icon: "pi pi-info-circle",
      defaultFocus: "reject",
      acceptClassName: "p-button-danger",
      accept: () => deleteDestination(location.id),
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
    });
  };

  const onInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    name: string
  ) => {
    const val = (e.target && e.target.value) || "";
    setLocation((prev) => ({ ...prev, [name]: val }));
  };

  const header = (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight flex items-center gap-2">
          Quản Lý Địa Điểm
          <span className="text-sm font-normal text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
            {destinations.length}
          </span>
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Quản lý các địa điểm du lịch và vùng miền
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

  const imageBodyTemplate = (rowData: Destinations) => {
    return (
      <div className="relative group w-24 h-16 rounded-xl overflow-hidden shadow-sm border border-gray-100 bg-gray-50">
        <Image
          src={rowData.image ? API_URL + rowData.image : "/placeholder.png"}
          alt={rowData.name}
          width="96"
          height="64"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          preview
          imageClassName="w-full h-full object-cover"
        />
      </div>
    );
  };

  const regionBodyTemplate = (rowData: Destinations) => {
    return (
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
        <i className="pi pi-map mr-2 text-[10px]"></i>
        {rowData.region?.name || "Chưa phân vùng"}
      </span>
    );
  };

  const descriptionBodyTemplate = (rowData: Destinations) => {
    return (
      <div
        className="max-w-xs text-sm text-gray-600 line-clamp-2"
        title={rowData.description}
      >
        {rowData.description || (
          <span className="italic text-gray-400">Không có mô tả</span>
        )}
      </div>
    );
  };

  const actionBodyTemplate = (rowData: Destinations) => {
    return (
      <div className="flex gap-2 justify-end">
        <Button
          icon="pi pi-pencil"
          rounded
          text
          severity="info"
          className="w-8 h-8 hover:bg-blue-50 text-blue-600"
          onClick={() => editLocation(rowData)}
          tooltip="Chỉnh sửa"
        />
        <Button
          icon="pi pi-trash"
          rounded
          text
          severity="danger"
          className="w-8 h-8 hover:bg-red-50 text-red-600"
          onClick={() => confirmDeleteLocation(rowData)}
          tooltip="Xóa địa điểm"
        />
      </div>
    );
  };

  const dialogFooter = (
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
        onClick={saveLocation}
        className="px-6 rounded-xl bg-teal-600 border-none hover:bg-teal-700 shadow-md shadow-teal-500/20"
      />
    </div>
  );

  return (
    <div className="animate-fade-in relative min-h-screen bg-gray-50/50">
      <Toast ref={toast} />
      <ConfirmDialog />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-4 hover:transform hover:-translate-y-1 transition-transform duration-300">
          <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600">
            <i className="pi pi-map-marker text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Tổng địa điểm</p>
            <h3 className="text-2xl font-bold text-gray-800">
              {destinations.length}
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-4 hover:transform hover:-translate-y-1 transition-transform duration-300">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
            <i className="pi pi-map text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Vùng miền</p>
            <h3 className="text-2xl font-bold text-gray-800">
              {regions.length}
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-4 hover:transform hover:-translate-y-1 transition-transform duration-300">
          <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600">
            <i className="pi pi-image text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Có hình ảnh</p>
            <h3 className="text-2xl font-bold text-gray-800">
              {destinations.filter((d) => d.image).length}
            </h3>
          </div>
        </div>
      </div>

      <div className="card bg-white rounded-3xl border border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.05)] p-6 overflow-hidden">
        <DataTable
          value={destinations}
          paginator
          rows={10}
          header={header}
          loading={loading}
          globalFilter={globalFilter}
          emptyMessage={
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <i className="pi pi-map-marker text-5xl mb-4 opacity-20"></i>
              <p>Không tìm thấy địa điểm nào.</p>
            </div>
          }
          className="p-datatable-custom"
          rowClassName={() => `hover:bg-gray-50 transition-colors group`}
        >
          <Column
            body={imageBodyTemplate}
            header="Hình ảnh"
            style={{ minWidth: "120px" }}
          />
          <Column
            field="name"
            header="Tên địa điểm"
            sortable
            style={{ minWidth: "200px" }}
            className="font-bold text-gray-700"
          />
          <Column
            body={regionBodyTemplate}
            header="Vùng miền"
            sortable
            field="region.name"
            style={{ minWidth: "160px" }}
          />
          <Column
            header="Mô tả"
            style={{ minWidth: "300px" }}
            body={descriptionBodyTemplate}
          />
          <Column
            body={actionBodyTemplate}
            exportable={false}
            style={{ minWidth: "100px" }}
          />
        </DataTable>
      </div>

      <Dialog
        visible={locationDialog}
        style={{ width: "36rem" }}
        breakpoints={{ "960px": "75vw", "641px": "90vw" }}
        header={
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                location.id
                  ? "bg-blue-50 text-blue-600"
                  : "bg-teal-50 text-teal-600"
              }`}
            >
              <i
                className={`pi ${
                  location.id ? "pi-pencil" : "pi-plus"
                } text-lg`}
              ></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                {location.id ? "Cập Nhật Địa Điểm" : "Thêm Mới Địa Điểm"}
              </h3>
              <p className="text-xs text-gray-500 font-normal">
                Nhập thông tin chi tiết cho địa điểm du lịch
              </p>
            </div>
          </div>
        }
        modal
        className="p-fluid glass-dialog"
        contentClassName="!py-6"
        footer={dialogFooter}
        onHide={hideDialog}
        draggable={false}
      >
        <div className="flex flex-col gap-5">
          <div className="field">
            <label
              htmlFor="image"
              className="font-semibold mb-2 block text-gray-700 text-sm"
            >
              Hình ảnh bìa
            </label>
            {!location.image && !selectedFile && (
              <div className="w-full">
                <label
                  htmlFor="dropzone-file"
                  className="group flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer bg-gray-50 hover:bg-teal-50 hover:border-teal-400 transition-all duration-300 ease-in-out relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-linear-to-br from-transparent to-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center z-10 transition-transform group-hover:scale-105">
                    <div className="mb-3 p-4 rounded-full bg-white shadow-sm group-hover:shadow-md transition-shadow duration-300">
                      <i className="pi pi-image text-3xl text-gray-400 group-hover:text-teal-500"></i>
                    </div>
                    <p className="mb-1 text-sm text-gray-500 group-hover:text-teal-700 font-medium transition-colors">
                      Tải ảnh lên
                    </p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wide">
                      PNG, JPG (MAX 5MB)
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
            {(location.image || selectedFile) && (
              <div className="flex items-start gap-4 p-4 border border-gray-100 rounded-2xl bg-white shadow-sm group hover:shadow-md transition-all duration-300">
                <div className="relative">
                  <Image
                    src={
                      selectedFile && objectUrl
                        ? objectUrl
                        : location.image
                        ? API_URL + location.image
                        : undefined
                    }
                    alt={location.name || "Image Preview"}
                    width="100"
                    height="100"
                    className="rounded-xl shadow-sm object-cover"
                    preview
                    imageClassName="rounded-xl object-cover w-28 h-20"
                  />
                  <div className="absolute -top-2 -right-2 transform scale-0 group-hover:scale-100 transition-transform duration-200 z-20">
                    <Button
                      icon="pi pi-times"
                      rounded
                      severity="danger"
                      className="w-6 h-6 p-0 shadow-lg ring-2 ring-white"
                      onClick={() => {
                        setSelectedFile(null);
                        setObjectUrl(null);
                        setLocation((prev) => ({ ...prev, image: "" }));
                      }}
                    />
                  </div>
                </div>
                <div className="flex-1 min-w-0 py-1">
                  <h4 className="text-sm font-bold text-gray-800 mb-1 truncate">
                    {selectedFile ? selectedFile.name : "Ảnh hiện tại"}
                  </h4>
                  <p className="text-xs text-gray-500 mb-3">
                    {selectedFile
                      ? `${(selectedFile.size / 1024).toFixed(1)} KB`
                      : "Đã tải lên"}
                  </p>
                  <div className="flex gap-2">
                    <label
                      htmlFor="change-file"
                      className="inline-flex items-center px-3 py-1.5 bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg cursor-pointer hover:bg-gray-100 hover:text-teal-600 transition-colors"
                    >
                      <i className="pi pi-refresh mr-1.5 text-[0.6rem]"></i>{" "}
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
              </div>
            )}
          </div>

          <div className="field">
            <label
              htmlFor="name"
              className="font-semibold mb-2 block text-gray-700 text-sm"
            >
              Tên địa điểm <span className="text-red-500">*</span>
            </label>
            <span className="p-input-icon-left w-full">
              <i className="pi pi-map-marker text-gray-400 z-10" />
              <InputText
                id="name"
                value={location.name || ""}
                onChange={(e) => onInputChange(e, "name")}
                required
                placeholder="Nhập tên địa điểm..."
                className={classNames(
                  "w-full pl-10 rounded-xl border-gray-300 hover:border-teal-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all",
                  { "p-invalid bg-red-50": submitted && !location.name }
                )}
              />
            </span>
            {submitted && !location.name && (
              <small className="p-error block mt-1">Tên là bắt buộc.</small>
            )}
          </div>

          <div className="field">
            <label
              htmlFor="region"
              className="font-semibold mb-2 block text-gray-700 text-sm"
            >
              Vùng miền <span className="text-red-500">*</span>
            </label>
            <Dropdown
              id="region"
              value={location.region_id}
              onChange={(e) =>
                setLocation((prev) => ({ ...prev, region_id: e.value }))
              }
              options={regions}
              optionLabel="name"
              optionValue="id"
              placeholder="Chọn vùng miền"
              className={classNames(
                "w-full rounded-xl border-gray-300 hover:border-teal-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all",
                { "p-invalid": submitted && !location.region_id }
              )}
            />
            {submitted && !location.region_id && (
              <small className="p-error block mt-1">
                Vui lòng chọn vùng miền.
              </small>
            )}
          </div>

          <div className="field">
            <label
              htmlFor="description"
              className="font-semibold mb-2 block text-gray-700 text-sm"
            >
              Mô tả
            </label>
            <InputTextarea
              id="description"
              value={location.description || ""}
              onChange={(e) => onInputChange(e, "description")}
              rows={4}
              autoResize
              placeholder="Mô tả ngắn về địa điểm này..."
              className="w-full rounded-xl border-gray-300 hover:border-teal-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all"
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

        /* Custom Scrollbar for Dropdown panel if needed */
        .p-dropdown-panel .p-dropdown-items .p-dropdown-item {
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          margin: 0.25rem 0.5rem;
        }
        .p-dropdown-panel .p-dropdown-items .p-dropdown-item.p-highlight {
          background: #f0fdfa;
          color: #0d9488;
        }
      `}</style>
    </div>
  );
}
