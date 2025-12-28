"use client";
import React, { useState, useRef } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { classNames } from "primereact/utils";
import { useRegions } from "@/hooks/useRegions";
import { Regions } from "@/models/Regions";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

export default function RegionsPage() {
  useDocumentTitle("Quản lý Khu vực");

  const { regions, loading, toast, createRegion, updateRegion, deleteRegion } =
    useRegions();
  const [regionDialog, setRegionDialog] = useState(false);
  const [region, setRegion] = useState<Partial<Regions>>({});
  const [submitted, setSubmitted] = useState(false);
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const dt = useRef<DataTable<Regions[]>>(null);

  const openNew = () => {
    setRegion({});
    setSubmitted(false);
    setRegionDialog(true);
  };

  const hideDialog = () => {
    setSubmitted(false);
    setRegionDialog(false);
  };

  const saveRegion = async () => {
    setSubmitted(true);

    if (region.name) {
      let success = false;
      if (region.id) {
        success = await updateRegion(region.id, region);
      } else {
        success = await createRegion(region);
      }

      if (success) {
        setRegionDialog(false);
        setRegion({});
      }
    }
  };

  const editRegion = (region: Regions) => {
    setRegion({ ...region });
    setRegionDialog(true);
  };

  const confirmDeleteRegion = (region: Regions) => {
    confirmDialog({
      message: "Bạn có chắc chắn muốn xóa vùng miền này?",
      header: "Xác nhận xóa",
      icon: "pi pi-info-circle",
      defaultFocus: "reject",
      acceptClassName: "p-button-danger",
      accept: () => deleteRegion(region.id),
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
    });
  };

  const onInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    name: string
  ) => {
    const val = (e.target && e.target.value) || "";
    setRegion((prev) => ({ ...prev, [name]: val }));
  };

  const header = (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight flex items-center gap-2">
          Quản Lý Vùng Miền
          <span className="text-sm font-normal text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
            {regions.length}
          </span>
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Quản lý danh sách các khu vực du lịch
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

  const nameBodyTemplate = (rowData: Regions) => {
    return (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 font-bold text-lg border border-teal-100 shadow-sm">
          {rowData.name.charAt(0).toUpperCase()}
        </div>
        <span className="font-bold text-gray-700 block">{rowData.name}</span>
      </div>
    );
  };

  const descriptionBodyTemplate = (rowData: Regions) => {
    return (
      <span className="text-gray-600 line-clamp-2 leading-relaxed text-sm">
        {rowData.description || (
          <span className="italic text-gray-400">Chưa có mô tả</span>
        )}
      </span>
    );
  };

  const actionBodyTemplate = (rowData: Regions) => {
    return (
      <div className="flex gap-2 justify-end">
        <Button
          icon="pi pi-pencil"
          rounded
          text
          severity="info"
          className="w-8 h-8 hover:bg-blue-50 text-blue-600"
          onClick={() => editRegion(rowData)}
          tooltip="Chỉnh sửa"
        />
        <Button
          icon="pi pi-trash"
          rounded
          text
          severity="danger"
          className="w-8 h-8 hover:bg-red-50 text-red-600"
          onClick={() => confirmDeleteRegion(rowData)}
          tooltip="Xóa vùng miền"
        />
      </div>
    );
  };

  const regionDialogFooter = (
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
        onClick={saveRegion}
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
            <i className="pi pi-map text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Tổng vùng miền</p>
            <h3 className="text-2xl font-bold text-gray-800">
              {regions.length}
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-4 hover:transform hover:-translate-y-1 transition-transform duration-300">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
            <i className="pi pi-book text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Có mô tả</p>
            <h3 className="text-2xl font-bold text-gray-800">
              {regions.filter((r) => r.description).length}
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center gap-4 hover:transform hover:-translate-y-1 transition-transform duration-300">
          <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600">
            <i className="pi pi-calendar text-2xl"></i>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">
              Cập nhật gần nhất
            </p>
            <h3 className="text-xl font-bold text-gray-800">Hôm nay</h3>
          </div>
        </div>
      </div>

      <div className="card bg-white rounded-3xl border border-gray-100 shadow-[0_4px_25px_rgba(0,0,0,0.05)] p-6 overflow-hidden">
        <DataTable
          ref={dt}
          value={regions}
          loading={loading}
          dataKey="id"
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25]}
          header={header}
          className="p-datatable-custom"
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
          currentPageReportTemplate="Hiển thị {first} đến {last} của {totalRecords} vùng miền"
          globalFilter={globalFilter}
          emptyMessage={
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <i className="pi pi-map text-5xl mb-4 opacity-20"></i>
              <span className="text-gray-500">
                Không tìm thấy vùng miền nào.
              </span>
            </div>
          }
          rowClassName={() => `hover:bg-gray-50 transition-colors group`}
        >
          <Column
            field="name"
            header="Tên vùng miền"
            sortable
            body={nameBodyTemplate}
            style={{ minWidth: "250px" }}
          ></Column>
          <Column
            field="description"
            header="Mô tả"
            sortable
            body={descriptionBodyTemplate}
            style={{ minWidth: "300px" }}
          ></Column>
          <Column
            body={actionBodyTemplate}
            exportable={false}
            style={{ minWidth: "100px" }}
          ></Column>
        </DataTable>
      </div>

      <Dialog
        visible={regionDialog}
        style={{ width: "32rem" }}
        breakpoints={{ "960px": "75vw", "641px": "90vw" }}
        header={
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                region.id
                  ? "bg-blue-50 text-blue-600"
                  : "bg-teal-50 text-teal-600"
              }`}
            >
              <i
                className={`pi ${region.id ? "pi-pencil" : "pi-plus"} text-lg`}
              ></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                {region.id ? "Cập Nhật Vùng Miền" : "Thêm Mới Vùng Miền"}
              </h3>
              <p className="text-xs text-gray-500 font-normal">
                Thông tin chi tiết về khu vực du lịch
              </p>
            </div>
          </div>
        }
        modal
        className="p-fluid glass-dialog"
        contentClassName="!py-6"
        footer={regionDialogFooter}
        onHide={hideDialog}
      >
        <div className="flex flex-col gap-5">
          <div className="field">
            <label
              htmlFor="name"
              className="font-semibold mb-2 block text-gray-700 text-sm"
            >
              Tên vùng miền <span className="text-red-500">*</span>
            </label>
            <span className="p-input-icon-left w-full">
              <i className="pi pi-tag text-gray-400 z-10" />
              <InputText
                id="name"
                value={region.name || ""}
                onChange={(e) => onInputChange(e, "name")}
                required
                autoFocus
                className={classNames(
                  "w-full pl-10 rounded-xl border-gray-300 hover:border-teal-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all",
                  { "p-invalid bg-red-50": submitted && !region.name }
                )}
                placeholder="Nhập tên vùng miền..."
              />
            </span>
            {submitted && !region.name && (
              <small className="p-error block mt-1 text-red-500">
                Tên vùng miền là bắt buộc.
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
              value={region.description || ""}
              onChange={(e) => onInputChange(e, "description")}
              required
              rows={4}
              cols={20}
              className="w-full rounded-xl border-gray-300 hover:border-teal-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all"
              autoResize
              placeholder="Nhập mô tả chi tiết..."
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
