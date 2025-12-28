"use client";
import React, { useState, useRef, useMemo } from "react";
import { useMyVouchers } from "@/hooks/useMyVouchers";
import { ProgressSpinner } from "primereact/progressspinner";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { Tag } from "primereact/tag";
import { Dialog } from "primereact/dialog";
import { TabView, TabPanel } from "primereact/tabview";
import { UserVouchers } from "@/models/UserVouchers";
import { useRouter } from "next/navigation";

export default function MyVouchersPage() {
  const { vouchers, loading, error, loadMyVouchers } = useMyVouchers();
  const toast = useRef<Toast>(null);
  const router = useRouter();
  const [detailDialog, setDetailDialog] = useState(false);
  const [selectedVoucher, setSelectedVoucher] = useState<UserVouchers | null>(
    null
  );

  // Separate vouchers by status
  const activeVouchers = useMemo(() => {
    return vouchers.filter((v) => v.status === "Active" && !v.used_at);
  }, [vouchers]);

  const usedVouchers = useMemo(() => {
    return vouchers.filter((v) => v.used_at !== null);
  }, [vouchers]);

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.current?.show({
      severity: "success",
      summary: "Đã sao chép",
      detail: `Mã ${code} đã được lưu vào bộ nhớ tạm`,
      life: 2000,
    });
  };

  const showDetailDialog = (voucher: UserVouchers) => {
    setSelectedVoucher(voucher);
    setDetailDialog(true);
  };

  const getRemainingDays = (endDate: string) => {
    const now = new Date();
    const end = new Date(endDate);
    const diffTime = end.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const isExpired = (endDate: string) => {
    return new Date(endDate) < new Date();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <ProgressSpinner />
          <p className="mt-4 text-gray-600 font-medium">
            Đang tải voucher của bạn...
          </p>
        </div>
      </div>
    );
  }

  const VoucherCard = ({
    userVoucher,
    isUsed,
  }: {
    userVoucher: UserVouchers;
    isUsed: boolean;
  }) => {
    const voucher = userVoucher.voucher;
    if (!voucher) return null;

    const remainingDays = getRemainingDays(voucher.end_date.toString());
    const expired = isExpired(voucher.end_date.toString());
    const isUrgent = !isUsed && !expired && remainingDays <= 3;

    return (
      <div
        className={`group bg-white rounded-2xl shadow-lg border-2 overflow-hidden transition-all duration-300 flex flex-col relative ${
          isUsed || expired
            ? "border-gray-300 opacity-60 grayscale"
            : "border-gray-100 hover:shadow-2xl hover:scale-[1.02]"
        }`}
      >
        {/* Decorative Top Gradient */}
        <div
          className={`h-3 ${
            isUsed || expired
              ? "bg-gray-400"
              : "bg-linear-to-r from-teal-400 via-blue-500 to-purple-500"
          }`}
        ></div>

        {/* Urgent/Expired Badge */}
        {(isUrgent || expired) && (
          <div className="absolute top-6 right-4 z-10">
            <div
              className={`text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1 ${
                expired ? "bg-red-500" : "bg-orange-500 animate-pulse"
              }`}
            >
              <i
                className={`pi ${expired ? "pi-times-circle" : "pi-clock"}`}
              ></i>
              <span>{expired ? "HẾT HẠN" : "SẮP HẾT HẠN"}</span>
            </div>
          </div>
        )}

        <div className="p-6 flex flex-col flex-1">
          {/* Header */}
          <div className="flex justify-between items-start mb-4">
            <Tag
              value={isUsed ? "Đã sử dụng" : expired ? "Hết hạn" : "Khả dụng"}
              severity={isUsed ? "secondary" : expired ? "danger" : "success"}
              className="px-3 py-1.5 text-xs font-bold rounded-lg shadow-sm"
            />
            <div className="text-right">
              {voucher.discount_type === "Percentage" ? (
                <>
                  <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-red-500 to-pink-500">
                    {Number(voucher.discount_value).toFixed(0)}%
                  </div>
                  <div className="text-xs text-gray-400 font-semibold uppercase mt-1">
                    Giảm giá
                  </div>
                </>
              ) : (
                <>
                  <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-red-500 to-pink-500">
                    {Number(voucher.discount_value).toLocaleString()}đ
                  </div>
                  <div className="text-xs text-gray-400 font-semibold uppercase mt-1">
                    Giảm trực tiếp
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Title & Description */}
          <h3
            className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 min-h-14 group-hover:text-teal-600 transition-colors"
            title={voucher.name}
          >
            {voucher.name}
          </h3>
          <p className="text-gray-600 text-sm mb-6 line-clamp-3 min-h-16 leading-relaxed">
            {voucher.description}
          </p>

          {/* Info Grid */}
          <div className="mt-auto space-y-3">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 text-gray-500">
                <i className="pi pi-calendar text-teal-500"></i>
                <span className="font-medium">
                  HSD: {new Date(voucher.end_date).toLocaleDateString("vi-VN")}
                </span>
              </div>
              {isUsed && userVoucher.used_at && (
                <div className="flex items-center gap-2 justify-end text-gray-500">
                  <i className="pi pi-check-circle text-green-500"></i>
                  <span className="font-medium">
                    Dùng:{" "}
                    {new Date(userVoucher.used_at).toLocaleDateString("vi-VN")}
                  </span>
                </div>
              )}
            </div>

            {/* Code Box */}
            <div
              className={`bg-linear-to-r from-gray-50 to-gray-100 rounded-xl p-4 border-2 border-dashed transition-colors ${
                isUsed || expired
                  ? "border-gray-300"
                  : "border-gray-300 group-hover:border-teal-400"
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-xs text-gray-500 font-semibold mb-1">
                    MÃ GIẢM GIÁ
                  </div>
                  <code className="text-lg font-bold text-gray-800 tracking-widest">
                    {voucher.code}
                  </code>
                </div>
                <Button
                  icon="pi pi-copy"
                  tooltip="Sao chép mã"
                  tooltipOptions={{ position: "top" }}
                  className="p-button-rounded p-button-text text-gray-600 hover:bg-gray-200 hover:text-teal-600 transition-all"
                  onClick={() => copyToClipboard(voucher.code)}
                />
              </div>
            </div>

            {/* Action Button */}
            <Button
              label="Xem chi tiết"
              icon="pi pi-info-circle"
              className="w-full py-3 font-bold rounded-xl shadow-md bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all"
              onClick={() => showDetailDialog(userVoucher)}
            />
          </div>
        </div>

        {/* Decorative Punch Holes */}
        <div className="absolute top-1/2 left-0 w-5 h-10 bg-gray-50 rounded-r-full -translate-y-1/2 -ml-2.5 shadow-inner"></div>
        <div className="absolute top-1/2 right-0 w-5 h-10 bg-gray-50 rounded-l-full -translate-y-1/2 -mr-2.5 shadow-inner"></div>
      </div>
    );
  };

  return (
    <div className="min-h-screen pb-20 font-sans bg-gray-50">
      <Toast ref={toast} />

      {/* Hero Section */}
      <div className="relative bg-linear-to-br from-green-900/95 to-green-900/25 text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-teal-900/90 to-green-900/30 z-10" />
        <img
          src="https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?q=80&w=2070&auto=format&fit=crop"
          alt="My Vouchers"
          className="w-full h-full object-cover absolute inset-0"
        />
        <div className="container mx-auto max-w-6xl relative z-20 text-center">
          <div className="inline-block mb-4 px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full">
            <span className="text-sm font-semibold tracking-wide">
              💳 VÍ VOUCHER CỦA TÔI
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Voucher Của Bạn
          </h1>
          <p className="text-teal-100 text-lg max-w-2xl mx-auto">
            Quản lý và sử dụng các mã giảm giá đã lưu
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 max-w-6xl -mt-10 relative z-20">
        {/* Stats */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold text-teal-600">
                {vouchers.length}
              </div>
              <div className="text-sm text-gray-500 font-medium mt-1">
                Tổng voucher
              </div>
            </div>
            <div className="border-x border-gray-200">
              <div className="text-3xl font-bold text-green-600">
                {activeVouchers.length}
              </div>
              <div className="text-sm text-gray-500 font-medium mt-1">
                Khả dụng
              </div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="text-3xl font-bold text-gray-600">
                {usedVouchers.length}
              </div>
              <div className="text-sm text-gray-500 font-medium mt-1">
                Đã sử dụng
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <TabView>
            <TabPanel
              header={`Khả dụng (${activeVouchers.length})`}
              leftIcon="pi pi-ticket mr-2"
            >
              {activeVouchers.length === 0 ? (
                <div className="p-16 text-center">
                  <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                    <i className="pi pi-ticket text-5xl text-gray-400"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    Chưa có voucher khả dụng
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Hãy khám phá và lưu các voucher hấp dẫn!
                  </p>
                  <Button
                    label="Khám phá voucher"
                    icon="pi pi-search"
                    className="bg-teal-600 border-teal-600"
                    onClick={() => router.push("/pages/vouchers")}
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                  {activeVouchers.map((uv) => (
                    <VoucherCard key={uv.id} userVoucher={uv} isUsed={false} />
                  ))}
                </div>
              )}
            </TabPanel>

            <TabPanel
              header={`Đã sử dụng (${usedVouchers.length})`}
              leftIcon="pi pi-check-circle mr-2"
            >
              {usedVouchers.length === 0 ? (
                <div className="p-16 text-center">
                  <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                    <i className="pi pi-history text-5xl text-gray-400"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    Chưa sử dụng voucher nào
                  </h3>
                  <p className="text-gray-500">
                    Lịch sử sử dụng voucher sẽ hiển thị tại đây
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                  {usedVouchers.map((uv) => (
                    <VoucherCard key={uv.id} userVoucher={uv} isUsed={true} />
                  ))}
                </div>
              )}
            </TabPanel>
          </TabView>
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog
        visible={detailDialog}
        onHide={() => {
          setDetailDialog(false);
          setSelectedVoucher(null);
        }}
        header={
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
              <i className="pi pi-ticket text-xl"></i>
            </div>
            <span className="font-bold text-gray-800 text-lg">
              Chi tiết Voucher
            </span>
          </div>
        }
        style={{ width: "600px", maxHeight: "90vh" }}
      >
        {selectedVoucher && selectedVoucher.voucher && (
          <div className="space-y-6">
            {/* Voucher Info */}
            <div className="bg-linear-to-r from-teal-50 to-blue-50 p-6 rounded-2xl border border-teal-200">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {selectedVoucher.voucher.name}
                  </h3>
                  <Tag
                    value={selectedVoucher.used_at ? "Đã sử dụng" : "Khả dụng"}
                    severity={selectedVoucher.used_at ? "secondary" : "success"}
                    className="px-3 py-1"
                  />
                </div>
                <div className="text-right">
                  {selectedVoucher.voucher.discount_type === "Percentage" ? (
                    <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-red-500 to-pink-500">
                      {Number(selectedVoucher.voucher.discount_value).toFixed(
                        0
                      )}
                      %
                    </div>
                  ) : (
                    <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-red-500 to-pink-500">
                      {Number(
                        selectedVoucher.voucher.discount_value
                      ).toLocaleString()}
                      đ
                    </div>
                  )}
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-teal-100">
                <div className="text-xs text-gray-500 font-semibold mb-2">
                  MÃ VOUCHER
                </div>
                <div className="flex items-center justify-between">
                  <code className="text-2xl font-bold text-teal-700 tracking-widest">
                    {selectedVoucher.voucher.code}
                  </code>
                  <Button
                    icon="pi pi-copy"
                    className="p-button-rounded p-button-text text-teal-600 hover:bg-teal-100"
                    onClick={() =>
                      copyToClipboard(selectedVoucher.voucher.code)
                    }
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
              <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <i className="pi pi-align-left text-blue-600"></i>
                Mô tả
              </h4>
              <p className="text-gray-700 leading-relaxed">
                {selectedVoucher.voucher.description}
              </p>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <i className="pi pi-calendar text-blue-600"></i>
                  <span className="font-semibold text-gray-700 text-sm">
                    Hạn sử dụng
                  </span>
                </div>
                <div className="text-gray-900 font-medium">
                  {new Date(
                    selectedVoucher.voucher.end_date
                  ).toLocaleDateString("vi-VN")}
                </div>
              </div>

              {selectedVoucher.used_at && (
                <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <i className="pi pi-check-circle text-green-600"></i>
                    <span className="font-semibold text-gray-700 text-sm">
                      Đã sử dụng
                    </span>
                  </div>
                  <div className="text-gray-900 font-medium">
                    {new Date(selectedVoucher.used_at).toLocaleDateString(
                      "vi-VN"
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Close Button */}
            <div className="pt-4 border-t border-gray-200">
              <Button
                label="Đóng"
                icon="pi pi-times"
                className="w-full p-button-outlined p-button-secondary"
                onClick={() => setDetailDialog(false)}
              />
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
