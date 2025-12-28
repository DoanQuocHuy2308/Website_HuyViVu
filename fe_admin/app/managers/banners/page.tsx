"use client";
import React, { useState, useRef, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { InputNumber } from "primereact/inputnumber";
import { Dialog } from "primereact/dialog";
import { FileUpload, FileUploadSelectEvent } from "primereact/fileupload";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Tag } from "primereact/tag";
import { Calendar } from "primereact/calendar";
import { InputSwitch } from "primereact/inputswitch";
import { Card } from "primereact/card";
import { Image } from "primereact/image";
import { Banners } from "@/models/Banners";
import { useBanners } from "@/hooks/useBanners";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { API_URL } from "@/models/url";

export default function BannersPage() {
  useDocumentTitle("Quản lý Banners");
  const { banners, loading, loadBanners, addBanner, editBanner, removeBanner } =
    useBanners();
  const toast = useRef<Toast>(null);
  const fileUploadRef = useRef<FileUpload>(null);

  const [bannerDialog, setBannerDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [banner, setBanner] = useState<Partial<Banners>>({});
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [globalFilter, setGlobalFilter] = useState<string>("");

  useEffect(() => {
    loadBanners();
  }, []);

  const openNew = () => {
    setBanner({
      is_active: true,
      display_order: 1,
    });
    setSelectedImage(null);
    setImagePreview(null);
    setSubmitted(false);
    setBannerDialog(true);
  };

  const hideDialog = () => {
    setSubmitted(false);
    setBannerDialog(false);
  };

  const hideDeleteDialog = () => {
    setDeleteDialog(false);
  };

  const editBannerAction = (banner: Banners) => {
    setBanner({ ...banner });
    setImagePreview(banner.image_url ? `${API_URL}${banner.image_url}` : null);
    setSelectedImage(null);
    setBannerDialog(true);
  };

  const confirmDeleteBanner = (banner: Banners) => {
    setBanner(banner);
    setDeleteDialog(true);
  };

  const onImageSelect = (e: FileUploadSelectEvent) => {
    const file = e.files[0];
    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const saveBanner = async () => {
    setSubmitted(true);

    if (!banner.title?.trim() || (!banner.id && !selectedImage)) {
      return;
    }

    const formData = new FormData();
    formData.append("title", banner.title);
    if (banner.description) formData.append("description", banner.description);
    if (banner.display_order)
      formData.append("display_order", banner.display_order.toString());
    formData.append("is_active", String(banner.is_active));
    if (banner.start_date)
      formData.append("start_date", new Date(banner.start_date).toISOString());
    if (banner.end_date)
      formData.append("end_date", new Date(banner.end_date).toISOString());
    if (selectedImage) {
      formData.append("image", selectedImage);
    }

    let success = false;
    if (banner.id) {
      success = await editBanner(banner.id, formData);
    } else {
      success = await addBanner(formData);
    }

    if (success) {
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: banner.id
          ? "Cập nhật banner thành công"
          : "Tạo banner thành công",
        life: 3000,
      });
      setBannerDialog(false);
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: banner.id ? "Cập nhật thất bại" : "Tạo mới thất bại",
        life: 3000,
      });
    }
  };

  const deleteBannerAction = async () => {
    if (banner.id) {
      const success = await removeBanner(banner.id);
      if (success) {
        toast.current?.show({
          severity: "success",
          summary: "Thành công",
          detail: "Xóa banner thành công",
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
      setBanner({});
    }
  };

  const imageBodyTemplate = (rowData: Banners) => {
    return (
      <div className="relative group overflow-hidden rounded-lg shadow-sm w-32 h-20">
        <Image
          src={`${API_URL}${rowData.image_url}`}
          alt={rowData.title}
          width="128"
          preview
          className="object-cover w-full h-full"
          onError={(e) =>
            ((e.target as HTMLImageElement).src = "/placeholder-image.jpg")
          }
        />
      </div>
    );
  };

  const statusBodyTemplate = (rowData: Banners) => {
    return (
      <Tag
        value={rowData.is_active ? "Sẵn sàng" : "Ẩn"}
        severity={rowData.is_active ? "success" : "danger"}
        className="px-3 py-1 text-sm font-medium rounded-full"
      ></Tag>
    );
  };

  const activeBanners = banners.filter((b) => b.is_active).length;

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 space-y-8 animate-fade-in">
      <Toast ref={toast} />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
            Quản lý Banner
          </h1>
          <p className="text-gray-500 font-medium">
            Quản lý và cập nhật hình ảnh banner, quảng cáo trên website
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            label="Thêm mới"
            icon="pi pi-plus"
            className="p-button-rounded bg-linear-to-r from-blue-600 to-indigo-600 border-none shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all font-semibold px-6 py-3"
            onClick={openNew}
          />
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="group relative">
          <div className="absolute inset-0 bg-linear-to-br from-blue-400 to-indigo-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <Card className="relative bg-white/90 backdrop-blur-xl shadow-xl border-0 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 rounded-2xl">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-blue-500 to-indigo-600 rounded-2xl blur-md opacity-40"></div>
                <div className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                  <i className="pi pi-images text-white text-3xl"></i>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">
                  Tổng số Banner
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black bg-linear-to-br from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                    {banners.length}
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
                  Đang hoạt động
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black bg-linear-to-br from-emerald-600 to-teal-700 bg-clip-text text-transparent">
                    {activeBanners}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="group relative">
          <div className="absolute inset-0 bg-linear-to-br from-orange-400 to-red-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
          <Card className="relative bg-white/90 backdrop-blur-xl shadow-xl border-0 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 rounded-2xl">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="absolute inset-0 bg-linear-to-br from-orange-500 to-red-600 rounded-2xl blur-md opacity-40"></div>
                <div className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-lg">
                  <i className="pi pi-eye-slash text-white text-3xl"></i>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider mb-1">
                  Đã ẩn
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black bg-linear-to-br from-orange-600 to-red-700 bg-clip-text text-transparent">
                    {banners.length - activeBanners}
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
          value={banners}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25]}
          currentPageReportTemplate="Hiển thị {first} đến {last} trong tổng số {totalRecords} banner"
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
          globalFilter={globalFilter}
          header={
            <div className="flex justify-between items-center bg-gray-50/50 p-4 rounded-xl">
              <h3 className="text-xl font-bold text-gray-700 flex items-center gap-2">
                <i className="pi pi-list text-blue-500"></i>
                Danh sách Banner
              </h3>
              <span className="p-input-icon-left">
                <i className="pi pi-search text-gray-400" />
                <InputText
                  type="search"
                  onInput={(e) => setGlobalFilter(e.currentTarget.value)}
                  placeholder="Tìm kiếm..."
                  className="pl-10 pr-4 py-2 border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-blue-500 rounded-xl transition-all w-64 md:w-80 shadow-sm"
                />
              </span>
            </div>
          }
          emptyMessage={
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <i className="pi pi-inbox text-5xl text-gray-300 mb-4"></i>
              <p className="text-gray-500 text-lg">không tìm thấy banner nào</p>
            </div>
          }
          className="p-datatable-lg custom-datatable"
          rowClassName={() => "hover:bg-gray-50 transition-colors duration-200"}
        >
          <Column
            body={imageBodyTemplate}
            header="Hình ảnh"
            style={{ width: "15%" }}
          ></Column>
          <Column
            field="title"
            header="Tiêu đề"
            sortable
            style={{ width: "20%" }}
            body={(rowData) => (
              <span className="font-semibold text-gray-700">
                {rowData.title}
              </span>
            )}
          ></Column>
          <Column
            field="description"
            header="Mô tả"
            style={{ width: "25%" }}
            body={(rowData) => (
              <span
                className="text-gray-500 line-clamp-2"
                title={rowData.description}
              >
                {rowData.description || "-"}
              </span>
            )}
          ></Column>
          <Column
            field="display_order"
            header="Thứ tự"
            sortable
            align="center"
            style={{ width: "10%" }}
            body={(rowData) => (
              <div className="bg-blue-50 text-blue-700 font-bold w-10 h-10 rounded-full flex items-center justify-center mx-auto">
                {rowData.display_order}
              </div>
            )}
          ></Column>
          <Column
            field="is_active"
            header="Trạng thái"
            body={statusBodyTemplate}
            sortable
            style={{ width: "15%" }}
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
                  onClick={() => editBannerAction(rowData)}
                />
                <Button
                  icon="pi pi-trash"
                  rounded
                  text
                  severity="danger"
                  className="text-red-600 hover:bg-red-50 w-10 h-10 transition-colors"
                  tooltip="Xóa"
                  onClick={() => confirmDeleteBanner(rowData)}
                />
              </div>
            )}
            header="Thao tác"
            style={{ width: "15%" }}
            alignHeader="center"
          ></Column>
        </DataTable>
      </div>

      {/* Create/Edit Dialog */}
      <Dialog
        visible={bannerDialog}
        style={{ width: "600px" }}
        header={
          <div className="flex items-center gap-3 text-xl font-bold text-gray-800">
            <i
              className={`pi ${
                banner.id ? "pi-pencil" : "pi-plus-circle"
              } text-blue-600 text-2xl`}
            ></i>
            {banner.id ? "Chỉnh sửa Banner" : "Thêm mới Banner"}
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
              onClick={saveBanner}
              className="bg-linear-to-r from-blue-600 to-indigo-600 border-none shadow-lg shadow-blue-200 hover:shadow-blue-300 font-semibold px-6"
              loading={loading}
            />
          </div>
        }
        onHide={hideDialog}
        contentClassName="rounded-b-2xl"
      >
        <div className="space-y-6 pt-4">
          {/* Image Upload */}
          <div className="flex flex-col items-center gap-4 p-6 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group relative">
            {imagePreview ? (
              <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-md">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => fileUploadRef.current?.clear()}
                >
                  <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-full cursor-pointer">
                    <i className="pi pi-refresh mr-2"></i>Thay đổi hình ảnh
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center text-gray-400 py-8">
                <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <i className="pi pi-image text-3xl text-blue-500"></i>
                </div>
                <p className="font-semibold text-gray-600">
                  Kéo thả hoặc click để tải ảnh lên
                </p>
                <p className="text-sm">Hỗ trợ JPG, PNG, WEBP</p>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setSelectedImage(file);
                  setImagePreview(URL.createObjectURL(file));
                }
              }}
            />
          </div>
          {submitted && !banner.id && !selectedImage && (
            <small className="p-error block text-center font-medium">
              Cần phải có hình ảnh banner.
            </small>
          )}

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-gray-700 font-bold mb-2 block">
                Tiêu đề
              </label>
              <InputText
                value={banner.title || ""}
                onChange={(e) =>
                  setBanner({ ...banner, title: e.target.value })
                }
                required
                autoFocus
                className={`w-full ${
                  submitted && !banner.title ? "p-invalid" : ""
                }`}
                placeholder="Nhập tiêu đề banner"
              />
              {submitted && !banner.title && (
                <small className="p-error">Tiêu đề là bắt buộc.</small>
              )}
            </div>

            <div className="col-span-2">
              <label className="text-gray-700 font-bold mb-2 block">
                Mô tả
              </label>
              <InputTextarea
                value={banner.description || ""}
                onChange={(e) =>
                  setBanner({ ...banner, description: e.target.value })
                }
                rows={3}
                autoResize
                className="w-full"
                placeholder="Nhập mô tả chi tiết"
              />
            </div>

            <div>
              <label className="text-gray-700 font-bold mb-2 block">
                Thứ tự hiển thị
              </label>
              <InputNumber
                value={banner.display_order}
                onValueChange={(e) =>
                  setBanner({ ...banner, display_order: e.value || 0 })
                }
                className="w-full"
                showButtons
                min={0}
              />
            </div>

            <div className="flex flex-col justify-end pb-2">
              <label className="text-gray-700 font-bold mb-2 block">
                Trạng thái
              </label>
              <div className="flex items-center gap-3 bg-gray-50 px-4 py-3 rounded-xl border border-gray-200">
                <InputSwitch
                  checked={banner.is_active || false}
                  onChange={(e) => setBanner({ ...banner, is_active: e.value })}
                />
                <span
                  className={`font-medium ${
                    banner.is_active ? "text-green-600" : "text-gray-500"
                  }`}
                >
                  {banner.is_active ? "Đang hiển thị" : "Đang ẩn"}
                </span>
              </div>
            </div>

            <div>
              <label className="text-gray-700 font-bold mb-2 block">
                Ngày bắt đầu
              </label>
              <Calendar
                value={banner.start_date ? new Date(banner.start_date) : null}
                onChange={(e) =>
                  setBanner({
                    ...banner,
                    start_date: e.value ? e.value.toString() : null,
                  })
                }
                showIcon
                className="w-full"
                dateFormat="dd/mm/yy"
                placeholder="Chọn ngày"
              />
            </div>

            <div>
              <label className="text-gray-700 font-bold mb-2 block">
                Ngày kết thúc
              </label>
              <Calendar
                value={banner.end_date ? new Date(banner.end_date) : null}
                onChange={(e) =>
                  setBanner({
                    ...banner,
                    end_date: e.value ? e.value.toString() : null,
                  })
                }
                showIcon
                className="w-full"
                dateFormat="dd/mm/yy"
                placeholder="Chọn ngày"
              />
            </div>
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
              onClick={deleteBannerAction}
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
            Bạn có chắc chắn muốn xóa banner <b>{banner.title}</b> này không?
          </span>
        </div>
      </Dialog>
    </div>
  );
}
