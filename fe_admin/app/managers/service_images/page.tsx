"use client";
import React, { useState, useEffect, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Image } from "primereact/image";
import { classNames } from "primereact/utils";
import { FileUpload } from "primereact/fileupload";
import { Dialog } from "primereact/dialog";
import { useServices } from "@/hooks/useServices";
import { useServiceImages } from "@/hooks/useServiceImages";
import { Services } from "@/models/Services";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function ServiceImagesManager() {
  useDocumentTitle("Quản lý Ảnh Dịch Vụ");

  const { services, loadServices, loading: loadingServices } = useServices();
  const {
    images,
    loading: loadingImages,
    loadImagesByServiceId,
    addImages,
    updateImage,
    removeImage,
    removeImagesByServiceId,
  } = useServiceImages();

  // State
  const [selectedService, setSelectedService] = useState<Services | null>(null);
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const fileUploadRef = useRef<FileUpload>(null);
  const toast = useRef<Toast>(null);

  // Update State
  const [updateDialog, setUpdateDialog] = useState(false);
  const [imageToUpdate, setImageToUpdate] = useState<string | null>(null);
  const updateFileRef = useRef<FileUpload>(null);

  // Load Data
  useEffect(() => {
    loadServices();
  }, []);

  useEffect(() => {
    if (selectedService) {
      loadImagesByServiceId(selectedService.id);
    }
  }, [selectedService]);

  // Actions
  const onServiceSelect = (e: any) => setSelectedService(e.value);

  const openUpdateDialog = (id: string) => {
    setImageToUpdate(id);
    setUpdateDialog(true);
  };

  const onUpdateUpload = async (event: { files: File[] }) => {
    if (!imageToUpdate || !selectedService) return;

    const file = event.files[0];
    const formData = new FormData();
    formData.append("image", file);

    try {
      await updateImage(imageToUpdate, formData);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã cập nhật hình ảnh",
        life: 3000,
      });
      setUpdateDialog(false);
      setImageToUpdate(null);
      updateFileRef.current?.clear();
      loadImagesByServiceId(selectedService.id); // Reload images
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể cập nhật hình ảnh",
        life: 3000,
      });
    }
  };

  const onUpload = async (event: { files: File[] }) => {
    if (!selectedService) return;

    const formData = new FormData();
    formData.append("serviceId", selectedService.id);
    event.files.forEach((file) => {
      formData.append("images", file);
    });

    try {
      await addImages(formData);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã thêm hình ảnh",
        life: 3000,
      });
      fileUploadRef.current?.clear();
      loadImagesByServiceId(selectedService.id);
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể thêm hình ảnh",
        life: 3000,
      });
    }
  };

  const confirmDeleteImage = (id: string) => {
    if (!selectedService) return;
    confirmDialog({
      message: "Bạn có chắc chắn muốn xóa ảnh này?",
      header: "Xác nhận xóa",
      icon: "pi pi-info-circle",
      acceptClassName: "p-button-danger",
      accept: async () => {
        try {
          await removeImage(id);
          toast.current?.show({
            severity: "success",
            summary: "Thành công",
            detail: "Đã xóa ảnh",
          });
          // Local update handled by hook, or fetch again
        } catch (e) {
          toast.current?.show({
            severity: "error",
            summary: "Lỗi",
            detail: "Không thể xóa ảnh",
          });
        }
      },
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
    });
  };

  const confirmDeleteAll = () => {
    if (!selectedService) return;
    confirmDialog({
      message:
        "CẢNH BÁO: Hành động này sẽ xóa TẤT CẢ ảnh của dịch vụ này. Bạn có chắc chắn không?",
      header: "XÓA TẤT CẢ ẢNH",
      icon: "pi pi-exclamation-triangle",
      acceptClassName: "p-button-danger",
      accept: async () => {
        try {
          await removeImagesByServiceId(selectedService.id);
          toast.current?.show({
            severity: "success",
            summary: "Thành công",
            detail: "Đã xóa tất cả ảnh",
          });
        } catch (e) {
          toast.current?.show({
            severity: "error",
            summary: "Lỗi",
            detail: "Không thể xóa ảnh",
          });
        }
      },
      acceptLabel: "Xóa Hết",
      rejectLabel: "Hủy",
    });
  };

  // Templates
  const serviceNameTemplate = (rowData: Services) => {
    const image =
      rowData.service_images && rowData.service_images.length > 0
        ? rowData.service_images[0].image_url
        : null;
    return (
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden shrink-0 shadow-sm relative group">
          {image ? (
            <Image
              src={`http://localhost:3000${image}`}
              alt={rowData.name}
              width="48"
              className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500"
              preview
            />
          ) : (
            <i className="pi pi-image text-gray-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          )}
        </div>
        <div className="min-w-0">
          <div className="font-bold text-gray-800 text-sm truncate group-hover:text-teal-600 transition-colors">
            {rowData.name}
          </div>
          <div className="text-xs text-gray-500">
            {rowData.service_type?.name || "Chưa phân loại"}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 font-sans animate-fade-in">
      <Toast ref={toast} />
      <ConfirmDialog />

      <Dialog
        visible={updateDialog}
        onHide={() => setUpdateDialog(false)}
        header="Cập nhật hình ảnh"
        style={{ width: "400px" }}
        modal
        className="glass-dialog"
      >
        <div className="flex flex-col items-center gap-4 text-center pb-4">
          <p className="text-sm text-gray-500">
            Chọn ảnh mới để thay thế ảnh hiện tại.
          </p>
          <FileUpload
            ref={updateFileRef}
            mode="basic"
            name="image"
            accept="image/*"
            maxFileSize={5000000}
            customUpload
            uploadHandler={onUpdateUpload}
            auto
            chooseLabel="Chọn & Tải Lên"
            className="w-full"
          />
        </div>
      </Dialog>

      <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-2rem)]">
        {/* Left Panel: Service List */}
        <div className="lg:w-4/12 flex flex-col gap-4">
          <div className="bg-white/80 backdrop-blur-md p-5 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20 flex-1 flex flex-col overflow-hidden">
            <div className="mb-5">
              <h2 className="text-xl font-extrabold text-gray-800 mb-1">
                Thư Viện Ảnh
              </h2>
              <p className="text-sm text-gray-500 mb-4">
                Chọn dịch vụ để quản lý bộ sưu tập ảnh
              </p>
              <div className="relative group">
                <div className="absolute inset-0 bg-linear-to-r from-teal-400 to-blue-400 rounded-2xl opacity-0 group-focus-within:opacity-20 blur transition-opacity duration-300"></div>
                <i className="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-teal-600 transition-colors z-10" />
                <InputText
                  placeholder="Tìm kiếm dịch vụ..."
                  className="w-full rounded-2xl pl-11 pr-4 py-3 border-2 border-gray-200 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md focus:shadow-lg focus:border-teal-400 focus:ring-4 focus:ring-teal-100 transition-all duration-300 relative z-10 font-medium text-gray-700 placeholder:text-gray-400"
                  onInput={(e) => setGlobalFilter(e.currentTarget.value)}
                />
              </div>
            </div>
            <div className="flex-1 overflow-auto -mx-2 px-2">
              <DataTable
                value={services}
                selectionMode="single"
                selection={selectedService}
                onSelectionChange={onServiceSelect}
                dataKey="id"
                loading={loadingServices}
                globalFilter={globalFilter}
                className="p-datatable-custom border-none"
                emptyMessage="Không tìm thấy dịch vụ nào"
                rowClassName={(data) =>
                  classNames(
                    "cursor-pointer rounded-xl transition-all duration-200 mb-2 border border-transparent",
                    {
                      "bg-teal-50 border-teal-200 shadow-sm transform scale-[0.99]":
                        selectedService?.id === data.id,
                      "hover:bg-gray-50 hover:pl-2":
                        selectedService?.id !== data.id,
                    }
                  )
                }
              >
                <Column body={serviceNameTemplate} />
              </DataTable>
            </div>
          </div>
        </div>

        {/* Right Panel: Gallery */}
        <div className="lg:w-8/12 flex flex-col">
          {selectedService ? (
            <div className="bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white/50 flex-1 flex flex-col h-full animate-fade-in relative overflow-hidden">
              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-gray-100 relative z-10">
                <div>
                  <h2 className="text-2xl font-extrabold text-gray-800 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-sm">
                      <i className="pi pi-images text-xl"></i>
                    </span>
                    Bộ Sưu Tập
                  </h2>
                  <p className="text-gray-500 mt-2 font-medium text-sm flex items-center gap-2">
                    Dịch vụ:
                    <span className="text-teal-700 font-bold bg-teal-50 px-2 py-0.5 rounded-lg border border-teal-100">
                      {selectedService.name}
                    </span>
                    <span className="text-gray-400">•</span>
                    <span>{images.length} ảnh</span>
                  </p>
                </div>
                <Button
                  label="Xóa Tất Cả"
                  icon="pi pi-trash"
                  severity="danger"
                  outlined
                  className="rounded-xl"
                  onClick={confirmDeleteAll}
                  disabled={images.length === 0}
                />
              </div>

              {/* Upload Area */}
              <div className="mb-8 relative z-10">
                <FileUpload
                  ref={fileUploadRef}
                  name="images[]"
                  customUpload
                  uploadHandler={onUpload}
                  multiple
                  accept="image/*"
                  maxFileSize={5000000}
                  emptyTemplate={
                    <div className="flex items-center justify-center flex-col py-8 bg-gray-50/50 border-2 border-dashed border-gray-300 rounded-2xl hover:bg-teal-50/30 hover:border-teal-300 transition-all cursor-pointer">
                      <i className="pi pi-cloud-upload text-4xl text-gray-400 mb-3" />
                      <p className="font-bold text-gray-600">
                        Kéo thả ảnh vào đây hoặc click để chọn
                      </p>
                      <p className="text-sm text-gray-400 mt-1">
                        Hỗ trợ nhiều ảnh cùng lúc, tối đa 5MB/ảnh
                      </p>
                    </div>
                  }
                  chooseLabel="Chọn Ảnh"
                  uploadLabel="Tải Lên"
                  cancelLabel="Hủy"
                  className="custom-fileupload"
                />
              </div>

              {/* Gallery Grid */}
              <div className="flex-1 overflow-auto custom-scrollbar relative z-10">
                {images.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-4">
                    {images.map((img) => (
                      <div
                        key={img.id}
                        className="group relative aspect-square rounded-2xl overflow-hidden shadow-sm border border-gray-100 bg-gray-50 hover:shadow-lg transition-all duration-300"
                      >
                        <Image
                          src={`http://localhost:3000${img.image_url}`}
                          alt="Service Image"
                          width="100%"
                          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                          // Note: Image component styles for full coverage might need global CSS or precise styling
                          style={{ width: "100%", height: "100%" }}
                          preview
                        />
                        <div className="absolute inset-x-0 bottom-0 top-0 hidden group-hover:flex items-center justify-center gap-2 bg-black/40 backdrop-blur-[2px] transition-all animate-fade-in z-20">
                          <Button
                            icon="pi pi-pencil"
                            rounded
                            severity="info"
                            aria-label="Edit"
                            className="bg-white border-none text-blue-500 hover:text-blue-600 hover:scale-110 transition-transform shadow-xl"
                            onClick={() => openUpdateDialog(img.id)}
                          />
                          <Button
                            icon="pi pi-trash"
                            rounded
                            severity="danger"
                            aria-label="Delete"
                            className="bg-white border-none text-red-500 hover:text-red-600 hover:scale-110 transition-transform shadow-xl"
                            onClick={() => confirmDeleteImage(img.id)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-40 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-100 rounded-2xl bg-gray-50/30">
                    <i className="pi pi-image text-3xl opacity-30 mb-2"></i>
                    <span className="text-sm font-medium">
                      Chưa có ảnh nào trong bộ sưu tập
                    </span>
                  </div>
                )}
              </div>

              {/* Background Decoration */}
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-orange-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
              <div className="absolute top-20 left-20 w-40 h-40 bg-teal-50 rounded-full blur-2xl opacity-50 pointer-events-none"></div>
            </div>
          ) : (
            <div className="bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20 flex-1 flex flex-col items-center justify-center text-center text-gray-400 h-full animate-fade-in gap-4">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center shadow-inner">
                <i className="pi pi-images text-4xl text-gray-300"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-700 mb-2">
                  Chào mừng đến với Thư Viện Ảnh
                </h3>
                <p className="max-w-xs text-gray-500 leading-relaxed mx-auto text-sm">
                  Vui lòng chọn một dịch vụ từ danh sách bên trái để bắt đầu
                  quản lý hình ảnh.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
