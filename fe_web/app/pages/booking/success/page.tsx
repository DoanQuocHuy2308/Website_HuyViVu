"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "primereact/button";
import { API_URL } from "@/models/url";
import { Tag } from "primereact/tag";
import { Divider } from "primereact/divider";
import { Image } from "primereact/image";
import { bookingService } from "@/services/bookingService";

export default function BookingSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id");
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      bookingService
        .getBookingById(id)
        .then((response) => {
          if (response.data) {
            setBooking(response.data);
          } else if (response.booking) {
            setBooking(response.booking); // Just in case flat return
          } else {
            setBooking(response); // Fallback
          }
        })
        .catch((err) => {
          console.error(err);
        })
        .finally(() => setLoading(false));
    }
  }, [id]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(value);
  };

  const handleExportPDF = async () => {
    if (!booking) return;
    try {
      const blob = await bookingService.exportBookingPDF(booking.id);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `Booking_${booking.id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Export PDF error:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <i className="pi pi-spin pi-spinner text-4xl text-teal-600"></i>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-4">
        <i className="pi pi-exclamation-circle text-4xl text-red-500"></i>
        <p className="text-lg text-slate-600">Không tìm thấy đơn hàng</p>
        <Button
          label="Về trang chủ"
          onClick={() => router.push("/pages/home")}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 font-sans">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Success Header */}
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-green-100">
            <i className="pi pi-check text-4xl text-green-600"></i>
          </div>
          <h1 className="text-3xl font-bold text-slate-800">
            Đặt tour thành công!
          </h1>
          <p className="text-slate-600 max-w-md mx-auto">
            Cảm ơn bạn đã tin tưởng và sử dụng dịch vụ của HuyViVu Travel. Đơn
            hàng của bạn đã được ghi nhận.
          </p>
        </div>

        {/* Booking Details Card */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200 overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-2 bg-linear-to-r from-teal-500 to-cyan-500"></div>

          <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8">
            <div>
              <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">
                Mã đơn hàng
              </p>
              <p className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                {booking.id.slice(0, 8).toUpperCase()}
                <Tag
                  value={booking.status}
                  severity={
                    booking.status === "Confirmed" ? "success" : "warning"
                  }
                />
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">
                Ngày đặt
              </p>
              <p className="text-lg font-medium text-slate-700">
                {new Date(booking.booking_date).toLocaleString("vi-VN")}
              </p>
            </div>
          </div>

          <Divider />

          {/* Tour Info */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 py-4">
            <div className="md:col-span-1">
              {booking.tour.tour_images[0].image_url ? (
                <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 relative shadow-md">
                  <Image
                    src={`${API_URL}${booking.tour.tour_images[0].image_url}`}
                    alt={booking.tour.name}
                    className="w-full h-full object-cover"
                    width="100%"
                    preview
                  />
                </div>
              ) : (
                <div className="aspect-square rounded-2xl bg-teal-50 flex items-center justify-center text-teal-200">
                  <i className="pi pi-image text-4xl"></i>
                </div>
              )}
            </div>
            <div className="md:col-span-3 space-y-4">
              <h3 className="text-2xl font-bold text-slate-800 leading-tight">
                {booking.tour?.name}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-600">
                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <i className="pi pi-calendar text-teal-600 text-lg"></i>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Khởi hành</p>
                    <p className="font-semibold text-slate-800">
                      {new Date(
                        booking.departure?.departure_date
                      ).toLocaleDateString("vi-VN")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <i className="pi pi-clock text-teal-600 text-lg"></i>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Thời gian</p>
                    <p className="font-semibold text-slate-800">
                      {booking.tour?.duration_days}N
                      {booking.tour?.duration_nights}Đ
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Divider />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-4">
            {/* Left Column: Booker & Payment */}
            <div className="space-y-8">
              {/* Booker Info */}
              <div>
                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2 text-lg">
                  <div className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center text-teal-700">
                    <i className="pi pi-user"></i>
                  </div>
                  Thông tin người đặt
                </h4>
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-3">
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="text-slate-500">Họ tên:</div>
                    <div className="col-span-2 font-semibold text-slate-800">
                      {booking.user?.name}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="text-slate-500">Email:</div>
                    <div className="col-span-2 font-semibold text-slate-800 break-all">
                      {booking.user?.email}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="text-slate-500">SĐT:</div>
                    <div className="col-span-2 font-semibold text-slate-800">
                      {booking.user?.phone}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="text-slate-500">Địa chỉ:</div>
                    <div className="col-span-2 font-semibold text-slate-800">
                      {booking.user?.address}, {booking.user?.country}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Info */}
              <div>
                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2 text-lg">
                  <div className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center text-teal-700">
                    <i className="pi pi-wallet"></i>
                  </div>
                  Thông tin thanh toán
                </h4>
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200 border-dashed">
                    <span className="text-slate-600 font-medium">
                      Phương thức
                    </span>
                    <span className="font-bold text-slate-800">
                      {booking.payment?.method}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200 border-dashed">
                    <span className="text-slate-600 font-medium">
                      Trạng thái
                    </span>
                    <Tag
                      value={booking.payment?.status}
                      severity={
                        booking.payment?.status === "Success"
                          ? "success"
                          : "warning"
                      }
                    />
                  </div>
                  {booking.payment?.transaction_code && (
                    <div className="flex justify-between items-center pb-3 border-b border-slate-200 border-dashed">
                      <span className="text-slate-600 font-medium">
                        Mã giao dịch
                      </span>
                      <span className="font-mono bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-700 font-bold">
                        {booking.payment.transaction_code}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between items-center pt-1">
                    <span className="font-bold text-slate-800 text-lg">
                      Tổng tiền
                    </span>
                    <span className="font-bold text-teal-600 text-2xl">
                      {formatCurrency(booking.final_price)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Passengers */}
            <div>
              <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2 text-lg">
                <div className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center text-teal-700">
                  <i className="pi pi-users"></i>
                </div>
                Danh sách hành khách
                <span className="ml-auto text-sm font-normal text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                  Total:{" "}
                  {booking.adult_quantity +
                    booking.child_quantity +
                    booking.toddler_quantity +
                    booking.infant_quantity}
                </span>
              </h4>

              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 max-h-[500px] overflow-y-auto custom-scrollbar">
                {booking.tour_booking_customers &&
                booking.tour_booking_customers.length > 0 ? (
                  <div className="space-y-4">
                    {booking.tour_booking_customers.map(
                      (customer: any, index: number) => (
                        <div
                          key={index}
                          className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4"
                        >
                          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 shrink-0">
                            <i className="pi pi-user text-xl"></i>
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-1">
                              <h5 className="font-bold text-slate-800">
                                {customer.full_name}
                              </h5>
                              <span className="text-xs font-semibold bg-teal-50 text-teal-700 px-2 py-0.5 rounded">
                                {customer.gender === "Male" ? "Nam" : "Nữ"}
                              </span>
                            </div>
                            <div className="text-sm text-slate-500 flex gap-4">
                              <span>
                                {new Date(customer.birthday).toLocaleDateString(
                                  "vi-VN"
                                )}
                              </span>
                              <span className="w-1 h-1 bg-slate-300 rounded-full my-auto"></span>
                              <span>{customer.age} tuổi</span>
                            </div>
                            <div className="mt-2 text-xs text-slate-400 uppercase font-semibold tracking-wider">
                              {customer.age >= 12
                                ? "Người lớn"
                                : customer.age >= 5
                                ? "Trẻ em"
                                : customer.age >= 2
                                ? "Trẻ nhỏ"
                                : "Em bé"}
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                ) : (
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between p-3 bg-white border border-slate-200 rounded-lg">
                      <span className="text-slate-600 font-medium">
                        Người lớn
                      </span>
                      <span className="font-bold text-slate-800">
                        x{booking.adult_quantity}
                      </span>
                    </div>
                    {booking.child_quantity > 0 && (
                      <div className="flex justify-between p-3 bg-white border border-slate-200 rounded-lg">
                        <span className="text-slate-600 font-medium">
                          Trẻ em
                        </span>
                        <span className="font-bold text-slate-800">
                          x{booking.child_quantity}
                        </span>
                      </div>
                    )}
                    {booking.toddler_quantity > 0 && (
                      <div className="flex justify-between p-3 bg-white border border-slate-200 rounded-lg">
                        <span className="text-slate-600 font-medium">
                          Trẻ nhỏ
                        </span>
                        <span className="font-bold text-slate-800">
                          x{booking.toddler_quantity}
                        </span>
                      </div>
                    )}
                    {booking.infant_quantity > 0 && (
                      <div className="flex justify-between p-3 bg-white border border-slate-200 rounded-lg">
                        <span className="text-slate-600 font-medium">
                          Em bé
                        </span>
                        <span className="font-bold text-slate-800">
                          x{booking.infant_quantity}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Button
              label="Về trang chủ"
              icon="pi pi-home"
              outlined
              onClick={() => router.push("/pages/home")}
              className="border-slate-300 text-slate-600 hover:bg-slate-50"
            />
            <Button
              label="Xuất hóa đơn PDF"
              icon="pi pi-file-pdf"
              onClick={handleExportPDF}
              className="bg-red-500 border-red-500 hover:bg-red-600 hover:border-red-600"
            />
            <Button
              label="Quản lý đơn hàng"
              icon="pi pi-list"
              onClick={() => router.push("/pages/profile")}
              className="bg-teal-600 border-teal-600"
            />
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
}
