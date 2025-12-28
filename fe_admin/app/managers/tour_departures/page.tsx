"use client";
import React, { useState, useEffect, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Dropdown } from "primereact/dropdown";
import { Dialog } from "primereact/dialog";
import { Calendar } from "primereact/calendar";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Tag } from "primereact/tag";
import { FloatLabel } from "primereact/floatlabel";
import { classNames } from "primereact/utils";
import { Image } from "primereact/image";
import { MultiSelect } from "primereact/multiselect";
import { useTours } from "@/hooks/useTours";
import { useTourDepartures } from "@/hooks/useTourDepartures";
import { useTourTypes } from "@/hooks/useTourTypes";
import { Tour } from "@/models/Tour";
import { TourDepartures } from "@/models/TourDepartures";
import { format, isWithinInterval } from "date-fns";
import { vi } from "date-fns/locale";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

export default function TourDeparturesPage() {
  useDocumentTitle("Khởi hành Tours");

  const { tours, loading: loadingTours } = useTours();
  const { tourTypes } = useTourTypes();
  const {
    departures,
    loading: loadingDepartures,
    toast,
    loadDepartures,
    createDeparture,
    updateDeparture,
    deleteDeparture,
    deleteAllDepartures,
  } = useTourDepartures();

  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [selectedTypes, setSelectedTypes] = useState<any[]>([]);

  const [departureDialog, setDepartureDialog] = useState(false);
  const [viewDialog, setViewDialog] = useState(false);
  const [departure, setDeparture] = useState<Partial<TourDepartures>>({});
  const [submitted, setSubmitted] = useState(false);
  const [date, setDate] = useState<Date | null>(null);

  const [statusFilter, setStatusFilter] = useState<string[] | null>(null);
  const [dateRange, setDateRange] = useState<(Date | null)[] | null>(null);
  const [departureSearch, setDepartureSearch] = useState("");

  const emptyDeparture: Partial<TourDepartures> = {
    total_seats: 50,
    available_seats: 50,
    adult_price: 0,
    status: "Open",
    notes: "",
  };

  useEffect(() => {
    if (selectedTour) {
      loadDepartures(selectedTour.id);
    }
  }, [selectedTour]);

  const onTourSelect = (e: any) => {
    setSelectedTour(e.value);
    setStatusFilter(null);
    setDateRange(null);
    setDepartureSearch("");
  };

  const openNew = () => {
    setDeparture({ ...emptyDeparture, tour_id: selectedTour?.id });
    setDate(null);
    setSubmitted(false);
    setDepartureDialog(true);
  };

  const hideDialog = () => {
    setSubmitted(false);
    setDepartureDialog(false);
  };

  const hideViewDialog = () => {
    setViewDialog(false);
  };

  const editDeparture = (d: TourDepartures) => {
    setDeparture({ ...d });
    setDate(new Date(d.departure_date));
    setDepartureDialog(true);
  };

  const viewDeparture = (d: TourDepartures) => {
    setDeparture({ ...d });
    setViewDialog(true);
  };

  const saveDeparture = async () => {
    setSubmitted(true);

    if (
      !date ||
      !departure.total_seats ||
      !departure.adult_price ||
      !selectedTour
    ) {
      return;
    }

    const payload = {
      ...departure,
      departure_date: format(date, "yyyy-MM-dd HH:mm:ss"),
      tour_id: selectedTour.id,
    };

    let success = false;
    if (departure.id) {
      success = await updateDeparture(departure.id, selectedTour.id, payload);
    } else {
      success = await createDeparture(selectedTour.id, payload);
    }

    if (success) {
      hideDialog();
    }
  };

  const confirmDeleteDeparture = (d: TourDepartures) => {
    if (!selectedTour) return;
    confirmDialog({
      message: "Bạn có chắc chắn muốn xóa lịch này?",
      header: "Xác nhận xóa",
      icon: "pi pi-info-circle",
      acceptClassName: "p-button-danger",
      accept: () => deleteDeparture(d.id, selectedTour.id),
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
    });
  };

  const confirmDeleteAll = () => {
    if (!selectedTour) return;
    confirmDialog({
      message:
        "Hành động này sẽ xóa TẤT CẢ lịch khởi hành của tour này. Bạn có chắc không?",
      header: "CẢNH BÁO XÓA TẤT CẢ",
      icon: "pi pi-exclamation-triangle",
      acceptClassName: "p-button-danger",
      accept: () => deleteAllDepartures(selectedTour.id),
      acceptLabel: "Xóa Tất Cả",
      rejectLabel: "Hủy",
    });
  };

  const onInputChange = (val: any, name: string) => {
    setDeparture((prev) => ({ ...prev, [name]: val }));
  };

  // --- Filtering Logic ---

  const filteredTours = tours.filter((tour) => {
    if (selectedTypes.length > 0) {
      return selectedTypes.some((t) => t.id === tour.type_id);
    }
    return true;
  });

  const filteredDepartures = departures.filter((d) => {
    if (statusFilter && statusFilter.length > 0) {
      if (!statusFilter.includes(d.status)) return false;
    }
    if (dateRange && dateRange[0] && dateRange[1]) {
      const dDate = new Date(d.departure_date);
      if (
        !isWithinInterval(dDate, { start: dateRange[0], end: dateRange[1] })
      ) {
        return false;
      }
    }
    if (departureSearch) {
      const searchTerm = departureSearch.toLowerCase();
      const noteMatch = d.notes?.toLowerCase().includes(searchTerm);
      return noteMatch;
    }

    return true;
  });

  // --- Templates ---

  const tourNameTemplate = (rowData: Tour) => {
    const image =
      rowData.tour_images && rowData.tour_images.length > 0
        ? rowData.tour_images[0].image_url
        : null;
    return (
      <div className="flex items-center gap-3">
        <div className="w-14 h-14 rounded-xl bg-gray-100 overflow-hidden shrink-0 shadow-sm border border-gray-100 relative group">
          {image ? (
            <Image
              src={`http://localhost:3000${image}`}
              alt={rowData.name}
              width="56"
              className="object-cover w-full h-full transform transition-transform group-hover:scale-110"
              preview
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-50">
              <i className="pi pi-image text-xl" />
            </div>
          )}
        </div>
        <div>
          <span className="font-bold text-gray-800 text-sm line-clamp-2 leading-snug group-hover:text-teal-600 transition-colors">
            {rowData.name}
          </span>
          <Tag
            value={rowData.type?.name}
            severity="info"
            className="mt-1 text-[10px] px-2 py-0.5 bg-indigo-50 text-indigo-600 border border-indigo-100"
          />
        </div>
      </div>
    );
  };

  const statusFilterTemplate = (options: any) => {
    return (
      <MultiSelect
        value={options.value}
        options={["Open", "Closed", "Sold Out"]}
        onChange={(e) => options.filterApplyCallback(e.value)}
        itemTemplate={(item) => (
          <Tag
            value={
              item === "Open"
                ? "Đang nhận khách"
                : item === "Closed"
                ? "Đã đóng"
                : "Hết chỗ"
            }
            severity={
              item === "Open"
                ? "success"
                : item === "Closed"
                ? "danger"
                : "warning"
            }
          />
        )}
        placeholder="Chọn trạng thái"
        className="p-column-filter"
        maxSelectedLabels={1}
      />
    );
  };

  const priceBodyTemplate = (rowData: TourDepartures) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(rowData.adult_price);
  };

  const dateBodyTemplate = (rowData: TourDepartures) => {
    const d = new Date(rowData.departure_date);
    return (
      <div className="flex flex-col">
        <span className="font-bold text-gray-700">
          {format(d, "dd/MM/yyyy")}
        </span>
        <span className="text-xs text-gray-500 capitalize">
          {format(d, "EEEE", { locale: vi })}
        </span>
      </div>
    );
  };

  const statusBodyTemplate = (rowData: TourDepartures) => {
    let severity: "success" | "warning" | "danger" | "info" | null = "info";
    let value = rowData.status;

    if (rowData.status === "Open") {
      severity = "success";
      value = "Đang nhận khách";
    } else if (rowData.status === "Closed") {
      severity = "danger";
      value = "Đã đóng";
    } else if (rowData.status === "Sold Out") {
      severity = "warning";
      value = "Hết chỗ";
    }

    return (
      <Tag
        value={value}
        severity={severity}
        rounded
        className="text-xs font-bold px-3 py-1"
      />
    );
  };

  const actionBodyTemplate = (rowData: TourDepartures) => {
    return (
      <div className="flex gap-1 justify-center">
        <Button
          icon="pi pi-eye"
          rounded
          text
          severity="secondary"
          className="w-8 h-8 hover:bg-gray-100 text-gray-500"
          tooltip="Xem chi tiết"
          tooltipOptions={{ position: "top" }}
          onClick={() => viewDeparture(rowData)}
        />
        <Button
          icon="pi pi-pencil"
          rounded
          text
          severity="info"
          className="w-8 h-8 hover:bg-blue-50 text-blue-600"
          tooltip="Chỉnh sửa"
          tooltipOptions={{ position: "top" }}
          onClick={() => editDeparture(rowData)}
        />
        <Button
          icon="pi pi-trash"
          rounded
          text
          severity="danger"
          className="w-8 h-8 hover:bg-red-50 text-red-600"
          tooltip="Xóa"
          tooltipOptions={{ position: "top" }}
          onClick={() => confirmDeleteDeparture(rowData)}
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
        className="px-6 py-2.5 rounded-xl border-gray-300 text-gray-600 hover:bg-gray-50 font-medium"
      />
      <Button
        label="Lưu Thay Đổi"
        icon="pi pi-check"
        onClick={saveDeparture}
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
    <div className="min-h-screen bg-gray-50/50 p-4 animate-fade-in font-sans">
      <Toast ref={toast} />
      <ConfirmDialog />

      <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-2rem)]">
        {/* Left Panel: Tour List (Master) */}
        <div className="lg:w-4/12 flex flex-col gap-4">
          <div className="bg-white p-5 rounded-3xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-gray-100 flex-1 flex flex-col overflow-hidden relative">
            <div className="mb-4 space-y-3">
              <h2 className="text-xl font-bold text-gray-800 mb-1">
                Danh sách Tour
              </h2>
              <div className="relative">
                <i className="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <InputText
                  placeholder="Tìm tên tour..."
                  className="w-full rounded-xl pl-10 border-gray-200 bg-gray-50 focus:bg-white transition-all"
                  onInput={(e) => setGlobalFilter(e.currentTarget.value)}
                />
              </div>
              <MultiSelect
                value={selectedTypes}
                options={tourTypes}
                onChange={(e) => setSelectedTypes(e.value)}
                optionLabel="name"
                placeholder="Lọc theo loại tour"
                display="chip"
                className="w-full rounded-xl border-gray-200"
                pt={{
                  label: { className: "text-sm" },
                }}
              />
            </div>

            <div className="flex-1 overflow-auto -mx-5 px-5">
              <DataTable
                value={filteredTours}
                selectionMode="single"
                selection={selectedTour}
                onSelectionChange={onTourSelect}
                dataKey="id"
                loading={loadingTours}
                globalFilter={globalFilter}
                className="p-datatable-custom"
                emptyMessage="Không tìm thấy tour phù hợp"
                rowClassName={(data) =>
                  classNames(
                    "hover:bg-teal-50/50 transition-colors cursor-pointer border-b border-gray-50 last:border-none",
                    {
                      "bg-teal-50 border-l-4 border-teal-500 shadow-inner":
                        selectedTour?.id === data.id,
                    }
                  )
                }
              >
                <Column body={tourNameTemplate} />
              </DataTable>
            </div>
          </div>
        </div>

        {/* Right Panel: Departures (Detail) */}
        <div className="lg:w-8/12 flex flex-col">
          {selectedTour ? (
            <div className="bg-white p-6 rounded-3xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-gray-100 flex-1 flex flex-col h-full animate-fade-in text-left relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-teal-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

              {/* Header Info */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 pb-4 border-b border-gray-100 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden shadow-sm shrink-0">
                    {selectedTour.tour_images &&
                    selectedTour.tour_images.length > 0 ? (
                      <img
                        src={`http://localhost:3000${selectedTour.tour_images[0].image_url}`}
                        className="w-full h-full object-cover"
                        alt="Tour"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-teal-600 font-bold bg-teal-50">
                        IMG
                      </div>
                    )}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800 leading-tight line-clamp-1">
                      {selectedTour.name}
                    </h2>
                    <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                      <i className="pi pi-calendar text-teal-600"></i>
                      <span>Quản lý lịch khởi hành</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    label="Thêm Mới"
                    icon="pi pi-plus"
                    className="bg-teal-600 border-none hover:bg-teal-700 rounded-xl px-4 py-2 shadow-lg shadow-teal-500/20 text-sm font-bold"
                    onClick={openNew}
                  />
                  <Button
                    icon="pi pi-trash"
                    severity="danger"
                    outlined
                    className="rounded-xl"
                    tooltip="Xóa tất cả lịch"
                    onClick={confirmDeleteAll}
                    disabled={departures.length === 0}
                  />
                </div>
              </div>

              {/* Advanced Filter Toolbar */}
              <div className="bg-gray-50/80 p-3 rounded-2xl border border-gray-200/60 mb-4 flex flex-col md:flex-row gap-3 items-center relative z-10 backdrop-blur-sm">
                <div className="flex-1 w-full md:w-auto p-input-icon-left">
                  <i className="pi pi-search text-gray-400" />
                  <InputText
                    placeholder="Tìm trong ghi chú..."
                    className="w-full rounded-xl border-none shadow-none bg-white focus:ring-2 focus:ring-teal-100"
                    value={departureSearch}
                    onChange={(e) => setDepartureSearch(e.target.value)}
                  />
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                  <MultiSelect
                    value={statusFilter}
                    options={["Open", "Closed", "Sold Out"]}
                    onChange={(e) => setStatusFilter(e.value)}
                    placeholder="Trạng thái"
                    className="w-full md:w-40 rounded-xl border-none shadow-none bg-white"
                    display="chip"
                    maxSelectedLabels={1}
                    itemTemplate={(option) => {
                      const severity =
                        option === "Open"
                          ? "success"
                          : option === "Closed"
                          ? "danger"
                          : "warning";
                      return (
                        <Tag
                          value={option}
                          severity={severity}
                          rounded
                          style={{ fontSize: "10px" }}
                        />
                      );
                    }}
                  />
                  <Calendar
                    value={dateRange}
                    onChange={(e) => setDateRange(e.value as any)}
                    selectionMode="range"
                    readOnlyInput
                    hideOnRangeSelection
                    placeholder="Chọn khoảng ngày"
                    className="w-full md:w-48 rounded-xl border-none shadow-none [&>input]:bg-white [&>input]:border-none"
                    showIcon
                  />
                  {(statusFilter || dateRange || departureSearch) && (
                    <Button
                      icon="pi pi-filter-slash"
                      rounded
                      text
                      severity="secondary"
                      tooltip="Xóa bộ lọc"
                      onClick={() => {
                        setStatusFilter(null);
                        setDateRange(null);
                        setDepartureSearch("");
                      }}
                    />
                  )}
                </div>
              </div>

              <div className="flex-1 overflow-auto rounded-xl border border-gray-100 shadow-sm relative z-0">
                <DataTable
                  value={filteredDepartures}
                  loading={loadingDepartures}
                  emptyMessage={
                    <div className="py-10 text-center text-gray-400 flex flex-col items-center">
                      <i className="pi pi-calendar-times text-4xl mb-3 opacity-50"></i>
                      <span>Không tìm thấy lịch khởi hành phù hợp</span>
                    </div>
                  }
                  className="p-datatable-lg"
                  rowClassName={() =>
                    "hover:bg-gray-50 transition-colors border-b border-gray-50"
                  }
                >
                  <Column
                    field="departure_date"
                    header="NGÀY ĐI"
                    body={dateBodyTemplate}
                    sortable
                    style={{ minWidth: "140px" }}
                  />
                  <Column
                    field="available_seats"
                    header="TRỐNG/TỔNG"
                    body={(d: TourDepartures) => (
                      <div className="flex items-center gap-1">
                        <span className="font-bold text-teal-600">
                          {d.available_seats}
                        </span>
                        <span className="text-gray-400">/</span>
                        <span className="text-gray-600 text-sm">
                          {d.total_seats}
                        </span>
                      </div>
                    )}
                    sortable
                    className="text-center"
                  />
                  <Column
                    field="adult_price"
                    header="GIÁ VÉ"
                    body={priceBodyTemplate}
                    sortable
                    className="font-bold text-gray-800"
                    style={{ minWidth: "120px" }}
                  />
                  <Column
                    field="status"
                    header="TRẠNG THÁI"
                    body={statusBodyTemplate}
                    sortable
                    style={{ minWidth: "120px" }}
                  />
                  <Column
                    body={actionBodyTemplate}
                    header="THAO TÁC"
                    style={{ width: "120px", textAlign: "center" }}
                  />
                </DataTable>
              </div>
              <div className="mt-2 text-xs text-gray-400 text-right">
                Hiển thị {filteredDepartures.length} / {departures.length} lịch
              </div>
            </div>
          ) : (
            <div className="bg-white p-10 rounded-3xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-gray-100 flex-1 flex flex-col items-center justify-center text-center text-gray-400 h-full animate-fade-in">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <i className="pi pi-map text-4xl text-gray-300"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">
                Chưa chọn Tour
              </h3>
              <p className="max-w-xs text-gray-500 leading-relaxed">
                Vui lòng chọn một tour từ danh sách bên trái để xem và quản lý
                lịch khởi hành chi tiết.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Edit/Create Dialog */}
      <Dialog
        visible={departureDialog}
        style={{ width: "500px" }}
        breakpoints={{ "960px": "90vw", "641px": "100vw" }}
        header={
          <div className="text-xl font-bold text-gray-800 flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
              <i className="pi pi-pencil text-teal-600 text-lg" />
            </span>
            {departure.id ? "Cập Nhật Lịch" : "Thêm Lịch Mới"}
          </div>
        }
        modal
        footer={dialogFooter}
        onHide={hideDialog}
        className="p-fluid glass-dialog"
        contentClassName="!py-6"
      >
        <div className="flex flex-col gap-6">
          <div className="field">
            <label
              htmlFor="date"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Ngày khởi hành <span className="text-red-500">*</span>
            </label>
            <Calendar
              id="date"
              value={date}
              onChange={(e) => setDate(e.value as Date)}
              dateFormat="dd/mm/yy"
              showIcon
              className="w-full rounded-xl"
              minDate={new Date()}
              placeholder="Chọn ngày đi"
            />
            {submitted && !date && (
              <small className="block mt-1 text-red-500 text-xs font-semibold">
                Vui lòng chọn ngày
              </small>
            )}
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="field">
              <label
                htmlFor="total"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Tổng số chỗ
              </label>
              <InputNumber
                id="total"
                value={departure.total_seats}
                onValueChange={(e) => onInputChange(e.value, "total_seats")}
                min={0}
                className="w-full rounded-xl"
                showButtons
                buttonLayout="horizontal"
                inputClassName="text-center font-bold"
              />
            </div>
            <div className="field">
              <label
                htmlFor="available"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Còn trống
              </label>
              <InputNumber
                id="available"
                value={departure.available_seats}
                onValueChange={(e) => {
                  const val = e.value;
                  onInputChange(val, "available_seats");
                  if (val === 0) {
                    onInputChange("Sold Out", "status");
                  } else if (
                    val &&
                    val > 0 &&
                    departure.status === "Sold Out"
                  ) {
                    onInputChange("Open", "status");
                  }
                }}
                min={0}
                max={departure.total_seats}
                className="w-full rounded-xl"
                showButtons
                buttonLayout="horizontal"
                inputClassName="text-center font-bold text-teal-600"
              />
            </div>
          </div>

          <div className="field">
            <label
              htmlFor="price"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Giá vé (Người lớn) <span className="text-red-500">*</span>
            </label>
            <InputNumber
              id="price"
              value={departure.adult_price}
              onValueChange={(e) => onInputChange(e.value, "adult_price")}
              mode="currency"
              currency="VND"
              locale="vi-VN"
              className="w-full rounded-xl"
              inputClassName="font-bold text-lg"
            />
            {submitted && !departure.adult_price && (
              <small className="block mt-1 text-red-500 text-xs font-semibold">
                Vui lòng nhập giá vé
              </small>
            )}
          </div>

          <div className="field">
            <label
              htmlFor="status"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Trạng thái
            </label>
            <Dropdown
              id="status"
              value={departure.status}
              options={["Open", "Closed", "Sold Out"]}
              onChange={(e) => onInputChange(e.value, "status")}
              className="w-full rounded-xl"
              itemTemplate={(option) => {
                const severity =
                  option === "Open"
                    ? "success"
                    : option === "Closed"
                    ? "danger"
                    : "warning";
                const label =
                  option === "Open"
                    ? "Đang nhận khách"
                    : option === "Closed"
                    ? "Đã đóng"
                    : "Hết chỗ";
                return <Tag value={label} severity={severity} rounded />;
              }}
              valueTemplate={(option) => {
                if (!option) return <span>Chọn trạng thái</span>;
                const severity =
                  option === "Open"
                    ? "success"
                    : option === "Closed"
                    ? "danger"
                    : "warning";
                const label =
                  option === "Open"
                    ? "Đang nhận khách"
                    : option === "Closed"
                    ? "Đã đóng"
                    : "Hết chỗ";
                return <Tag value={label} severity={severity} rounded />;
              }}
            />
          </div>

          <div className="field">
            <label
              htmlFor="notes"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Ghi chú thêm
            </label>
            <InputText
              id="notes"
              value={departure.notes || ""}
              onChange={(e) => onInputChange(e.target.value, "notes")}
              className="w-full rounded-xl"
              placeholder="Ví dụ: Giảm giá nhóm > 5 người..."
            />
          </div>
        </div>
      </Dialog>

      {/* View Details Dialog */}
      <Dialog
        visible={viewDialog}
        style={{ width: "600px" }}
        breakpoints={{ "960px": "90vw", "641px": "100vw" }}
        header={
          <div className="text-xl font-bold text-gray-800 flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
              <i className="pi pi-eye text-blue-600 text-lg" />
            </span>
            Chi Tiết Lịch Trình & Tour
          </div>
        }
        modal
        footer={viewDialogFooter}
        onHide={hideViewDialog}
        className="glass-dialog"
        contentClassName="!py-0"
      >
        <div className="flex flex-col gap-6 py-6">
          {/* Tour Info Section */}
          {selectedTour && (
            <div className="bg-gray-50/80 p-5 rounded-2xl border border-gray-100 flex gap-4 items-start">
              <div className="w-24 h-24 mobile:w-20 mobile:h-20 rounded-xl overflow-hidden shrink-0 shadow-sm border border-gray-200">
                {selectedTour.tour_images &&
                selectedTour.tour_images.length > 0 ? (
                  <Image
                    src={`http://localhost:3000${selectedTour.tour_images[0].image_url}`}
                    alt={selectedTour.name}
                    width="96"
                    className="object-cover w-full h-full"
                    preview
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                    <i className="pi pi-image text-2xl" />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-gray-800 line-clamp-2 leading-snug mb-2">
                  {selectedTour.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  <Tag
                    value={selectedTour.type?.name}
                    className="bg-white text-gray-600 border border-gray-200"
                    rounded
                  />
                  <Tag
                    icon="pi pi-clock"
                    value={`${selectedTour.duration_days}N${selectedTour.duration_nights}Đ`}
                    className="bg-white text-gray-600 border border-gray-200"
                    rounded
                  />
                </div>
              </div>
            </div>
          )}

          <div className="bg-teal-50 p-4 rounded-2xl flex items-center gap-4 border border-teal-100">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-teal-600 font-bold text-lg">
              {departure.departure_date &&
                format(new Date(departure.departure_date), "dd")}
            </div>
            <div>
              <div className="text-xs text-teal-600 font-semibold uppercase tracking-wider">
                Ngày Khởi Hành
              </div>
              <div className="text-gray-800 font-bold text-lg capitalize">
                {departure.departure_date &&
                  format(new Date(departure.departure_date), "EEEE, MM/yyyy", {
                    locale: vi,
                  })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <div className="text-xs text-gray-500 font-semibold uppercase mb-1">
                Tổng Chỗ
              </div>
              <div className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <i className="pi pi-users text-gray-400"></i>
                {departure.total_seats}
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-green-100 shadow-[0_4px_15px_-3px_rgba(0,0,0,0.05)]">
              <div className="text-xs text-green-600 font-semibold uppercase mb-1">
                Còn Trống
              </div>
              <div className="text-2xl font-bold text-green-600 flex items-center gap-2">
                <i className="pi pi-check-circle"></i>
                {departure.available_seats}
              </div>
            </div>
          </div>

          <div className="border-t border-b border-gray-100 py-4 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-500 font-medium">
                Giá vé người lớn
              </span>
              <span className="text-xl font-bold text-teal-700">
                {departure.adult_price &&
                  new Intl.NumberFormat("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  }).format(departure.adult_price)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500 font-medium">Trạng thái</span>
              <span>
                {departure.status &&
                  statusBodyTemplate(departure as TourDepartures)}
              </span>
            </div>
          </div>

          {departure.notes && (
            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100">
              <div className="text-xs text-amber-700 font-bold uppercase mb-2 flex items-center gap-2">
                <i className="pi pi-info-circle"></i> Ghi Chú
              </div>
              <p className="text-amber-900 text-sm leading-relaxed">
                {departure.notes}
              </p>
            </div>
          )}
        </div>
      </Dialog>
    </div>
  );
}
