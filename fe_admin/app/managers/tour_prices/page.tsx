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
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Tag } from "primereact/tag";
import { Image } from "primereact/image";
import { classNames } from "primereact/utils";
import { format } from "date-fns";
import { vi } from "date-fns/locale";
import { useTours } from "@/hooks/useTours";
import { useTourDepartures } from "@/hooks/useTourDepartures";
import { useTourPrices } from "@/hooks/useTourPrices";
import { Tour } from "@/models/Tour";
import { TourDepartures } from "@/models/TourDepartures";
import { TourPrices } from "@/models/TourPrices";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

export default function TourPricesPage() {
  useDocumentTitle("Giá Tours");

  const { tours, loading: loadingTours } = useTours();
  const {
    departures,
    loading: loadingDepartures,
    loadDepartures,
  } = useTourDepartures();
  const {
    prices,
    loading: loadingPrices,
    toast,
    loadPrices,
    createPrice,
    updatePrice,
    deletePrice,
  } = useTourPrices();

  // Layout State
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [selectedDeparture, setSelectedDeparture] =
    useState<TourDepartures | null>(null);
  const [globalFilter, setGlobalFilter] = useState<string>("");

  // Price Dialog State
  const [priceDialog, setPriceDialog] = useState(false);
  const [price, setPrice] = useState<Partial<TourPrices>>({});
  const [submitted, setSubmitted] = useState(false);

  const emptyPrice: Partial<TourPrices> = {
    customer_type: "Trẻ nhỏ",
    age_from: 0,
    age_to: 10,
    price_type: "Percent", // or 'Fixed'
    value: 50,
    description: "",
  };

  const customerTypes = ["Người lớn", "Thiếu Nhi", "Trẻ nhỏ", "Em bé"];

  const priceTypes = [
    { label: "Phần trăm (%)", value: "Percent" },
    { label: "Cố định (VND)", value: "Fixed" },
  ];

  // Load Departures when Tour changes
  useEffect(() => {
    if (selectedTour) {
      loadDepartures(selectedTour.id);
      setSelectedDeparture(null); // Reset departure selection
      setPriceDialog(false);
    }
  }, [selectedTour]);

  // Load Prices when Departure changes
  useEffect(() => {
    if (selectedDeparture) {
      loadPrices(selectedDeparture.id);
    }
  }, [selectedDeparture]);

  const onTourSelect = (e: any) => setSelectedTour(e.value);
  const onDepartureSelect = (e: any) => setSelectedDeparture(e.value);

  // CRUD Ops
  const openNew = () => {
    setPrice({ ...emptyPrice, departure_id: selectedDeparture?.id });
    setSubmitted(false);
    setPriceDialog(true);
  };

  const hideDialog = () => {
    setSubmitted(false);
    setPriceDialog(false);
  };

  const editPrice = (p: TourPrices) => {
    setPrice({ ...p });
    setPriceDialog(true);
  };

  const savePrice = async () => {
    setSubmitted(true);

    if (!price.customer_type || !selectedDeparture) {
      return;
    }

    const payload = { ...price, departure_id: selectedDeparture.id };

    let success = false;
    if (price.id) {
      success = await updatePrice(price.id, selectedDeparture.id, payload);
    } else {
      success = await createPrice(selectedDeparture.id, payload);
    }

    if (success) hideDialog();
  };

  const confirmDeletePrice = (p: TourPrices) => {
    if (!selectedDeparture) return;
    confirmDialog({
      message: "Bạn có chắc chắn muốn xóa bảng giá này?",
      header: "Xác nhận xóa",
      icon: "pi pi-info-circle",
      acceptClassName: "p-button-danger",
      accept: () => deletePrice(p.id, selectedDeparture.id),
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
    });
  };

  const onInputChange = (val: any, name: string) => {
    setPrice((prev) => ({ ...prev, [name]: val }));
  };

  // Calculate effective price for display
  const calculateEffectivePrice = (rowData: TourPrices) => {
    if (!selectedDeparture) return 0;
    if (rowData.price_type === "Fixed") return rowData.value;
    return (selectedDeparture.adult_price * rowData.value) / 100;
  };

  // Templates
  const tourNameTemplate = (rowData: Tour) => {
    const image =
      rowData.tour_images && rowData.tour_images.length > 0
        ? rowData.tour_images[0].image_url
        : null;
    return (
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden shrink-0 shadow-sm relative">
          {image ? (
            <Image
              src={`http://localhost:3000${image}`}
              alt={rowData.name}
              width="48"
              className="object-cover w-full h-full"
              preview
            />
          ) : (
            <i className="pi pi-image text-gray-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          )}
        </div>
        <div className="min-w-0">
          <div className="font-bold text-gray-800 text-sm truncate">
            {rowData.name}
          </div>
          <div className="text-xs text-gray-500">{rowData.type?.name}</div>
        </div>
      </div>
    );
  };

  const departureDateTemplate = (rowData: TourDepartures) => {
    const d = new Date(rowData.departure_date);
    return (
      <div className="flex flex-col">
        <span className="font-bold text-gray-700 text-sm">
          {format(d, "dd/MM/yyyy")}
        </span>
        <span className="text-xs text-gray-500 capitalize">
          {format(d, "EEEE", { locale: vi })}
        </span>
      </div>
    );
  };

  const priceBodyTemplate = (rowData: TourPrices) => {
    const effective = calculateEffectivePrice(rowData);
    return (
      <div className="flex flex-col items-end">
        <span className="font-bold text-teal-700">
          {new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
          }).format(effective)}
        </span>
        <span className="text-xs text-gray-400">
          {rowData.price_type === "Percent"
            ? `${rowData.value}% giá gốc`
            : "Cố định"}
        </span>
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
        className="px-6 rounded-xl border-gray-300 text-gray-600 hover:bg-gray-50"
      />
      <Button
        label="Lưu"
        icon="pi pi-check"
        onClick={savePrice}
        className="px-6 rounded-xl bg-teal-600 border-none hover:bg-teal-700 font-bold"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 font-sans animate-fade-in">
      <Toast ref={toast} />
      <ConfirmDialog />

      <div className="grid grid-cols-12 gap-6 h-[calc(100vh-2rem)]">
        <div className="col-span-12 lg:col-span-3 flex flex-col bg-white/80 backdrop-blur-md rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20 overflow-hidden group hover:shadow-lg transition-all duration-300">
          <div className="p-5 border-b border-gray-100 bg-linear-to-br from-white to-gray-50">
            <h2 className="font-extrabold text-gray-800 mb-3 flex items-center gap-3 text-lg">
              <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-gray-900 text-white text-sm">
                1
              </span>
              Chọn Tour
            </h2>
            <div className="relative">
              <i className="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <InputText
                placeholder="Tìm tên tour..."
                className="w-full rounded-xl pl-10 py-2.5 text-sm border-gray-200 bg-white shadow-sm focus:ring-2 focus:ring-gray-100 transition-all"
                onInput={(e) => setGlobalFilter(e.currentTarget.value)}
              />
            </div>
          </div>
          <div className="flex-1 overflow-auto p-2">
            <DataTable
              value={tours}
              selectionMode="single"
              selection={selectedTour}
              onSelectionChange={onTourSelect}
              dataKey="id"
              globalFilter={globalFilter}
              loading={loadingTours}
              className="p-datatable-sm border-none"
              emptyMessage={
                <div className="text-center py-8 text-gray-400 text-sm">
                  Không tìm thấy tour
                </div>
              }
              rowClassName={(data) =>
                classNames(
                  "cursor-pointer rounded-xl transition-all duration-200 mb-1 border border-transparent",
                  {
                    "bg-teal-50 border-teal-200 shadow-sm":
                      selectedTour?.id === data.id,
                    "hover:bg-gray-50": selectedTour?.id !== data.id,
                  }
                )
              }
            >
              <Column body={tourNameTemplate} />
            </DataTable>
          </div>
        </div>
        <div
          className={classNames(
            "col-span-12 lg:col-span-3 flex flex-col bg-white/80 backdrop-blur-md rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20 overflow-hidden transition-all duration-500",
            {
              "opacity-60 grayscale blur-[1px] pointer-events-none scale-[0.98]":
                !selectedTour,
            }
          )}
        >
          <div className="p-5 border-b border-gray-100 bg-linear-to-br from-white to-gray-50">
            <h2 className="font-extrabold text-gray-800 mb-1 flex items-center gap-3 text-lg">
              <span
                className={classNames(
                  "flex items-center justify-center w-8 h-8 rounded-xl text-sm font-bold transition-colors",
                  {
                    "bg-teal-600 text-white shadow-lg shadow-teal-500/30":
                      selectedTour,
                    "bg-gray-200 text-gray-500": !selectedTour,
                  }
                )}
              >
                2
              </span>
              Chọn Ngày Đi
            </h2>
            <p className="text-xs text-gray-500 ml-11 font-medium truncate max-w-[200px]">
              {selectedTour ? selectedTour.name : "Đang chờ chọn tour..."}
            </p>
          </div>
          <div className="flex-1 overflow-auto p-2">
            {!selectedTour ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-300 gap-3 pb-10">
                <i className="pi pi-arrow-left text-2xl animate-bounce-x"></i>
                <span className="text-sm font-medium">
                  Vui lòng chọn Tour trước
                </span>
              </div>
            ) : (
              <DataTable
                value={departures}
                selectionMode="single"
                selection={selectedDeparture}
                onSelectionChange={onDepartureSelect}
                dataKey="id"
                loading={loadingDepartures}
                className="p-datatable-sm"
                emptyMessage={
                  <div className="flex flex-col items-center justify-center py-8 text-gray-400 gap-2">
                    <i className="pi pi-calendar-times text-2xl opacity-50"></i>
                    <span className="text-sm">Chưa có lịch khởi hành</span>
                  </div>
                }
                rowClassName={(data) =>
                  classNames(
                    "cursor-pointer rounded-xl transition-all duration-200 mb-1 border border-transparent",
                    {
                      "bg-teal-50 border-teal-200 shadow-sm":
                        selectedDeparture?.id === data.id,
                      "hover:bg-gray-50": selectedDeparture?.id !== data.id,
                    }
                  )
                }
              >
                <Column
                  body={departureDateTemplate}
                  header="Ngày khởi hành"
                  headerClassName="text-xs uppercase text-gray-400 font-bold bg-transparent"
                />
                <Column
                  field="adult_price"
                  header="Giá gốc"
                  headerClassName="text-xs uppercase text-gray-400 font-bold bg-transparent text-right"
                  body={(d) =>
                    new Intl.NumberFormat("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    }).format(d.adult_price)
                  }
                  className="text-right font-bold text-gray-600 text-sm"
                />
              </DataTable>
            )}
          </div>
        </div>
        <div
          className={classNames(
            "col-span-12 lg:col-span-6 flex flex-col bg-white/90 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-teal-100/50 overflow-hidden transition-all duration-500 relative",
            {
              "opacity-60 grayscale blur-[1px] pointer-events-none scale-[0.98]":
                !selectedDeparture,
            }
          )}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-bl from-teal-50 to-transparent rounded-bl-full opacity-60 pointer-events-none" />

          <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
            <div>
              <h2 className="text-xl font-extrabold text-gray-800 flex items-center gap-3">
                <span
                  className={classNames(
                    "flex items-center justify-center w-8 h-8 rounded-xl text-sm font-bold transition-colors",
                    {
                      "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30":
                        selectedDeparture,
                      "bg-gray-200 text-gray-500": !selectedDeparture,
                    }
                  )}
                >
                  3
                </span>
                Quản Lý Giá Bán
              </h2>
              {selectedDeparture ? (
                <div className="flex items-center gap-2 mt-2 ml-11 text-sm text-gray-600">
                  <span className="font-medium">Giá người lớn (Gốc):</span>
                  <span className="font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-lg border border-teal-100 shadow-sm">
                    {new Intl.NumberFormat("vi-VN", {
                      style: "currency",
                      currency: "VND",
                    }).format(selectedDeparture.adult_price)}
                  </span>
                </div>
              ) : (
                <p className="text-xs text-gray-500 ml-11 font-medium mt-1">
                  Vui lòng chọn lịch khởi hành...
                </p>
              )}
            </div>
            <Button
              label="Thêm Quy Định Giá"
              icon="pi pi-plus"
              className="bg-indigo-600 border-none hover:bg-indigo-700 rounded-xl px-5 py-2.5 font-bold shadow-lg shadow-indigo-500/20 transition-all hover:scale-105 active:scale-95"
              onClick={openNew}
            />
          </div>

          <div className="flex-1 overflow-auto p-4 relative z-10">
            {!selectedDeparture ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-300 gap-4 pb-20">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-2">
                  <i className="pi pi-tags text-4xl text-gray-200"></i>
                </div>
                <p className="font-medium text-gray-400">
                  Chưa có thông tin để hiển thị
                </p>
              </div>
            ) : (
              <DataTable
                value={prices}
                loading={loadingPrices}
                className="p-datatable-lg"
                emptyMessage={
                  <div className="flex flex-col items-center justify-center py-16 text-gray-400 gap-3">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center">
                      <i className="pi pi-dollar text-3xl opacity-30 text-gray-400"></i>
                    </div>
                    <span className="font-medium">
                      Chưa có quy định giá bổ sung nào
                    </span>
                    <p className="text-xs max-w-xs text-center text-gray-400">
                      Hãy thêm quy định giá cho Trẻ em, Em bé hoặc Người cao
                      tuổi nếu có thay đổi so với giá gốc.
                    </p>
                    <Button
                      label="Thêm Ngay"
                      text
                      className="text-indigo-600 font-bold hover:bg-indigo-50 mt-2"
                      onClick={openNew}
                    />
                  </div>
                }
                rowClassName={() =>
                  "hover:bg-gray-50 transition-colors border-b border-gray-50"
                }
              >
                <Column
                  field="customer_type"
                  header="ĐỐI TƯỢNG"
                  headerClassName="text-xs font-bold text-gray-500 bg-gray-50/50 uppercase tracking-wider py-4 pl-6"
                  body={(d) => (
                    <div className="pl-2">
                      <Tag
                        value={d.customer_type}
                        className="bg-indigo-50 text-indigo-700 border border-indigo-100 font-bold px-3"
                        rounded
                      />
                    </div>
                  )}
                />
                <Column
                  header="ĐỘ TUỔI"
                  headerClassName="text-xs font-bold text-gray-500 bg-gray-50/50 uppercase tracking-wider py-4"
                  body={(d) => (
                    <div className="flex items-center gap-2">
                      <i className="pi pi-user text-gray-400 text-xs"></i>
                      <span className="text-gray-700 font-semibold text-sm">
                        {d.age_from} - {d.age_to}{" "}
                        <span className="text-xs font-normal text-gray-500">
                          tuổi
                        </span>
                      </span>
                    </div>
                  )}
                />
                <Column
                  field="description"
                  header="MÔ TẢ"
                  headerClassName="text-xs font-bold text-gray-500 bg-gray-50/50 uppercase tracking-wider py-4"
                  className="text-sm text-gray-500 max-w-[150px] truncate font-medium"
                />
                <Column
                  header="GIÁ TRỊ TÍNH"
                  headerClassName="text-xs font-bold text-gray-500 bg-gray-50/50 uppercase tracking-wider py-4 text-right pr-6"
                  body={priceBodyTemplate}
                  alignHeader="right"
                  className="text-right pr-4"
                />
                <Column
                  body={(d) => (
                    <div className="flex gap-1 justify-end pr-2">
                      <Button
                        icon="pi pi-pencil"
                        rounded
                        text
                        severity="info"
                        className="hover:bg-blue-50 w-8 h-8 text-blue-600"
                        onClick={() => editPrice(d)}
                      />
                      <Button
                        icon="pi pi-trash"
                        rounded
                        text
                        severity="danger"
                        className="hover:bg-red-50 w-8 h-8 text-red-600"
                        onClick={() => confirmDeletePrice(d)}
                      />
                    </div>
                  )}
                  header="THAO TÁC"
                  headerClassName="text-xs font-bold text-gray-500 bg-gray-50/50 uppercase tracking-wider py-4 text-center"
                  alignHeader="center"
                  className="text-center w-[100px]"
                />
              </DataTable>
            )}
          </div>
        </div>
      </div>

      {/* Dialog */}
      <Dialog
        visible={priceDialog}
        style={{ width: "450px" }}
        header="Cấu hình giá chi tiết"
        modal
        className="glass-dialog p-fluid"
        footer={dialogFooter}
        onHide={hideDialog}
      >
        <div className="flex flex-col gap-4 pt-4">
          <div className="field">
            <label className="font-medium text-gray-700 mb-1 block">
              Đối tượng khách
            </label>
            <Dropdown
              value={price.customer_type}
              options={customerTypes}
              onChange={(e) => onInputChange(e.value, "customer_type")}
              placeholder="Chọn đối tượng"
              className="w-full rounded-xl"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="field">
              <label className="font-medium text-gray-700 mb-1 block">
                Tuổi từ
              </label>
              <InputNumber
                value={price.age_from}
                onValueChange={(e) => onInputChange(e.value, "age_from")}
                min={0}
                className="w-full rounded-xl"
                showButtons
                buttonLayout="horizontal"
                inputClassName="text-center font-bold"
              />
            </div>
            <div className="field">
              <label className="font-medium text-gray-700 mb-1 block">
                Tuổi đến
              </label>
              <InputNumber
                value={price.age_to}
                onValueChange={(e) => onInputChange(e.value, "age_to")}
                min={0}
                className="w-full rounded-xl"
                showButtons
                buttonLayout="horizontal"
                inputClassName="text-center font-bold"
              />
            </div>
          </div>

          <div className="field">
            <label className="font-medium text-gray-700 mb-1 block">
              Kiểu giá
            </label>
            <Dropdown
              value={price.price_type}
              options={priceTypes}
              onChange={(e) => onInputChange(e.value, "price_type")}
              className="w-full rounded-xl"
            />
          </div>

          <div className="field">
            <label className="font-medium text-gray-700 mb-1 block">
              {price.price_type === "Percent"
                ? "Phần trăm (%)"
                : "Giá trị (VND)"}
            </label>
            <InputNumber
              value={price.value}
              onValueChange={(e) => onInputChange(e.value, "value")}
              mode={price.price_type === "Fixed" ? "currency" : "decimal"}
              currency="VND"
              locale="vi-VN"
              suffix={price.price_type === "Percent" ? "%" : ""}
              className="w-full rounded-xl"
              inputClassName="text-center font-bold text-teal-700 text-lg"
            />
            {price.price_type === "Percent" && selectedDeparture && (
              <small className="block mt-2 text-right text-teal-600 font-medium bg-teal-50 p-2 rounded-lg">
                ={" "}
                {new Intl.NumberFormat("vi-VN", {
                  style: "currency",
                  currency: "VND",
                }).format(
                  (selectedDeparture.adult_price * (price.value || 0)) / 100
                )}
              </small>
            )}
          </div>

          <div className="field">
            <label className="font-medium text-gray-700 mb-1 block">
              Mô tả thêm
            </label>
            <InputText
              value={price.description || ""}
              onChange={(e) => onInputChange(e.target.value, "description")}
              className="w-full rounded-xl"
              placeholder="VD: Cao dưới 1m3..."
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
}
