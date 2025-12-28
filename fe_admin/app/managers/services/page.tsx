"use client";
import React, { useEffect, useState, useRef } from "react";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Dialog } from "primereact/dialog";
import { Toast } from "primereact/toast";
import { InputTextarea } from "primereact/inputtextarea";
import { InputNumber } from "primereact/inputnumber";
import { Dropdown } from "primereact/dropdown";
import { FileUpload } from "primereact/fileupload";
import { Tag } from "primereact/tag";
import { Image } from "primereact/image";
import { Card } from "primereact/card";
import { classNames } from "primereact/utils";

import { Services } from "@/models/Services";
import { useServices } from "@/hooks/useServices";
import { useServiceTypes } from "@/hooks/useServiceTypes";
import { useSuppliers } from "@/hooks/useSuppliers";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { API_URL } from "@/models/url";

export default function ServicesManager() {
  useDocumentTitle("Quản lý Dịch Vụ");
  const {
    services,
    loading,
    loadServices,
    addService,
    editService,
    removeService,
  } = useServices();
  const { serviceTypes, loadServiceTypes } = useServiceTypes();
  const { suppliers, loadSuppliers } = useSuppliers();

  const [serviceDialog, setServiceDialog] = useState(false);
  const [deleteServiceDialog, setDeleteServiceDialog] = useState(false);
  const [service, setService] = useState<Partial<Services>>({});
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [globalFilter, setGlobalFilter] = useState("");

  // Filters
  const [selectedType, setSelectedType] = useState(null);
  const [selectedSupplier, setSelectedSupplier] = useState(null);

  const toast = useRef<Toast>(null);
  const fileUploadRef = useRef<FileUpload>(null);

  useEffect(() => {
    loadServices();
    loadServiceTypes();
    loadSuppliers();
  }, []);

  const openNew = () => {
    setService({
      status: "active",
      price: 0,
    });
    setSelectedImages([]);
    setSubmitted(false);
    setServiceDialog(true);
  };

  const hideDialog = () => {
    setSubmitted(false);
    setServiceDialog(false);
  };

  const hideDeleteServiceDialog = () => {
    setDeleteServiceDialog(false);
  };

  const saveService = async () => {
    setSubmitted(true);

    if (
      service.name?.trim() &&
      service.service_type_id &&
      service.supplier_id
    ) {
      const formData = new FormData();
      formData.append("name", service.name);
      formData.append("description", service.description || "");
      formData.append("price", String(service.price || 0));
      formData.append("unit", service.unit || "");
      formData.append("status", service.status || "active");
      formData.append("service_type_id", service.service_type_id);
      formData.append("supplier_id", service.supplier_id);

      selectedImages.forEach((file) => {
        formData.append("images", file);
      });

      try {
        if (service.id) {
          await editService(service.id, formData);
          toast.current?.show({
            severity: "success",
            summary: "Thành công",
            detail: "Cập nhật dịch vụ thành công",
            life: 3000,
          });
        } else {
          await addService(formData);
          toast.current?.show({
            severity: "success",
            summary: "Thành công",
            detail: "Tạo dịch vụ thành công",
            life: 3000,
          });
        }
        setServiceDialog(false);
        setService({});
        setSelectedImages([]);
      } catch (error) {
        toast.current?.show({
          severity: "error",
          summary: "Lỗi",
          detail: "Không thể lưu dịch vụ",
          life: 3000,
        });
      }
    }
  };

  const editServiceAction = (service: Services) => {
    setService({ ...service });
    setSelectedImages([]);
    setServiceDialog(true);
  };

  const confirmDeleteService = (service: Services) => {
    setService(service);
    setDeleteServiceDialog(true);
  };

  const deleteServiceAction = async () => {
    if (service.id) {
      try {
        await removeService(service.id);
        toast.current?.show({
          severity: "success",
          summary: "Thành công",
          detail: "Đã xóa dịch vụ",
          life: 3000,
        });
        setDeleteServiceDialog(false);
        setService({});
      } catch (error) {
        toast.current?.show({
          severity: "error",
          summary: "Lỗi",
          detail: "Không thể xóa dịch vụ",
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
    setService((prev) => ({ ...prev, [name]: val }));
  };

  const onInputNumberChange = (e: any, name: string) => {
    const val = e.value || 0;
    setService((prev) => ({ ...prev, [name]: val }));
  };

  const onDropdownChange = (e: any, name: string) => {
    setService((prev) => ({ ...prev, [name]: e.value }));
  };

  const onUpload = (event: any) => {
    setSelectedImages(event.files);
  };

  const onTemplateSelect = (e: any) => {
    setSelectedImages(e.files);
  };

  const onTemplateRemove = (file: File, callback: Function) => {
    setSelectedImages((prev) => prev.filter((f) => f !== file));
    callback();
  };

  const priceBodyTemplate = (rowData: Services) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(rowData.price);
  };

  const imageBodyTemplate = (rowData: Services) => {
    const image = rowData.service_images?.[0];
    if (image) {
      return (
        <div className="relative group w-32 h-24 rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all">
          <Image
            src={`http://localhost:3000${image.image_url}`}
            alt={rowData.name}
            width="100%"
            preview
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      );
    }
    return (
      <div className="w-24 h-16 bg-gray-50 rounded-xl flex items-center justify-center text-gray-300 border border-gray-200 border-dashed">
        <i className="pi pi-image text-2xl"></i>
      </div>
    );
  };

  const statusBodyTemplate = (rowData: Services) => {
    return (
      <Tag
        value={rowData.status === "active" ? "Hoạt động" : "Tạm dừng"}
        severity={rowData.status === "active" ? "success" : "warning"}
        rounded
        className="px-3 py-1"
      />
    );
  };

  const filteredServices = services.filter((service) => {
    if (selectedType && service.service_type_id !== selectedType) return false;
    if (selectedSupplier && service.supplier_id !== selectedSupplier)
      return false;
    return true;
  });

  const uploadHeaderTemplate = (options: any) => {
    const { chooseButton, uploadButton, cancelButton } = options;
    return (
      <div className="flex items-center justify-between bg-white px-6 py-4 border-b border-gray-100">
        <span className="font-bold text-gray-700 text-lg flex items-center gap-2">
          <i className="pi pi-images text-teal-600 bg-teal-50 p-2 rounded-lg"></i>
          Thư viện ảnh
        </span>
        <div className="flex gap-2">
          {chooseButton}
          {cancelButton}
        </div>
      </div>
    );
  };

  const uploadItemTemplate = (file: object, props: any) => {
    const f = file as any;
    return (
      <div className="flex items-center p-3 gap-4 bg-white border border-gray-100 rounded-xl mb-3 shadow-sm hover:shadow-md transition-all">
        <div className="relative w-16 h-16 shrink-0 rounded-lg overflow-hidden border border-gray-200">
          <img
            alt={f.name}
            role="presentation"
            src={f.objectURL}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-700 truncate" title={f.name}>
            {f.name}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <Tag
              value={props.formatSize}
              className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5"
              rounded
            />
            <span className="text-xs text-teal-600 font-medium">Ready</span>
          </div>
        </div>
        <Button
          type="button"
          icon="pi pi-times"
          rounded
          text
          severity="danger"
          className="shrink-0 w-8 h-8 hover:bg-red-50 text-red-500"
          onClick={() => onTemplateRemove(f, props.onRemove)}
        />
      </div>
    );
  };

  const emptyUploadTemplate = () => {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl hover:border-teal-400 hover:bg-teal-50/20 transition-all duration-300 cursor-pointer group">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg shadow-gray-100 mb-6 group-hover:scale-110 transition-transform duration-300">
          <i className="pi pi-cloud-upload text-4xl text-teal-500 group-hover:text-teal-600 transition-colors" />
        </div>
        <p className="text-gray-700 font-bold text-lg mb-2">
          Kéo thả hình ảnh vào đây
        </p>
        <p className="text-sm text-gray-400">
          Hỗ trợ JPG, PNG, GIF (Tối đa 5MB)
        </p>
        <Button
          label="Chọn ảnh từ máy"
          icon="pi pi-folder-open"
          className="mt-6 p-button-outlined p-button-secondary rounded-full hover:bg-white hover:border-teal-500 hover:text-teal-600 transition-all"
        />
      </div>
    );
  };

  const chooseOptions = {
    icon: "pi pi-images",
    iconOnly: false,
    className: "p-button-rounded p-button-outlined",
  };
  const cancelOptions = {
    icon: "pi pi-times",
    iconOnly: true,
    className: "p-button-danger p-button-rounded p-button-outlined",
  };

  const header = (
    <div className="flex flex-col md:flex-row justify-between items-center bg-gray-50/50 p-4 rounded-xl gap-4">
      <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
        <Dropdown
          value={selectedType}
          onChange={(e) => setSelectedType(e.value)}
          options={serviceTypes}
          optionLabel="name"
          optionValue="id"
          showClear
          placeholder="Lọc theo Loại"
          className="w-full md:w-48"
          pt={{
            root: { className: "rounded-xl border-gray-300" },
          }}
        />
        <Dropdown
          value={selectedSupplier}
          onChange={(e) => setSelectedSupplier(e.value)}
          options={suppliers}
          optionLabel="name"
          optionValue="id"
          showClear
          placeholder="Lọc theo Nhà cung cấp"
          className="w-full md:w-56"
          pt={{
            root: { className: "rounded-xl border-gray-300" },
          }}
        />
      </div>
      <span className="p-input-icon-left w-full md:w-auto">
        <i className="pi pi-search text-gray-400" />
        <InputText
          type="search"
          onInput={(e) => setGlobalFilter(e.currentTarget.value)}
          placeholder="Tìm kiếm..."
          className="pl-10 pr-4 py-2 border-gray-300 rounded-xl transition-all w-full md:w-64 shadow-sm hover:border-teal-500 focus:border-teal-500 focus:ring-1 focus:ring-teal-500"
        />
      </span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 space-y-8 animate-fade-in">
      <Toast ref={toast} />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Quản lý Dịch Vụ
          </h1>
          <p className="text-gray-500 font-medium">
            Quản lý toàn bộ danh mục dịch vụ, vé và tiện ích
          </p>
        </div>
        <Button
          label="Thêm mới"
          icon="pi pi-plus"
          className="p-button-rounded bg-linear-to-r from-teal-600 to-cyan-600 border-none shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all font-semibold px-6 py-3"
          onClick={openNew}
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="relative bg-white/80 backdrop-blur-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 shadow-sm border border-teal-100">
              <i className="pi pi-shopping-bag text-2xl"></i>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-semibold uppercase tracking-wide">
                Tổng Dịch Vụ
              </p>
              <span className="text-3xl font-bold text-gray-800">
                {services.length}
              </span>
            </div>
          </div>
        </Card>
        <Card className="relative bg-white/80 backdrop-blur-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm border border-blue-100">
              <i className="pi pi-check-circle text-2xl"></i>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-semibold uppercase tracking-wide">
                Đang Hoạt Động
              </p>
              <span className="text-3xl font-bold text-gray-800">
                {services.filter((s) => s.status === "active").length}
              </span>
            </div>
          </div>
        </Card>
        <Card className="relative bg-white/80 backdrop-blur-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 shadow-sm border border-purple-100">
              <i className="pi pi-tags text-2xl"></i>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-semibold uppercase tracking-wide">
                Loại Dịch Vụ
              </p>
              <span className="text-3xl font-bold text-gray-800">
                {serviceTypes.length}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <DataTable
          value={filteredServices}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25]}
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
          currentPageReportTemplate="Hiển thị {first} đến {last} của {totalRecords} dịch vụ"
          globalFilter={globalFilter}
          header={header}
          loading={loading}
          emptyMessage="Không tìm thấy dịch vụ nào"
          className="p-datatable-lg custom-datatable"
          rowClassName={() => "hover:bg-gray-50 transition-colors"}
        >
          <Column
            body={imageBodyTemplate}
            header="Ảnh"
            style={{ minWidth: "10rem" }}
            alignHeader="center"
          ></Column>
          <Column
            field="name"
            header="Tên dịch vụ"
            sortable
            style={{ minWidth: "16rem" }}
            bodyClassName="font-semibold text-gray-700"
          ></Column>
          <Column
            body={priceBodyTemplate}
            field="price"
            header="Giá"
            sortable
            style={{ minWidth: "10rem" }}
            bodyClassName="font-medium text-teal-600"
          ></Column>
          <Column
            field="unit"
            header="Đơn vị"
            style={{ minWidth: "8rem" }}
            body={(rowData) => (
              <span className="text-gray-600 bg-gray-100 px-2 py-1 rounded text-sm">
                {rowData.unit}
              </span>
            )}
          ></Column>
          <Column
            field="service_type.name"
            header="Loại dịch vụ"
            sortable
            style={{ minWidth: "12rem" }}
            bodyClassName="text-gray-600"
          ></Column>
          <Column
            field="supplier.name"
            header="Nhà cung cấp"
            sortable
            style={{ minWidth: "14rem" }}
            bodyClassName="text-gray-600"
          ></Column>
          <Column
            body={statusBodyTemplate}
            header="Trạng thái"
            sortable
            field="status"
            style={{ minWidth: "10rem" }}
            alignHeader="center"
            bodyStyle={{ textAlign: "center" }}
          ></Column>
          <Column
            body={(rowData) => (
              <div className="flex gap-2 justify-center">
                <Button
                  icon="pi pi-pencil"
                  rounded
                  text
                  className="text-blue-600 hover:bg-blue-50 w-8 h-8"
                  onClick={() => editServiceAction(rowData)}
                />
                <Button
                  icon="pi pi-trash"
                  rounded
                  text
                  severity="danger"
                  className="text-red-600 hover:bg-red-50 w-8 h-8"
                  onClick={() => confirmDeleteService(rowData)}
                />
              </div>
            )}
            header="Thao tác"
            style={{ width: "8rem" }}
            alignHeader="center"
          ></Column>
        </DataTable>
      </div>

      {/* Dialog */}
      <Dialog
        visible={serviceDialog}
        style={{ width: "900px" }}
        breakpoints={{ "960px": "75vw", "641px": "90vw" }}
        header={
          <div className="flex items-center gap-3 text-xl font-bold text-gray-800 p-2">
            <span className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center">
              <i
                className={`pi ${
                  service.id ? "pi-pencil" : "pi-plus"
                } text-teal-600 text-xl`}
              ></i>
            </span>
            {service.id ? "Cập nhật Dịch Vụ" : "Thêm mới Dịch Vụ"}
          </div>
        }
        modal
        className="p-fluid custom-dialog"
        footer={
          <div className="flex gap-3 justify-end pt-6 border-t border-gray-100">
            <Button
              label="Hủy bỏ"
              icon="pi pi-times"
              onClick={hideDialog}
              className="p-button-text p-button-secondary font-medium"
            />
            <Button
              label="Lưu thay đổi"
              icon="pi pi-check"
              onClick={saveService}
              className="bg-linear-to-r from-teal-600 to-cyan-600 border-none shadow-lg hover:shadow-teal-500/30 font-semibold px-6"
              loading={loading}
            />
          </div>
        }
        onHide={hideDialog}
        contentClassName="py-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-gray-800 font-bold mb-4 text-lg border-b pb-2">
              Thông tin chung
            </h3>
          </div>

          <div className="field col-span-1 md:col-span-2">
            <label className="text-gray-700 font-semibold mb-2 block">
              Tên dịch vụ <span className="text-red-500">*</span>
            </label>
            <InputText
              value={service.name || ""}
              onChange={(e) => onInputChange(e, "name")}
              required
              className={classNames(
                "w-full border-gray-300 rounded-lg p-3 focus:border-teal-500 focus:ring-teal-500",
                {
                  "p-invalid": submitted && !service.name,
                }
              )}
              placeholder="Nhập tên dịch vụ chi tiết"
            />
            {submitted && !service.name && (
              <small className="p-error block mt-1">Tên là bắt buộc.</small>
            )}
          </div>

          <div className="field">
            <label className="text-gray-700 font-semibold mb-2 block">
              Loại dịch vụ <span className="text-red-500">*</span>
            </label>
            <Dropdown
              value={service.service_type_id}
              onChange={(e) => onDropdownChange(e, "service_type_id")}
              options={serviceTypes}
              optionLabel="name"
              optionValue="id"
              placeholder="Chọn loại dịch vụ"
              className={classNames("w-full rounded-lg border-gray-300", {
                "p-invalid": submitted && !service.service_type_id,
              })}
              pt={{
                root: { className: "rounded-lg" },
              }}
            />
            {submitted && !service.service_type_id && (
              <small className="p-error block mt-1">
                Vui lòng chọn loại dịch vụ.
              </small>
            )}
          </div>

          <div className="field">
            <label className="text-gray-700 font-semibold mb-2 block">
              Nhà cung cấp <span className="text-red-500">*</span>
            </label>
            <Dropdown
              value={service.supplier_id}
              onChange={(e) => onDropdownChange(e, "supplier_id")}
              options={suppliers}
              optionLabel="name"
              optionValue="id"
              placeholder="Chọn nhà cung cấp"
              className={classNames("w-full rounded-lg border-gray-300", {
                "p-invalid": submitted && !service.supplier_id,
              })}
              pt={{
                root: { className: "rounded-lg" },
              }}
            />
            {submitted && !service.supplier_id && (
              <small className="p-error block mt-1">
                Vui lòng chọn nhà cung cấp.
              </small>
            )}
          </div>

          <div className="col-span-1 md:col-span-2">
            <h3 className="text-gray-800 font-bold mb-4 text-lg border-b pb-2 mt-2">
              Chi tiết & Hình ảnh
            </h3>
          </div>

          <div className="field">
            <label className="text-gray-700 font-semibold mb-2 block">
              Giá dịch vụ (VND)
            </label>
            <InputNumber
              value={service.price}
              onValueChange={(e) => onInputNumberChange(e, "price")}
              mode="currency"
              currency="VND"
              locale="vi-VN"
              className="w-full"
              inputClassName="rounded-lg border-gray-300 p-3"
            />
          </div>

          <div className="field">
            <label className="text-gray-700 font-semibold mb-2 block">
              Đơn vị tính
            </label>
            <InputText
              value={service.unit || ""}
              onChange={(e) => onInputChange(e, "unit")}
              placeholder="Ví dụ: Người, Vé, Đêm"
              className="w-full border-gray-300 rounded-lg p-3"
            />
          </div>

          <div className="field">
            <label className="text-gray-700 font-semibold mb-2 block">
              Trạng thái
            </label>
            <Dropdown
              value={service.status}
              onChange={(e) => onDropdownChange(e, "status")}
              options={[
                { label: "Hoạt động", value: "active" },
                { label: "Tạm dừng", value: "inactive" },
              ]}
              placeholder="Chọn trạng thái"
              className="w-full rounded-lg border-gray-300"
            />
          </div>

          <div className="field col-span-1 md:col-span-2">
            <label className="text-gray-700 font-semibold mb-2 block">
              Hình ảnh
            </label>
            <FileUpload
              ref={fileUploadRef}
              name="images"
              multiple
              accept="image/*"
              maxFileSize={5000000}
              customUpload
              uploadHandler={onUpload}
              onSelect={onTemplateSelect}
              headerTemplate={uploadHeaderTemplate}
              itemTemplate={uploadItemTemplate}
              emptyTemplate={emptyUploadTemplate}
              chooseOptions={chooseOptions}
              cancelOptions={cancelOptions}
              className="w-full shadow-sm border border-gray-200 rounded-lg overflow-hidden"
            />
            {service.service_images && service.service_images.length > 0 && (
              <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-sm font-semibold text-gray-500 mb-2">
                  Ảnh hiện tại:
                </p>
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {service.service_images.map((img, i) => (
                    <div key={i} className="relative group shrink-0">
                      <Image
                        src={`http://localhost:3000${img.image_url}`}
                        alt="Preview"
                        width="100"
                        height="75"
                        preview
                        className="rounded-lg shadow-sm object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="field col-span-1 md:col-span-2">
            <label className="text-gray-700 font-semibold mb-2 block">
              Mô tả chi tiết
            </label>
            <InputTextarea
              value={service.description || ""}
              onChange={(e) => onInputChange(e, "description")}
              rows={4}
              autoResize
              className="w-full border-gray-300 rounded-lg p-3"
              placeholder="Nhập thông tin chi tiết về dịch vụ..."
            />
          </div>
        </div>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog
        visible={deleteServiceDialog}
        style={{ width: "450px" }}
        header="Xác nhận xóa"
        modal
        footer={
          <div className="flex gap-2 justify-end">
            <Button
              label="Hủy bỏ"
              icon="pi pi-times"
              onClick={hideDeleteServiceDialog}
              className="p-button-text"
            />
            <Button
              label="Xóa"
              icon="pi pi-trash"
              severity="danger"
              onClick={deleteServiceAction}
            />
          </div>
        }
        onHide={hideDeleteServiceDialog}
      >
        <div className="flex items-center gap-4 py-2">
          <i className="pi pi-exclamation-triangle mr-3 text-4xl text-yellow-500" />
          {service && (
            <span className="text-lg text-gray-700">
              Bạn có chắc chắn muốn xóa <b>{service.name}</b> không?
            </span>
          )}
        </div>
      </Dialog>
    </div>
  );
}
