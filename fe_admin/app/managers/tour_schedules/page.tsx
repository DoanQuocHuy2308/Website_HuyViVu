"use client";
import React, { useState, useEffect, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { InputTextarea } from "primereact/inputtextarea";
import { Dialog } from "primereact/dialog";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Tag } from "primereact/tag";
import { Image } from "primereact/image";
import { Timeline } from "primereact/timeline";
import { Card } from "primereact/card";
import { classNames } from "primereact/utils";
import { useTours } from "@/hooks/useTours";
import { useTourSchedules } from "@/hooks/useTourSchedules";
import { Tour } from "@/models/Tour";
import { TourSchedules } from "@/models/TourSchedules";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

export default function TourSchedulesPage() {
  useDocumentTitle("Lịch trình Tours");

  const { tours, loading: loadingTours } = useTours();
  const {
    schedules,
    loading: loadingSchedules,
    toast,
    loadSchedules,
    createSchedule,
    updateSchedule,
    deleteSchedule,
    deleteAllSchedules,
  } = useTourSchedules();

  // Master State
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [globalFilter, setGlobalFilter] = useState<string>("");

  // Detail State
  const [scheduleDialog, setScheduleDialog] = useState(false);
  const [schedule, setSchedule] = useState<Partial<TourSchedules>>({});
  const [submitted, setSubmitted] = useState(false);

  const emptySchedule: Partial<TourSchedules> = {
    day_number: 1,
    title: "",
    description: "",
  };

  useEffect(() => {
    if (selectedTour) {
      loadSchedules(selectedTour.id);
    }
  }, [selectedTour]);

  const onTourSelect = (e: any) => {
    setSelectedTour(e.value);
  };

  const openNew = () => {
    // Auto-increment day number based on last schedule
    let nextDay = 1;
    if (schedules.length > 0) {
      nextDay = schedules[schedules.length - 1].day_number + 1;
    }
    setSchedule({ ...emptySchedule, day_number: nextDay });
    setSubmitted(false);
    setScheduleDialog(true);
  };

  const hideDialog = () => {
    setSubmitted(false);
    setScheduleDialog(false);
  };

  const editSchedule = (item: TourSchedules) => {
    setSchedule({ ...item });
    setScheduleDialog(true);
  };

  const saveSchedule = async () => {
    setSubmitted(true);

    if (!schedule.title || !schedule.day_number || !selectedTour) {
      return;
    }

    const payload = {
      ...schedule,
      tour_id: selectedTour.id,
    };

    let success = false;
    if (schedule.id) {
      success = await updateSchedule(schedule.id, selectedTour.id, payload);
    } else {
      success = await createSchedule(selectedTour.id, payload);
    }

    if (success) {
      hideDialog();
    }
  };

  const confirmDeleteSchedule = (id: string) => {
    if (!selectedTour) return;
    confirmDialog({
      message: "Bạn có chắc chắn muốn xóa lịch trình này?",
      header: "Xác nhận xóa",
      icon: "pi pi-info-circle",
      acceptClassName: "p-button-danger",
      accept: () => deleteSchedule(id, selectedTour.id),
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
    });
  };

  const confirmDeleteAll = () => {
    if (!selectedTour) return;
    confirmDialog({
      message: "Bạn có chắc chắn muốn xóa TẤT CẢ lịch trình của tour này?",
      header: "CẢNH BÁO XÓA TẤT CẢ",
      icon: "pi pi-exclamation-triangle",
      acceptClassName: "p-button-danger",
      accept: () => deleteAllSchedules(selectedTour.id),
      acceptLabel: "Xóa Tất Cả",
      rejectLabel: "Hủy",
    });
  };

  const onInputChange = (val: any, name: string) => {
    setSchedule((prev) => ({ ...prev, [name]: val }));
  };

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

  const customizeMarker = (item: TourSchedules) => {
    return (
      <span className="flex w-10 h-10 items-center justify-center rounded-full bg-teal-100 shadow-sm border-2 border-white ring-2 ring-teal-50 text-teal-700 font-bold z-10 relative">
        {item.day_number}
      </span>
    );
  };

  const customizeContent = (item: TourSchedules) => {
    return (
      <Card className="mb-4 shadow-sm border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <h3 className="font-bold text-lg text-gray-800 mb-2">
              {item.title}
            </h3>
            <p className="text-gray-600 text-sm whitespace-pre-wrap leading-relaxed">
              {item.description}
            </p>
          </div>
          <div className="flex flex-col gap-2 shrink-0">
            <Button
              icon="pi pi-pencil"
              rounded
              text
              severity="info"
              className="w-8 h-8 hover:bg-blue-50"
              onClick={() => editSchedule(item)}
            />
            <Button
              icon="pi pi-trash"
              rounded
              text
              severity="danger"
              className="w-8 h-8 hover:bg-red-50"
              onClick={() => confirmDeleteSchedule(item.id)}
            />
          </div>
        </div>
      </Card>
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
        onClick={saveSchedule}
        className="px-6 py-2.5 rounded-xl bg-teal-600 border-none hover:bg-teal-700 shadow-lg shadow-teal-500/20 font-bold"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 animate-fade-in font-sans">
      <Toast ref={toast} />
      <ConfirmDialog />

      <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-2rem)]">
        {/* Left Panel: Tour List */}
        <div className="lg:w-4/12 flex flex-col gap-4">
          <div className="bg-white p-5 rounded-3xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-gray-100 flex-1 flex flex-col overflow-hidden relative">
            <div className="mb-5">
              <h2 className="text-xl font-bold text-gray-800 mb-1">
                Danh sách Tour
              </h2>
              <p className="text-sm text-gray-500 mb-4">
                Chọn tour để xem và sửa lịch trình
              </p>
              <div className="relative">
                <i className="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <InputText
                  placeholder="Tìm kiếm tour..."
                  className="w-full rounded-xl pl-10 border-gray-200 bg-gray-50 focus:bg-white transition-all"
                  onInput={(e) => setGlobalFilter(e.currentTarget.value)}
                />
              </div>
            </div>
            <div className="flex-1 overflow-auto -mx-5 px-5">
              <DataTable
                value={tours}
                selectionMode="single"
                selection={selectedTour}
                onSelectionChange={onTourSelect}
                dataKey="id"
                loading={loadingTours}
                globalFilter={globalFilter}
                className="p-datatable-custom"
                emptyMessage="Không tìm thấy tour nào"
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

        {/* Right Panel: Schedule Timeline */}
        <div className="lg:w-8/12 flex flex-col">
          {selectedTour ? (
            <div className="bg-white p-8 rounded-3xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] border border-gray-100 flex-1 flex flex-col h-full animate-fade-in text-left relative overflow-hidden">
              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b border-gray-100 relative z-10">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
                      <i className="pi pi-map-marker text-xl"></i>
                    </span>
                    Nhật Ký Hành Trình
                  </h2>
                  <p className="text-gray-500 mt-2 font-medium text-sm flex items-center gap-2">
                    Tour:
                    <span className="text-teal-700 font-bold bg-teal-50 px-2 py-0.5 rounded-lg border border-teal-100">
                      {selectedTour.name}
                    </span>
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button
                    label="Xóa tất cả"
                    icon="pi pi-trash"
                    severity="danger"
                    outlined
                    className="rounded-xl px-4 py-2"
                    onClick={confirmDeleteAll}
                    disabled={schedules.length === 0}
                  />
                  <Button
                    label="Thêm Ngày Mới"
                    icon="pi pi-plus"
                    className="bg-teal-600 border-none hover:bg-teal-700 rounded-xl px-5 py-2 shadow-lg shadow-teal-500/20"
                    onClick={openNew}
                  />
                </div>
              </div>

              {/* Timeline */}
              <div className="flex-1 overflow-auto px-4 custom-scrollbar">
                {schedules.length > 0 ? (
                  <Timeline
                    value={schedules}
                    align="alternate"
                    className="customized-timeline"
                    marker={customizeMarker}
                    content={customizeContent}
                  />
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-gray-400">
                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                      <i className="pi pi-list text-4xl text-gray-300"></i>
                    </div>
                    <p className="font-medium text-lg">
                      Chưa có lịch trình nào
                    </p>
                    <p className="text-sm mt-2">
                      Hãy bắt đầu thêm ngày đầu tiên cho tour này
                    </p>
                    <Button
                      label="Thêm Ngay"
                      text
                      className="mt-4 text-teal-600 hover:bg-teal-50"
                      onClick={openNew}
                    />
                  </div>
                )}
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
                lịch trình chi tiết.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Edit/Create Dialog */}
      <Dialog
        visible={scheduleDialog}
        style={{ width: "600px" }}
        breakpoints={{ "960px": "90vw", "641px": "100vw" }}
        header={
          <div className="text-xl font-bold text-gray-800 flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
              <i className="pi pi-pencil text-teal-600 text-lg" />
            </span>
            {schedule.id ? "Cập Nhật Lịch Trình" : "Thêm Lịch Trình Mới"}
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
              htmlFor="day_number"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Ngày số <span className="text-red-500">*</span>
            </label>
            <InputNumber
              id="day_number"
              value={schedule.day_number}
              onValueChange={(e) => onInputChange(e.value, "day_number")}
              min={1}
              className="w-full rounded-xl"
              showButtons
              buttonLayout="horizontal"
              inputClassName="text-center font-bold"
            />
          </div>

          <div className="field">
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Tiêu đề <span className="text-red-500">*</span>
            </label>
            <InputText
              id="title"
              value={schedule.title}
              onChange={(e) => onInputChange(e.target.value, "title")}
              className="w-full rounded-xl"
              placeholder="Ví dụ: TP. HCM - Đà Lạt (Ăn sáng, trưa, tối)"
            />
            {submitted && !schedule.title && (
              <small className="block mt-1 text-red-500 text-xs font-semibold">
                Vui lòng nhập tiêu đề
              </small>
            )}
          </div>

          <div className="field">
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Mô tả chi tiết
            </label>
            <InputTextarea
              id="description"
              value={schedule.description}
              onChange={(e) => onInputChange(e.target.value, "description")}
              className="w-full rounded-xl"
              rows={8}
              placeholder="Chi tiết các hoạt động trong ngày..."
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
}
