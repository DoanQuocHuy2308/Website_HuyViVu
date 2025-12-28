"use client";
import React, { useEffect, useState, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ProgressSpinner } from "primereact/progressspinner";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { bookingService } from "@/services/bookingService";

export default function ZaloPayReturnPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = useRef<Toast>(null);

  const [loading, setLoading] = useState(true);
  const [paymentStatus, setPaymentStatus] = useState<
    "success" | "failed" | "processing"
  >("processing");
  const [message, setMessage] = useState("");
  const [bookingId, setBookingId] = useState<string | null>(null);

  useEffect(() => {
    const checkPaymentStatus = async () => {
      try {
        // Get booking ID from URL params (passed via redirecturl in embed_data)
        const bookingIdParam = searchParams.get("bookingId");
        const appTransId = searchParams.get("apptransid");
        const status = searchParams.get("status");

        if (!bookingIdParam) {
          setPaymentStatus("failed");
          setMessage("Không tìm thấy thông tin đơn hàng");
          setLoading(false);
          return;
        }

        setBookingId(bookingIdParam);

        // Query payment status from backend if we have app_trans_id
        if (appTransId) {
          const response = await bookingService.queryZaloPayStatus(appTransId);

          if (response.success && response.data.returnCode === 1) {
            setPaymentStatus("success");
            setMessage("Thanh toán thành công!");
          } else if (response.data.returnCode === 2) {
            setPaymentStatus("failed");
            setMessage("Thanh toán thất bại. Vui lòng thử lại.");
          } else {
            setPaymentStatus("processing");
            setMessage("Đang xử lý thanh toán...");
          }
        } else {
          // No app_trans_id, assume success based on redirect
          setPaymentStatus("success");
          setMessage("Thanh toán thành công!");
        }
      } catch (error: any) {
        console.error("Check payment status error:", error);
        setPaymentStatus("failed");
        setMessage(
          error.message || "Có lỗi xảy ra khi kiểm tra trạng thái thanh toán"
        );
      } finally {
        setLoading(false);
      }
    };

    checkPaymentStatus();
  }, [searchParams]);

  const handleContinue = () => {
    if (paymentStatus === "success" && bookingId) {
      router.push(`/pages/booking/success?id=${bookingId}`);
    } else {
      router.push("/pages/home");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <ProgressSpinner />
          <p className="mt-4 text-gray-600 font-medium">
            Đang kiểm tra trạng thái thanh toán...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <Toast ref={toast} />

      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        {/* Status Icon */}
        <div className="mb-6">
          {paymentStatus === "success" && (
            <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center">
              <i className="pi pi-check text-5xl text-green-600"></i>
            </div>
          )}
          {paymentStatus === "failed" && (
            <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center">
              <i className="pi pi-times text-5xl text-red-600"></i>
            </div>
          )}
          {paymentStatus === "processing" && (
            <div className="w-20 h-20 mx-auto bg-blue-100 rounded-full flex items-center justify-center">
              <i className="pi pi-clock text-5xl text-blue-600"></i>
            </div>
          )}
        </div>

        {/* Status Message */}
        <h2
          className={`text-2xl font-bold mb-3 ${
            paymentStatus === "success"
              ? "text-green-600"
              : paymentStatus === "failed"
              ? "text-red-600"
              : "text-blue-600"
          }`}
        >
          {paymentStatus === "success" && "Thanh toán thành công!"}
          {paymentStatus === "failed" && "Thanh toán thất bại"}
          {paymentStatus === "processing" && "Đang xử lý"}
        </h2>

        <p className="text-gray-600 mb-8">{message}</p>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            label={
              paymentStatus === "success"
                ? "Xem chi tiết đặt tour"
                : "Về trang chủ"
            }
            icon={paymentStatus === "success" ? "pi pi-eye" : "pi pi-home"}
            className="w-full py-3 bg-teal-600 border-teal-600 hover:bg-teal-700"
            onClick={handleContinue}
          />

          {paymentStatus === "failed" && (
            <Button
              label="Thử lại"
              icon="pi pi-refresh"
              className="w-full py-3 p-button-outlined"
              onClick={() => router.back()}
            />
          )}
        </div>

        {/* ZaloPay Logo */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500">Thanh toán qua</p>
          <p className="text-sm font-bold text-blue-600 mt-1">ZaloPay</p>
        </div>
      </div>
    </div>
  );
}
