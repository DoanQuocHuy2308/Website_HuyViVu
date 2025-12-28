"use client";
import React, { useState, useEffect, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { InputNumber } from "primereact/inputnumber";
import { Dropdown } from "primereact/dropdown";
import { Dialog } from "primereact/dialog";
import { FileUpload } from "primereact/fileupload";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Tag } from "primereact/tag";
import { FloatLabel } from "primereact/floatlabel";
import { Image } from "primereact/image";
import { TabView, TabPanel } from "primereact/tabview";
import { useTours } from "@/hooks/useTours";
import { useTourTypes } from "@/hooks/useTourTypes";
import { useDestinations } from "@/hooks/useDestinations";
import { Tour } from "@/models/Tour";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

export default function ToursPage() {
  useDocumentTitle("Quản lý Tours");

  // Hooks
  const { tours, loading, toast, createTour, updateTour, deleteTour } =
    useTours();
  const { tourTypes } = useTourTypes();
  const { destinations } = useDestinations();

  // State
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [tourDialog, setTourDialog] = useState(false);
  const [viewDialog, setViewDialog] = useState(false);
  const [tour, setTour] = useState<Partial<Tour>>({});

  // Image handling state
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  const [submitted, setSubmitted] = useState(false);
  const fileUploadRef = useRef<FileUpload>(null);

  // Initial state for new tour
  const emptyTour: Partial<Tour> = {
    name: "",
    type_id: "",
    destination_id_start: "",
    destination_id_end: "",
    description: "",
    highlights: "",
    duration_days: 1,
    duration_nights: 0,
    status: 1,
  };

  // Cleanup object URLs to avoid memory leaks
  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  // Dialog handlers
  const openNew = () => {
    setTour(emptyTour);
    setSelectedImages([]);
    setPreviewUrls([]);
    setSubmitted(false);
    setTourDialog(true);
  };

  const hideDialog = () => {
    setSubmitted(false);
    setTourDialog(false);
  };

  const hideViewDialog = () => {
    setViewDialog(false);
  };

  const editTour = (t: Tour) => {
    setTour({ ...t });
    setSelectedImages([]);
    setPreviewUrls([]);
    setTourDialog(true);
  };

  // New: View Tour Handler
  const viewTour = (t: Tour) => {
    setTour({ ...t });
    setViewDialog(true);
  };

  // CRUD Operations
  const saveTour = async () => {
    setSubmitted(true);

    if (
      !tour.name ||
      !tour.type_id ||
      !tour.destination_id_start ||
      !tour.destination_id_end
    ) {
      return;
    }

    const formData = new FormData();
    formData.append("name", tour.name);
    formData.append("type_id", tour.type_id);
    formData.append("destination_id_start", tour.destination_id_start);
    formData.append("destination_id_end", tour.destination_id_end);
    formData.append("description", tour.description || "");
    formData.append("highlights", tour.highlights || "");
    formData.append("duration_days", String(tour.duration_days));
    formData.append("duration_nights", String(tour.duration_nights));
    formData.append("status", String(tour.status));

    selectedImages.forEach((file) => {
      formData.append("images", file);
    });

    let success = false;
    if (tour.id) {
      success = await updateTour(tour.id, formData);
    } else {
      success = await createTour(formData);
    }

    if (success) {
      hideDialog();
    }
  };

  const confirmDeleteTour = (t: Tour) => {
    confirmDialog({
      message: "Bạn có chắc chắn muốn xóa tour này?",
      header: "Xác nhận xóa",
      icon: "pi pi-info-circle",
      defaultFocus: "reject",
      acceptClassName: "p-button-danger",
      accept: () => deleteTour(t.id),
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
    });
  };

  // Input handlers
  const onInputChange = (val: any, name: string) => {
    setTour((prev) => ({ ...prev, [name]: val }));
  };

  // Image Upload Handlers
  const onCustomUploadSelect = (e: { files: File[] }) => {
    const files = Array.from(e.files);
    setSelectedImages((prev) => [...prev, ...files]);
    const newUrls = files.map((file) => URL.createObjectURL(file));
    setPreviewUrls((prev) => [...prev, ...newUrls]);
    if (fileUploadRef.current) {
      fileUploadRef.current.clear();
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...selectedImages];
    newImages.splice(index, 1);
    setSelectedImages(newImages);

    // Revoke the URL being removed
    URL.revokeObjectURL(previewUrls[index]);
    const newUrls = [...previewUrls];
    newUrls.splice(index, 1);
    setPreviewUrls(newUrls);
  };

  // UI Templates
  const header = (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-1">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 tracking-tight flex items-center gap-3">
          Quản Lý Tour
          <span className="flex items-center justify-center w-8 h-8 text-sm font-bold text-teal-600 bg-teal-50 rounded-full border border-teal-100">
            {tours.length}
          </span>
        </h2>
        <p className="text-gray-500 mt-2 font-medium">
          Danh sách các tour du lịch hiện có
        </p>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
        <span className="relative w-full sm:w-80">
          <i className="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          <InputText
            type="search"
            onInput={(e) => setGlobalFilter(e.currentTarget.value)}
            placeholder="Tìm kiếm tour..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border-none bg-gray-50 text-gray-700 placeholder-gray-400 focus:bg-white focus:ring-2 focus:ring-teal-500/20 transition-all font-medium"
          />
        </span>
        <Button
          label="Thêm Mới"
          icon="pi pi-plus"
          className="w-full sm:w-auto whitespace-nowrap bg-teal-600 hover:bg-teal-700 border-none rounded-xl px-6 py-3 font-bold shadow-lg shadow-teal-500/20 transition-all transform hover:scale-[1.02]"
          onClick={openNew}
        />
      </div>
    </div>
  );

  const nameBodyTemplate = (rowData: Tour) => {
    const image =
      rowData.tour_images && rowData.tour_images.length > 0
        ? rowData.tour_images[0].image_url
        : null;
    return (
      <div className="flex items-center gap-4 group">
        <div className="w-20 h-14 rounded-xl bg-gray-100 overflow-hidden relative shadow-sm border border-gray-100 shrink-0 group-hover:shadow-md transition-all">
          {image ? (
            <Image
              src={`http://localhost:3000${image}`}
              alt={rowData.name}
              width="80"
              preview
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-50">
              <i className="pi pi-image text-xl" />
            </div>
          )}
        </div>
        <div>
          <span className="font-bold text-gray-800 block text-base mb-1 line-clamp-1 group-hover:text-teal-600 transition-colors">
            {rowData.name}
          </span>
          <div className="text-xs font-medium text-gray-500 flex items-center gap-2 bg-gray-50 w-fit px-2 py-1 rounded-md">
            <i className="pi pi-clock text-[10px]" />
            {rowData.duration_days} Ngày - {rowData.duration_nights} Đêm
          </div>
        </div>
      </div>
    );
  };

  const typeBodyTemplate = (rowData: Tour) => {
    return (
      <Tag
        value={rowData.type?.name}
        severity="info"
        className="bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg text-xs font-bold border border-indigo-100/50"
      />
    );
  };

  const destinationBodyTemplate = (rowData: Tour) => {
    return (
      <div className="text-sm space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center shrink-0">
            <i className="pi pi-map-marker text-green-500 text-xs" />
          </div>
          <span className="text-gray-600 font-medium">
            {rowData.destination_id_start_destination?.name || "---"}
          </span>
        </div>
        <div className="pl-3 py-1 border-l-2 border-gray-100 ml-3"></div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-red-50 flex items-center justify-center shrink-0">
            <i className="pi pi-flag text-red-500 text-xs" />
          </div>
          <span className="text-gray-700 font-bold">
            {rowData.destination_id_end_destination?.name || "---"}
          </span>
        </div>
      </div>
    );
  };

  const statusBodyTemplate = (rowData: Tour) => {
    return (
      <Tag
        value={rowData.status === 1 ? "Hoạt động" : "Tạm ẩn"}
        severity={rowData.status === 1 ? "success" : "warning"}
        className="px-3 py-1"
        rounded
      />
    );
  };

  const actionBodyTemplate = (rowData: Tour) => {
    return (
      <div className="flex gap-2 justify-end">
        <Button
          icon="pi pi-eye"
          rounded
          text
          severity="secondary"
          className="w-9 h-9 hover:bg-gray-100 text-gray-500 hover:text-teal-600 transition-colors"
          onClick={() => viewTour(rowData)}
          tooltip="Xem chi tiết"
        />
        <Button
          icon="pi pi-pencil"
          rounded
          text
          severity="info"
          className="w-9 h-9 hover:bg-blue-50 text-blue-500 transition-colors"
          onClick={() => editTour(rowData)}
          tooltip="Chỉnh sửa"
        />
        <Button
          icon="pi pi-trash"
          rounded
          text
          severity="danger"
          className="w-9 h-9 hover:bg-red-50 text-red-500 transition-colors"
          onClick={() => confirmDeleteTour(rowData)}
          tooltip="Xóa"
        />
      </div>
    );
  };

  const dialogFooter = (
    <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
      <Button
        label="Hủy Bỏ"
        icon="pi pi-times"
        outlined
        onClick={hideDialog}
        className="px-6 py-2.5 rounded-xl border-gray-300 text-gray-600 hover:bg-gray-50 hover:border-gray-400 font-medium"
      />
      <Button
        label="Lưu Thay Đổi"
        icon="pi pi-check"
        onClick={saveTour}
        className="px-6 py-2.5 rounded-xl bg-teal-600 border-none hover:bg-teal-700 shadow-lg shadow-teal-500/20 font-bold"
      />
    </div>
  );
  const viewDialogFooter = (
    <div className="flex justify-end pt-6 border-t border-gray-100">
      <Button
        label="Đóng"
        icon="pi pi-times"
        outlined
        onClick={hideViewDialog}
        className="px-6 rounded-xl border-gray-200 text-gray-600 hover:bg-gray-50"
      />
    </div>
  );

  return (
    <div className="animate-fade-in relative min-h-screen bg-gray-50/50">
      <Toast ref={toast} />
      <ConfirmDialog />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-5 hover:transform hover:-translate-y-1 transition-all duration-300 group cursor-default">
          <div className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
            <i className="pi pi-map text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-semibold mb-1">
              Tổng Tour
            </p>
            <h3 className="text-3xl font-bold text-gray-800">{tours.length}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-5 hover:transform hover:-translate-y-1 transition-all duration-300 group cursor-default">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
            <i className="pi pi-check-circle text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-semibold mb-1">
              Hoạt động
            </p>
            <h3 className="text-3xl font-bold text-gray-800">
              {tours.filter((t) => t.status === 1).length}
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-5 hover:transform hover:-translate-y-1 transition-all duration-300 group cursor-default">
          <div className="w-16 h-16 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
            <i className="pi pi-clock text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-semibold mb-1">
              Tour dài ngày
            </p>
            <h3 className="text-3xl font-bold text-gray-800">
              {tours.filter((t) => t.duration_days > 3).length}
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-5 hover:transform hover:-translate-y-1 transition-all duration-300 group cursor-default">
          <div className="w-16 h-16 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
            <i className="pi pi-star text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-semibold mb-1">Điểm đến</p>
            <h3 className="text-3xl font-bold text-gray-800">
              {destinations.length}
            </h3>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card bg-white rounded-3xl border border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.05)] p-8 overflow-hidden">
        <DataTable
          value={tours}
          paginator
          rows={10}
          header={header}
          loading={loading}
          globalFilter={globalFilter}
          className="p-datatable-custom"
          rowClassName={() =>
            `hover:bg-gray-50 transition-colors group border-b border-gray-50`
          }
        >
          <Column
            body={nameBodyTemplate}
            header="Tên Tour"
            sortable
            field="name"
            style={{ minWidth: "350px" }}
          />
          <Column
            body={typeBodyTemplate}
            header="Loại Tour"
            sortable
            field="type.name"
            style={{ minWidth: "150px" }}
          />
          <Column
            body={destinationBodyTemplate}
            header="Hành trình"
            style={{ minWidth: "220px" }}
          />
          <Column
            body={statusBodyTemplate}
            header="Trạng thái"
            sortable
            field="status"
            style={{ minWidth: "130px" }}
          />
          <Column
            body={actionBodyTemplate}
            exportable={false}
            style={{ minWidth: "160px" }}
          />
        </DataTable>
      </div>

      {/* Edit/Add Dialog */}
      <Dialog
        visible={tourDialog}
        style={{ width: "64rem" }}
        breakpoints={{ "960px": "90vw", "641px": "100vw" }}
        header={
          <div className="text-xl font-bold text-gray-800 flex items-center gap-3 py-2">
            <span className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
              <i className="pi pi-pencil text-teal-600 text-lg" />
            </span>
            {tour.id ? "Cập Nhật Tour" : "Thêm Tour Mới"}
          </div>
        }
        modal
        className="p-fluid glass-dialog"
        contentClassName="!py-6"
        footer={dialogFooter}
        onHide={hideDialog}
        maximizable
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-6">
            <div className="field">
              <FloatLabel>
                <InputText
                  id="name"
                  value={tour.name || ""}
                  onChange={(e) => onInputChange(e.target.value, "name")}
                  className="rounded-xl w-full h-12"
                />
                <label htmlFor="name">
                  Tên tour <span className="text-red-500">*</span>
                </label>
              </FloatLabel>
              {submitted && !tour.name && (
                <small className="p-error text-red-500 font-semibold ml-1">
                  Vui lòng nhập tên tour
                </small>
              )}
            </div>

            <div className="field">
              <FloatLabel>
                <Dropdown
                  id="type"
                  value={tour.type_id}
                  options={tourTypes}
                  optionLabel="name"
                  optionValue="id"
                  onChange={(e) => onInputChange(e.value, "type_id")}
                  className="rounded-xl w-full h-12"
                />
                <label htmlFor="type">
                  Loại tour <span className="text-red-500">*</span>
                </label>
              </FloatLabel>
              {submitted && !tour.type_id && (
                <small className="p-error text-red-500 font-semibold ml-1">
                  Vui lòng chọn loại tour
                </small>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="field">
                <FloatLabel>
                  <Dropdown
                    id="start"
                    value={tour.destination_id_start}
                    options={destinations}
                    optionLabel="name"
                    optionValue="id"
                    onChange={(e) =>
                      onInputChange(e.value, "destination_id_start")
                    }
                    className="rounded-xl w-full h-12"
                    filter
                  />
                  <label htmlFor="start">
                    Điểm đi <span className="text-red-500">*</span>
                  </label>
                </FloatLabel>
              </div>
              <div className="field">
                <FloatLabel>
                  <Dropdown
                    id="end"
                    value={tour.destination_id_end}
                    options={destinations}
                    optionLabel="name"
                    optionValue="id"
                    onChange={(e) =>
                      onInputChange(e.value, "destination_id_end")
                    }
                    className="rounded-xl w-full h-12"
                    filter
                  />
                  <label htmlFor="end">
                    Điểm đến <span className="text-red-500">*</span>
                  </label>
                </FloatLabel>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="field">
                <FloatLabel>
                  <InputNumber
                    id="days"
                    value={tour.duration_days}
                    onValueChange={(e) =>
                      onInputChange(e.value, "duration_days")
                    }
                    min={0}
                    className="rounded-xl w-full h-12"
                    showButtons
                    buttonLayout="horizontal"
                    incrementButtonIcon="pi pi-plus"
                    decrementButtonIcon="pi pi-minus"
                  />
                  <label htmlFor="days">Số ngày</label>
                </FloatLabel>
              </div>
              <div className="field">
                <FloatLabel>
                  <InputNumber
                    id="nights"
                    value={tour.duration_nights}
                    onValueChange={(e) =>
                      onInputChange(e.value, "duration_nights")
                    }
                    min={0}
                    className="rounded-xl w-full h-12"
                    showButtons
                    buttonLayout="horizontal"
                    incrementButtonIcon="pi pi-plus"
                    decrementButtonIcon="pi pi-minus"
                  />
                  <label htmlFor="nights">Số đêm</label>
                </FloatLabel>
              </div>
            </div>

            {/* Enhanced Image Upload Section */}
            <div className="field border border-gray-200 rounded-2xl p-4 bg-gray-50/50">
              <label className="mb-3 text-sm font-bold text-gray-700 flex items-center gap-2">
                <i className="pi pi-images text-teal-600"></i> Hình ảnh
              </label>

              {/* Existing Images (Edit Mode) */}
              {tour.id && tour.tour_images && tour.tour_images.length > 0 && (
                <div className="mb-4">
                  <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                    Ảnh hiện tại
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {tour.tour_images.map((img, idx) => (
                      <div
                        key={idx}
                        className="aspect-square rounded-lg overflow-hidden border border-gray-200 relative group"
                      >
                        <Image
                          src={`http://localhost:3000${img.image_url}`}
                          alt="Current"
                          width="100"
                          preview
                          className="object-cover w-full h-full"
                        />
                        {/* Note: Deletion of specific existing images is not supported by current backend logic without full replace */}
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 text-[10px] text-amber-600 bg-amber-50 p-2 rounded border border-amber-100 flex items-center gap-1">
                    <i className="pi pi-exclamation-triangle"></i>
                    Lưu ý: Tải lên ảnh mới sẽ thay thế toàn bộ ảnh cũ.
                  </div>
                </div>
              )}

              {/* Upload Control */}
              <FileUpload
                ref={fileUploadRef}
                mode="basic"
                name="images[]"
                accept="image/*"
                maxFileSize={5000000}
                multiple
                customUpload
                auto
                uploadHandler={onCustomUploadSelect}
                chooseLabel="Chọn ảnh tải lên"
                className="w-full"
                chooseOptions={{
                  className:
                    "w-full bg-white text-teal-600 border border-teal-200 hover:bg-teal-50 hover:border-teal-300 font-semibold shadow-sm",
                }}
              />

              {/* New Images Preview */}
              {previewUrls.length > 0 && (
                <div className="mt-4">
                  <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider flex justify-between items-center">
                    <span>Ảnh đã chọn ({previewUrls.length})</span>
                    <span
                      className="text-red-500 cursor-pointer hover:underline text-[10px]"
                      onClick={() => {
                        setSelectedImages([]);
                        setPreviewUrls([]);
                      }}
                    >
                      Xóa tất cả
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {previewUrls.map((url, index) => (
                      <div
                        key={index}
                        className="aspect-square rounded-xl overflow-hidden shadow-sm border border-gray-200 relative group animate-fade-in-up"
                      >
                        <img
                          src={url}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center shadow-md hover:bg-red-600 transition-colors transform hover:scale-110 z-10"
                        >
                          <i className="pi pi-times text-xs font-bold"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="field">
              <FloatLabel>
                <InputTextarea
                  id="highlights"
                  value={tour.highlights || ""}
                  onChange={(e) => onInputChange(e.target.value, "highlights")}
                  rows={5}
                  className="rounded-xl w-full"
                  autoResize
                />
                <label htmlFor="highlights">Điểm nổi bật</label>
              </FloatLabel>
            </div>

            <div className="field">
              <FloatLabel>
                <InputTextarea
                  id="description"
                  value={tour.description || ""}
                  onChange={(e) => onInputChange(e.target.value, "description")}
                  rows={12}
                  className="rounded-xl w-full"
                  autoResize
                />
                <label htmlFor="description">Mô tả chi tiết</label>
              </FloatLabel>
            </div>

            <div className="field flex items-center gap-3 p-4 border border-gray-100 rounded-xl bg-gray-50">
              <label htmlFor="status" className="font-medium text-gray-700">
                Trạng thái hoạt động:
              </label>
              <Dropdown
                id="status"
                value={tour.status}
                options={[
                  { label: "Hoạt động", value: 1 },
                  { label: "Tạm ẩn", value: 0 },
                ]}
                onChange={(e) => onInputChange(e.value, "status")}
                className="w-40"
              />
            </div>
          </div>
        </div>
      </Dialog>

      {/* View Detail Dialog */}
      <Dialog
        visible={viewDialog}
        style={{ width: "60rem" }}
        breakpoints={{ "960px": "90vw", "641px": "100vw" }}
        header={
          <div className="text-xl font-bold text-gray-800 flex items-center gap-3">
            <i className="pi pi-eye text-blue-600 bg-blue-50 p-2 rounded-xl" />{" "}
            Chi Tiết Tour
          </div>
        }
        modal
        className="glass-dialog"
        contentClassName="!py-0"
        footer={viewDialogFooter}
        onHide={hideViewDialog}
        maximizable
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 lg:gap-8">
          {/* Sidebar Info */}
          <div className="col-span-1 bg-gray-50 p-6 border-r border-gray-100 dark:border-gray-700 space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {tour.name}
              </h2>
              <Tag
                value={tour.status === 1 ? "Hoạt động" : "Tạm ẩn"}
                severity={tour.status === 1 ? "success" : "warning"}
                rounded
              />
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="text-xs text-gray-500 uppercase font-semibold mb-1">
                  Loại Tour
                </div>
                <div className="font-medium text-gray-700 flex items-center gap-2">
                  <i className="pi pi-tag text-teal-500"></i> {tour.type?.name}
                </div>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="text-xs text-gray-500 uppercase font-semibold mb-1">
                  Thời gian
                </div>
                <div className="font-medium text-gray-700 flex items-center gap-2">
                  <i className="pi pi-clock text-orange-500"></i>{" "}
                  {tour.duration_days} Ngày {tour.duration_nights} Đêm
                </div>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="text-xs text-gray-500 uppercase font-semibold mb-1">
                  Hành trình
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <i className="pi pi-map-marker text-green-500"></i>{" "}
                    {tour.destination_id_start_destination?.name}
                  </div>
                  <div className="w-0.5 h-3 bg-gray-200 ml-2.5"></div>
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <i className="pi pi-flag text-red-500"></i>{" "}
                    {tour.destination_id_end_destination?.name}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="col-span-2 py-6 pr-6">
            <TabView className="custom-tabview">
              <TabPanel header="Hình ảnh" leftIcon="pi pi-images">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {tour.tour_images && tour.tour_images.length > 0 ? (
                    tour.tour_images.map((img, index) => (
                      <div
                        key={index}
                        className="aspect-video rounded-xl overflow-hidden shadow-sm border border-gray-100 relative group cursor-pointer"
                      >
                        <Image
                          src={`http://localhost:3000${img.image_url}`}
                          alt="Tour Image"
                          width="200"
                          preview
                          className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    ))
                  ) : (
                    <div className="col-span-3 text-center py-10 text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                      Không có hình ảnh
                    </div>
                  )}
                </div>
              </TabPanel>
              <TabPanel header="Điểm nổi bật" leftIcon="pi pi-star">
                <div className="prose max-w-none text-gray-600 leading-relaxed whitespace-pre-line bg-orange-50/50 p-6 rounded-xl border border-orange-100">
                  {tour.highlights || "Chưa cập nhật điểm nổi bật"}
                </div>
              </TabPanel>
              <TabPanel header="Mô tả chi tiết" leftIcon="pi pi-align-justify">
                <div className="prose max-w-none text-gray-600 leading-relaxed whitespace-pre-line p-4">
                  {tour.description || "Chưa cập nhật mô tả"}
                </div>
              </TabPanel>
            </TabView>
          </div>
        </div>
      </Dialog>

      <style jsx global>{`
        /* ... (Keep existing styles) ... */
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
        .p-dialog .p-dialog-header {
          border-bottom: 1px solid #f3f4f6;
          padding: 1.5rem;
          background: #fff;
          border-top-left-radius: 1.5rem;
          border-top-right-radius: 1.5rem;
        }
        .p-dialog .p-dialog-content {
          padding: 2rem;
          background: #fff;
        }
        .p-dialog .p-dialog-footer {
          border-top: 1px solid #f3f4f6;
          padding: 1.25rem 1.5rem;
          border-bottom-left-radius: 1.5rem;
          border-bottom-right-radius: 1.5rem;
          background: #fafafa;
        }

        /* Custom TabView */
        .custom-tabview .p-tabview-nav {
          background: transparent;
          border-bottom: 2px solid #f3f4f6;
          margin-bottom: 1.5rem;
        }
        .custom-tabview .p-tabview-nav li .p-tabview-nav-link {
          background: transparent;
          border: none;
          border-bottom: 2px solid transparent;
          color: #6b7280;
          font-weight: 600;
          padding: 1rem 1.5rem;
          transition: all 0.2s;
          margin-bottom: -2px;
        }
        .custom-tabview .p-tabview-nav li.p-highlight .p-tabview-nav-link {
          color: #0d9488;
          border-color: #0d9488;
        }
        .custom-tabview .p-tabview-panels {
          background: transparent;
          padding: 0;
        }
      `}</style>
    </div>
  );
}
