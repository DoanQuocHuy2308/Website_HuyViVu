"use client";
import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Dialog } from "primereact/dialog";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Image } from "primereact/image";
import { classNames } from "primereact/utils";
import { useTours } from "@/hooks/useTours";
import { useTourNotes } from "@/hooks/useTourNotes";
import { Tour } from "@/models/Tour";
import { TourNotes } from "@/models/TourNotes";
import { API_URL } from "@/models/url";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

export default function TourNotesPage() {
  useDocumentTitle("Ghi chú Tours");

  const { tours, loading: loadingTours } = useTours();
  const {
    notes,
    loading: loadingNotes,
    toast,
    loadNotes,
    createNote,
    updateNote,
    deleteNote,
    deleteAllNotes,
  } = useTourNotes();

  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [noteDialog, setNoteDialog] = useState(false);
  const [note, setNote] = useState<Partial<TourNotes>>({});
  const [submitted, setSubmitted] = useState(false);

  const emptyNote: Partial<TourNotes> = {
    note: "",
  };

  useEffect(() => {
    if (selectedTour) {
      loadNotes(selectedTour.id);
    }
  }, [selectedTour]);

  const onTourSelect = (e: any) => setSelectedTour(e.value);

  const openNew = () => {
    setNote(emptyNote);
    setSubmitted(false);
    setNoteDialog(true);
  };

  const hideDialog = () => {
    setSubmitted(false);
    setNoteDialog(false);
  };

  const editNote = (n: TourNotes) => {
    setNote({ ...n });
    setNoteDialog(true);
  };

  const saveNote = async () => {
    setSubmitted(true);

    if (!note.note?.trim() || !selectedTour) {
      return;
    }

    let success = false;
    if (note.id) {
      success = await updateNote(note.id, selectedTour.id, note);
    } else {
      success = await createNote(selectedTour.id, note);
    }

    if (success) {
      hideDialog();
      setNote(emptyNote);
    }
  };

  const confirmDeleteNote = (n: TourNotes) => {
    if (!selectedTour) return;
    confirmDialog({
      message: "Bạn có chắc chắn muốn xóa ghi chú này?",
      header: "Xác nhận xóa",
      icon: "pi pi-exclamation-triangle",
      acceptClassName: "p-button-danger",
      accept: () => deleteNote(n.id, selectedTour.id),
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
    });
  };

  const confirmDeleteAll = () => {
    if (!selectedTour) return;
    confirmDialog({
      message: "CẢNH BÁO: Hành động này sẽ xóa TẤT CẢ ghi chú của tour này!",
      header: "XÓA TẤT CẢ GHI CHÚ",
      icon: "pi pi-exclamation-triangle",
      acceptClassName: "p-button-danger",
      accept: () => deleteAllNotes(selectedTour.id),
      acceptLabel: "Xóa Hết",
      rejectLabel: "Hủy",
    });
  };

  const onInputChange = (val: string, name: string) => {
    setNote((prev) => ({ ...prev, [name]: val }));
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
              src={API_URL + image}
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
          <div className="font-bold text-gray-800 text-sm truncate">
            {rowData.name}
          </div>
          <div className="text-xs text-gray-500">{rowData.type?.name}</div>
        </div>
      </div>
    );
  };

  const dialogFooter = (
    <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
      <Button
        label="Hủy"
        icon="pi pi-times"
        outlined
        onClick={hideDialog}
        className="px-6 rounded-xl border-gray-300 text-gray-600 hover:bg-gray-50"
      />
      <Button
        label="Lưu"
        icon="pi pi-check"
        onClick={saveNote}
        className="px-6 rounded-xl bg-cyan-600 border-none hover:bg-cyan-700 font-bold"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 font-sans animate-fade-in">
      <Toast ref={toast} />
      <ConfirmDialog />

      <Dialog
        visible={noteDialog}
        style={{ width: "500px" }}
        header={note.id ? "Chỉnh sửa ghi chú" : "Thêm ghi chú mới"}
        modal
        className="glass-dialog p-fluid"
        footer={dialogFooter}
        onHide={hideDialog}
      >
        <div className="flex flex-col gap-4 pt-4">
          <div className="field">
            <label className="font-medium text-gray-700 mb-2 block">
              Nội dung ghi chú <span className="text-red-500">*</span>
            </label>
            <InputTextarea
              value={note.note || ""}
              onChange={(e) => onInputChange(e.target.value, "note")}
              rows={6}
              className={classNames("w-full rounded-xl border-2", {
                "border-red-300": submitted && !note.note?.trim(),
              })}
              placeholder="Nhập nội dung ghi chú cho tour..."
            />
            {submitted && !note.note?.trim() && (
              <small className="text-red-500 mt-1 block">
                Vui lòng nhập nội dung ghi chú
              </small>
            )}
          </div>
        </div>
      </Dialog>

      <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-2rem)]">
        {/* Left Panel: Tour List */}
        <div className="lg:w-4/12 flex flex-col gap-4">
          <div className="bg-white/80 backdrop-blur-md p-5 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20 flex-1 flex flex-col overflow-hidden">
            <div className="mb-5">
              <h2 className="text-xl font-extrabold text-gray-800 mb-1">
                Ghi Chú Tour
              </h2>
              <p className="text-sm text-gray-500 mb-4">
                Chọn tour để quản lý ghi chú quan trọng
              </p>
              <div className="relative group">
                <div className="absolute inset-0 bg-linear-to-r from-cyan-400 to-blue-400 rounded-2xl opacity-0 group-focus-within:opacity-20 blur transition-opacity duration-300"></div>
                <i className="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-cyan-600 transition-colors z-10" />
                <InputText
                  placeholder="Tìm kiếm tour..."
                  className="w-full rounded-2xl pl-11 pr-4 py-3 border-2 border-gray-200 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md focus:shadow-lg focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100 transition-all duration-300 relative z-10 font-medium text-gray-700 placeholder:text-gray-400"
                  onInput={(e) => setGlobalFilter(e.currentTarget.value)}
                />
              </div>
            </div>
            <div className="flex-1 overflow-auto -mx-2 px-2">
              <DataTable
                value={tours}
                selectionMode="single"
                selection={selectedTour}
                onSelectionChange={onTourSelect}
                dataKey="id"
                loading={loadingTours}
                globalFilter={globalFilter}
                className="p-datatable-custom border-none"
                emptyMessage="Không tìm thấy tour nào"
                rowClassName={(data) =>
                  classNames(
                    "cursor-pointer rounded-xl transition-all duration-200 mb-2 border border-transparent",
                    {
                      "bg-cyan-50 border-cyan-200 shadow-sm transform scale-[0.99]":
                        selectedTour?.id === data.id,
                      "hover:bg-gray-50 hover:pl-2":
                        selectedTour?.id !== data.id,
                    }
                  )
                }
              >
                <Column body={tourNameTemplate} />
              </DataTable>
            </div>
          </div>
        </div>

        {/* Right Panel: Notes */}
        <div className="lg:w-8/12 flex flex-col">
          {selectedTour ? (
            <div className="bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white/50 flex-1 flex flex-col h-full animate-fade-in relative overflow-hidden">
              {/* Background Decoration */}
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-cyan-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
              <div className="absolute bottom-20 left-20 w-60 h-60 bg-blue-50 rounded-full blur-2xl opacity-50 pointer-events-none"></div>

              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-gray-100 relative z-10">
                <div>
                  <h2 className="text-2xl font-extrabold text-gray-800 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-cyan-100 text-cyan-600 flex items-center justify-center shadow-sm">
                      <i className="pi pi-book text-xl"></i>
                    </span>
                    Ghi Chú Quan Trọng
                  </h2>
                  <p className="text-gray-500 mt-2 font-medium text-sm flex items-center gap-2">
                    Tour:
                    <span className="text-cyan-700 font-bold bg-cyan-50 px-2 py-0.5 rounded-lg border border-cyan-100">
                      {selectedTour.name}
                    </span>
                    <span className="text-gray-400">•</span>
                    <span>{notes.length} ghi chú</span>
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    label="Xóa Tất Cả"
                    icon="pi pi-trash"
                    severity="danger"
                    outlined
                    className="rounded-xl"
                    onClick={confirmDeleteAll}
                    disabled={notes.length === 0}
                  />
                  <Button
                    label="Thêm Ghi Chú"
                    icon="pi pi-plus"
                    className="bg-cyan-600 border-none hover:bg-cyan-700 rounded-xl shadow-lg shadow-cyan-500/20"
                    onClick={openNew}
                  />
                </div>
              </div>

              {/* Notes List */}
              <div className="flex-1 overflow-auto custom-scrollbar relative z-10">
                {loadingNotes ? (
                  <div className="flex items-center justify-center h-40">
                    <i className="pi pi-spin pi-spinner text-3xl text-cyan-500"></i>
                  </div>
                ) : notes.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
                    {notes.map((n, index) => (
                      <div
                        key={n.id}
                        className="bg-white border-2 border-cyan-100 rounded-2xl p-5 hover:shadow-lg hover:border-cyan-200 transition-all duration-300 group relative overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-50 rounded-bl-full opacity-50"></div>

                        <div className="flex items-start justify-between gap-3 mb-3 relative z-10">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center shrink-0">
                              <span className="text-cyan-700 font-bold text-sm">
                                {index + 1}
                              </span>
                            </div>
                            <span className="text-xs text-gray-500 font-medium">
                              Ghi chú #{index + 1}
                            </span>
                          </div>
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button
                              icon="pi pi-pencil"
                              rounded
                              text
                              severity="info"
                              className="w-8 h-8 hover:bg-blue-50"
                              onClick={() => editNote(n)}
                              tooltip="Chỉnh sửa"
                            />
                            <Button
                              icon="pi pi-trash"
                              rounded
                              text
                              severity="danger"
                              className="w-8 h-8 hover:bg-red-50"
                              onClick={() => confirmDeleteNote(n)}
                              tooltip="Xóa"
                            />
                          </div>
                        </div>

                        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap relative z-10">
                          {n.note}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-4 pb-20">
                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-2">
                      <i className="pi pi-book text-4xl text-gray-200"></i>
                    </div>
                    <p className="font-medium text-gray-500">
                      Chưa có ghi chú nào cho tour này
                    </p>
                    <p className="text-sm text-gray-400 max-w-xs text-center">
                      Thêm ghi chú quan trọng về tour để dễ dàng quản lý và theo
                      dõi
                    </p>
                    <Button
                      label="Thêm Ghi Chú Đầu Tiên"
                      icon="pi pi-plus"
                      className="mt-4 bg-cyan-600 border-none hover:bg-cyan-700 rounded-xl"
                      onClick={openNew}
                    />
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20 flex-1 flex flex-col items-center justify-center text-center text-gray-400 h-full animate-fade-in gap-4">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center shadow-inner">
                <i className="pi pi-book text-4xl text-gray-300"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-700 mb-2">
                  Quản Lý Ghi Chú
                </h3>
                <p className="max-w-xs text-gray-500 leading-relaxed mx-auto text-sm">
                  Vui lòng chọn một tour từ danh sách bên trái để xem và quản lý
                  ghi chú
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
