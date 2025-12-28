"use client";
import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Image } from "primereact/image";
import { Rating } from "primereact/rating";
import { Avatar } from "primereact/avatar";
import { classNames } from "primereact/utils";
import { useTours } from "@/hooks/useTours";
import { useTourReviews } from "@/hooks/useTourReviews";
import { Tour } from "@/models/Tour";
import { TourReviews } from "@/models/TourReviews";
import { API_URL } from "@/models/url";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

export default function TourReviewsPage() {
  useDocumentTitle("Đánh giá Tours");

  const { tours, loading: loadingTours } = useTours();
  const {
    reviews,
    loading: loadingReviews,
    toast,
    loadReviews,
    deleteReview,
  } = useTourReviews();

  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [globalFilter, setGlobalFilter] = useState<string>("");

  useEffect(() => {
    if (selectedTour) {
      loadReviews(selectedTour.id);
    }
  }, [selectedTour]);

  const onTourSelect = (e: any) => setSelectedTour(e.value);

  const confirmDeleteReview = (review: TourReviews) => {
    if (!selectedTour) return;
    confirmDialog({
      message: `Bạn có chắc chắn muốn xóa đánh giá của ${
        review.user?.name || "người dùng này"
      }?`,
      header: "Xác nhận xóa",
      icon: "pi pi-exclamation-triangle",
      acceptClassName: "p-button-danger",
      accept: () => deleteReview(review.id, selectedTour.id),
      acceptLabel: "Xóa",
      rejectLabel: "Hủy",
    });
  };

  // Calculate statistics
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
    percentage:
      reviews.length > 0
        ? (reviews.filter((r) => r.rating === star).length / reviews.length) *
          100
        : 0,
  }));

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

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 font-sans animate-fade-in">
      <Toast ref={toast} />
      <ConfirmDialog />

      <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-2rem)]">
        {/* Left Panel: Tour List */}
        <div className="lg:w-4/12 flex flex-col gap-4">
          <div className="bg-white/80 backdrop-blur-md p-5 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20 flex-1 flex flex-col overflow-hidden">
            <div className="mb-5">
              <h2 className="text-xl font-extrabold text-gray-800 mb-1">
                Đánh Giá Tour
              </h2>
              <p className="text-sm text-gray-500 mb-4">
                Chọn tour để xem đánh giá từ khách hàng
              </p>
              <div className="relative group">
                <div className="absolute inset-0 bg-linear-to-r from-purple-400 to-pink-400 rounded-2xl opacity-0 group-focus-within:opacity-20 blur transition-opacity duration-300"></div>
                <i className="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-colors z-10" />
                <InputText
                  placeholder="Tìm kiếm tour..."
                  className="w-full rounded-2xl pl-11 pr-4 py-3 border-2 border-gray-200 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md focus:shadow-lg focus:border-purple-400 focus:ring-4 focus:ring-purple-100 transition-all duration-300 relative z-10 font-medium text-gray-700 placeholder:text-gray-400"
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
                      "bg-purple-50 border-purple-200 shadow-sm transform scale-[0.99]":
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

        {/* Right Panel: Reviews */}
        <div className="lg:w-8/12 flex flex-col">
          {selectedTour ? (
            <div className="bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white/50 flex-1 flex flex-col h-full animate-fade-in relative overflow-hidden">
              {/* Background Decoration */}
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-purple-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
              <div className="absolute bottom-20 left-20 w-60 h-60 bg-pink-50 rounded-full blur-2xl opacity-50 pointer-events-none"></div>

              {/* Header with Statistics */}
              <div className="flex flex-col gap-4 mb-6 pb-6 border-b border-gray-100 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h2 className="text-2xl font-extrabold text-gray-800 flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center shadow-sm">
                        <i className="pi pi-star-fill text-xl"></i>
                      </span>
                      Đánh Giá Khách Hàng
                    </h2>
                    <p className="text-gray-500 mt-2 font-medium text-sm flex items-center gap-2">
                      Tour:
                      <span className="text-purple-700 font-bold bg-purple-50 px-2 py-0.5 rounded-lg border border-purple-100">
                        {selectedTour.name}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Statistics Cards */}
                {reviews.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-linear-to-br from-yellow-50 to-orange-50 p-4 rounded-2xl border border-yellow-100">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                          <i className="pi pi-star-fill text-yellow-600 text-xl"></i>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-medium">
                            Điểm trung bình
                          </p>
                          <p className="text-2xl font-bold text-gray-800">
                            {averageRating.toFixed(1)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-linear-to-br from-blue-50 to-indigo-50 p-4 rounded-2xl border border-blue-100">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                          <i className="pi pi-comments text-blue-600 text-xl"></i>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-medium">
                            Tổng đánh giá
                          </p>
                          <p className="text-2xl font-bold text-gray-800">
                            {reviews.length}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-linear-to-br from-green-50 to-emerald-50 p-4 rounded-2xl border border-green-100">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                          <i className="pi pi-thumbs-up text-green-600 text-xl"></i>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 font-medium">
                            5 sao
                          </p>
                          <p className="text-2xl font-bold text-gray-800">
                            {ratingDistribution.find((r) => r.star === 5)
                              ?.count || 0}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Reviews List */}
              <div className="flex-1 overflow-auto custom-scrollbar relative z-10">
                {loadingReviews ? (
                  <div className="flex items-center justify-center h-40">
                    <i className="pi pi-spin pi-spinner text-3xl text-purple-500"></i>
                  </div>
                ) : reviews.length > 0 ? (
                  <div className="space-y-4 pb-4">
                    {reviews.map((review) => (
                      <div
                        key={review.id}
                        className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-lg transition-all duration-300 group"
                      >
                        <div className="flex items-start gap-4">
                          {/* User Avatar */}
                          <div className="shrink-0">
                            {review.user?.avatar ? (
                              <Avatar
                                image={API_URL + review.user.avatar}
                                size="large"
                                shape="circle"
                                className="border-2 border-purple-100"
                              />
                            ) : (
                              <Avatar
                                icon="pi pi-user"
                                size="large"
                                shape="circle"
                                className="bg-purple-100 text-purple-600 border-2 border-purple-200"
                              />
                            )}
                          </div>

                          {/* Review Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4 mb-2">
                              <div>
                                <h3 className="font-bold text-gray-800 text-lg">
                                  {review.user?.name || "Người dùng"}
                                </h3>
                                <Rating
                                  value={review.rating}
                                  readOnly
                                  cancel={false}
                                  className="text-yellow-500"
                                />
                              </div>
                              <Button
                                icon="pi pi-trash"
                                rounded
                                text
                                severity="danger"
                                className="opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={() => confirmDeleteReview(review)}
                                tooltip="Xóa đánh giá"
                                tooltipOptions={{ position: "left" }}
                              />
                            </div>

                            <p className="text-gray-700 leading-relaxed mb-3">
                              {review.comment}
                            </p>

                            {/* Review Image */}
                            {review.images && (
                              <div className="mt-3">
                                <Image
                                  src={API_URL + review.images}
                                  alt="Review"
                                  width="200"
                                  className="rounded-xl border border-gray-200 shadow-sm"
                                  preview
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-4 pb-20">
                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-2">
                      <i className="pi pi-star text-4xl text-gray-200"></i>
                    </div>
                    <p className="font-medium text-gray-500">
                      Chưa có đánh giá nào cho tour này
                    </p>
                    <p className="text-sm text-gray-400 max-w-xs text-center">
                      Đánh giá từ khách hàng sẽ xuất hiện tại đây sau khi họ
                      hoàn thành tour
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/20 flex-1 flex flex-col items-center justify-center text-center text-gray-400 h-full animate-fade-in gap-4">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center shadow-inner">
                <i className="pi pi-star-fill text-4xl text-gray-300"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-700 mb-2">
                  Quản Lý Đánh Giá
                </h3>
                <p className="max-w-xs text-gray-500 leading-relaxed mx-auto text-sm">
                  Vui lòng chọn một tour từ danh sách bên trái để xem đánh giá
                  từ khách hàng
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
