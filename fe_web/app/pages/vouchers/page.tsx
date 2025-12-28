"use client";
import React, { useRef, useMemo, useState } from "react";
import { useVouchers } from "@/hooks/useVouchers";
import { ProgressSpinner } from "primereact/progressspinner";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { useMyVouchers } from "@/hooks/useMyVouchers";
import { Tag } from "primereact/tag";
import { Dialog } from "primereact/dialog";
import { Vouchers } from "@/models/Vouchers";

export default function VoucherPage() {
  const { vouchers, loading, error } = useVouchers();
  const toast = useRef<Toast>(null);
  const { saveVoucher, vouchers: myVouchers, loadMyVouchers } = useMyVouchers();
  const [detailDialog, setDetailDialog] = useState(false);
  const [selectedVoucher, setSelectedVoucher] = useState<Vouchers | null>(null);

  // Filter and validate vouchers
  const activeVouchers = useMemo(() => {
    if (!vouchers) return [];

    const now = new Date();
    return vouchers.filter((voucher) => {
      // Only show Active vouchers
      if (voucher.status !== "Active") return false;

      // Check if within valid date range
      const startDate = new Date(voucher.start_date);
      const endDate = new Date(voucher.end_date);
      if (now < startDate || now > endDate) return false;

      // Show all vouchers including sold out ones
      return true;
    });
  }, [vouchers]);

  // Check if voucher is sold out
  const isSoldOut = (voucher: Vouchers) => {
    return voucher.used_count >= voucher.total_count;
  };

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.current?.show({
      severity: "success",
      summary: "Đã sao chép",
      detail: `Mã ${code} đã được lưu vào bộ nhớ tạm`,
      life: 2000,
    });
  };

  const handleSaveVoucher = async (voucher: Vouchers) => {
    try {
      await saveVoucher(voucher.id);
      await loadMyVouchers(); // Refresh saved vouchers list
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã lưu voucher vào ví của bạn",
        life: 3000,
      });
    } catch (err: any) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: err.message || "Không thể lưu voucher",
        life: 3000,
      });
    }
  };

  // Check if a voucher is already saved
  const isVoucherSaved = (voucherId: string) => {
    return myVouchers.some((mv) => mv.voucher_id === voucherId);
  };

  const showDetailDialog = (voucher: Vouchers) => {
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-teal-50 via-blue-50 to-purple-50">
        <div className="text-center">
          <ProgressSpinner />
          <p className="mt-4 text-gray-600 font-medium">Đang tải voucher...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 font-sans">
      <Toast ref={toast} />

      {/* Hero Section */}
      <div className="relative bg-linear-to-br from-green-900/95 to-green-900/25 text-white py-24 px-4 overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 bg-linear-to-r from-teal-900/90 to-green-900/30 z-10" />
        <img
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop"
          alt="Destinations Hero"
          className="w-full h-full object-cover absolute inset-0"
        />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto max-w-6xl relative z-10 text-center">
          <div className="inline-block mb-6 px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full">
            <span className="text-sm font-semibold tracking-wide">
              🎉 KHUYẾN MÃI ĐẶC BIỆT
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
            Săn Voucher Siêu Hời
          </h1>
          <p className="text-teal-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Tổng hợp các mã giảm giá, voucher du lịch hấp dẫn nhất.
            <br className="hidden md:block" />
            Tiết kiệm ngay hàng triệu đồng cho chuyến đi của bạn!
          </p>
          <div className="mt-8 flex items-center justify-center gap-4 text-sm">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <i className="pi pi-check-circle"></i>
              <span>Miễn phí lưu</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <i className="pi pi-bolt"></i>
              <span>Áp dụng ngay</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <i className="pi pi-shield"></i>
              <span>Bảo mật 100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Vouchers Grid */}
      <div className="container mx-auto px-4 max-w-6xl -mt-16 relative z-20">
        {/* Stats Bar */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold text-teal-600">
                {activeVouchers.length}
              </div>
              <div className="text-sm text-gray-500 font-medium mt-1">
                Voucher khả dụng
              </div>
            </div>
            <div className="border-x border-gray-200">
              <div className="text-3xl font-bold text-blue-600">
                {activeVouchers.reduce(
                  (sum, v) => sum + (v.total_count - v.used_count),
                  0
                )}
              </div>
              <div className="text-sm text-gray-500 font-medium mt-1">
                Lượt sử dụng còn lại
              </div>
            </div>
            <div className="border-r border-gray-200">
              <div className="text-3xl font-bold text-purple-600">
                {Math.max(
                  ...activeVouchers
                    .filter((v) => v.discount_type === "Percentage")
                    .map((v) => Number(v.discount_value) || 0),
                  0
                )}
                %
              </div>
              <div className="text-sm text-gray-500 font-medium mt-1">
                Giảm % tối đa
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">
                {Math.max(
                  ...activeVouchers
                    .filter((v) => v.discount_type === "Fixed")
                    .map((v) => Number(v.discount_value) || 0),
                  0
                ).toLocaleString()}
                đ
              </div>
              <div className="text-sm text-gray-500 font-medium mt-1">
                Tiền giảm sâu nhất
              </div>
            </div>
          </div>
        </div>

        {activeVouchers.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-xl p-16 text-center border border-gray-100">
            <div className="w-24 h-24 mx-auto mb-6 bg-linear-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
              <i className="pi pi-ticket text-5xl text-gray-400"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Chưa có voucher khả dụng
            </h3>
            <p className="text-gray-500 max-w-md mx-auto">
              Hiện tại chưa có mã giảm giá nào đang hoạt động. Vui lòng quay lại
              sau!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeVouchers.map((voucher) => {
              const remainingDays = getRemainingDays(
                voucher.end_date.toString()
              );
              const remainingCount = voucher.total_count - voucher.used_count;
              const soldOut = isSoldOut(voucher);
              const isUrgent =
                !soldOut && (remainingDays <= 3 || remainingCount <= 10);
              const isSaved = isVoucherSaved(voucher.id);

              return (
                <div
                  key={voucher.id}
                  className={`group bg-white rounded-2xl shadow-lg border-2 overflow-hidden transition-all duration-300 flex flex-col relative ${
                    soldOut
                      ? "border-gray-300 opacity-60 grayscale"
                      : "border-gray-100 hover:shadow-2xl hover:scale-[1.02]"
                  }`}
                >
                  {/* Decorative Top Gradient */}
                  <div
                    className={`h-3 ${
                      soldOut
                        ? "bg-gray-400"
                        : "bg-linear-to-r from-teal-400 via-blue-500 to-purple-500"
                    }`}
                  ></div>

                  {/* Urgent Badge */}
                  {isUrgent && (
                    <div className="absolute top-6 right-4 z-10">
                      <div className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse flex items-center gap-1">
                        <i className="pi pi-bolt"></i>
                        <span>SẮP HẾT</span>
                      </div>
                    </div>
                  )}

                  <div className="p-6 flex flex-col flex-1">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                      <Tag
                        value={soldOut ? "Đã hết" : "Đang hoạt động"}
                        severity={soldOut ? "danger" : "success"}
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
                            HSD:{" "}
                            {new Date(voucher.end_date).toLocaleDateString(
                              "vi-VN"
                            )}
                          </span>
                        </div>
                        <div
                          className={`flex items-center gap-2 justify-end ${
                            isUrgent
                              ? "text-red-500 font-bold"
                              : "text-gray-500"
                          }`}
                        >
                          <i className="pi pi-ticket"></i>
                          <span className="font-medium">
                            Còn {remainingCount} lượt
                          </span>
                        </div>
                      </div>

                      {/* Code Box */}
                      <div
                        className={`bg-linear-to-r from-gray-50 to-gray-100 rounded-xl p-4 border-2 border-dashed transition-colors ${
                          isSaved
                            ? "border-green-300 bg-green-50/50"
                            : "border-gray-300 group-hover:border-teal-400"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="text-xs text-gray-500 font-semibold mb-1">
                              MÃ GIẢM GIÁ
                            </div>
                            <code
                              className={`text-lg font-bold tracking-widest ${
                                isSaved ? "text-green-700" : "text-gray-800"
                              }`}
                            >
                              {voucher.code}
                            </code>
                          </div>
                          <Button
                            icon="pi pi-copy"
                            tooltip={isSaved ? "Đã lưu voucher" : "Sao chép mã"}
                            tooltipOptions={{ position: "top" }}
                            className={`p-button-rounded p-button-text transition-all ${
                              isSaved
                                ? "text-gray-400 cursor-not-allowed"
                                : "text-gray-600 hover:bg-gray-200 hover:text-teal-600"
                            }`}
                            onClick={() =>
                              !isSaved && copyToClipboard(voucher.code)
                            }
                            disabled={isSaved}
                          />
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          label="Chi tiết"
                          icon="pi pi-info-circle"
                          className="py-3 font-bold rounded-xl shadow-md bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all"
                          onClick={() => showDetailDialog(voucher)}
                          disabled={soldOut}
                        />
                        <Button
                          label={
                            soldOut ? "Đã hết" : isSaved ? "Đã lưu" : "Lưu"
                          }
                          icon={
                            soldOut
                              ? "pi pi-times-circle"
                              : isSaved
                              ? "pi pi-check"
                              : "pi pi-wallet"
                          }
                          className={`py-3 font-bold rounded-xl shadow-lg transition-all transform ${
                            soldOut
                              ? "bg-gray-400 border-none cursor-not-allowed"
                              : isSaved
                              ? "bg-linear-to-r from-green-500 to-emerald-500 border-none cursor-default"
                              : "bg-linear-to-r from-teal-500 to-blue-500 border-none hover:from-teal-600 hover:to-blue-600 hover:shadow-xl hover:scale-[1.02]"
                          }`}
                          onClick={() =>
                            !isSaved && !soldOut && handleSaveVoucher(voucher)
                          }
                          disabled={isSaved || soldOut}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Decorative Punch Holes */}
                  <div className="absolute top-1/2 left-0 w-5 h-10 bg-linear-to-br from-teal-50 via-blue-50 to-purple-50 rounded-r-full -translate-y-1/2 -ml-2.5 shadow-inner"></div>
                  <div className="absolute top-1/2 right-0 w-5 h-10 bg-linear-to-br from-teal-50 via-blue-50 to-purple-50 rounded-l-full -translate-y-1/2 -mr-2.5 shadow-inner"></div>
                </div>
              );
            })}
          </div>
        )}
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
            <div>
              <span className="font-bold text-gray-800 text-lg block">
                Chi tiết Voucher
              </span>
            </div>
          </div>
        }
        style={{ width: "600px", maxHeight: "90vh" }}
        className="custom-dialog"
      >
        {selectedVoucher && (
          <div className="space-y-6">
            {/* Voucher Name & Discount */}
            <div className="bg-linear-to-r from-teal-50 to-blue-50 p-6 rounded-2xl border border-teal-200">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {selectedVoucher.name}
                  </h3>
                  <Tag
                    value="Đang hoạt động"
                    severity="success"
                    className="px-3 py-1"
                  />
                </div>
                <div className="text-right">
                  {selectedVoucher.discount_type === "Percentage" ? (
                    <div className="text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-red-500 to-pink-500">
                      {Number(selectedVoucher.discount_value).toFixed(0)}%
                    </div>
                  ) : (
                    <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-red-500 to-pink-500">
                      {Number(selectedVoucher.discount_value).toLocaleString()}đ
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
                    {selectedVoucher.code}
                  </code>
                  <Button
                    icon="pi pi-copy"
                    className="p-button-rounded p-button-text text-teal-600 hover:bg-teal-100"
                    onClick={() => copyToClipboard(selectedVoucher.code)}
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
                {selectedVoucher.description}
              </p>
            </div>

            {/* Validity & Usage */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <i className="pi pi-calendar text-blue-600"></i>
                  <span className="font-semibold text-gray-700 text-sm">
                    Thời gian áp dụng
                  </span>
                </div>
                <div className="text-gray-900 font-medium">
                  {new Date(selectedVoucher.start_date).toLocaleDateString(
                    "vi-VN"
                  )}
                </div>
                <div className="text-xs text-gray-500 my-1">đến</div>
                <div className="text-gray-900 font-medium">
                  {new Date(selectedVoucher.end_date).toLocaleDateString(
                    "vi-VN"
                  )}
                </div>
              </div>

              <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
                <div className="flex items-center gap-2 mb-2">
                  <i className="pi pi-ticket text-purple-600"></i>
                  <span className="font-semibold text-gray-700 text-sm">
                    Lượt sử dụng
                  </span>
                </div>
                <div className="text-3xl font-bold text-purple-600">
                  {selectedVoucher.total_count - selectedVoucher.used_count}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Còn lại / {selectedVoucher.total_count} tổng
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <Button
                label="Đóng"
                icon="pi pi-times"
                className="flex-1 p-button-outlined p-button-secondary"
                onClick={() => setDetailDialog(false)}
              />
              <Button
                label={
                  isVoucherSaved(selectedVoucher.id) ? "Đã lưu" : "Lưu vào ví"
                }
                icon={
                  isVoucherSaved(selectedVoucher.id)
                    ? "pi pi-check"
                    : "pi pi-wallet"
                }
                className={`flex-1 ${
                  isVoucherSaved(selectedVoucher.id)
                    ? "bg-linear-to-r from-green-500 to-emerald-500 border-none"
                    : "bg-linear-to-r from-teal-500 to-blue-500 border-none"
                }`}
                onClick={() => {
                  if (!isVoucherSaved(selectedVoucher.id)) {
                    handleSaveVoucher(selectedVoucher);
                  }
                }}
                disabled={isVoucherSaved(selectedVoucher.id)}
              />
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
