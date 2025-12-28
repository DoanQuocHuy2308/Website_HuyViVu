"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { tourService } from "@/services/tourService";
import { Button } from "primereact/button";
import { Tag } from "primereact/tag";
import { TabView, TabPanel } from "primereact/tabview";
import { Timeline } from "primereact/timeline";
import { Card } from "primereact/card";
import { Dialog } from "primereact/dialog";
import { Galleria } from "primereact/galleria";
import { Image } from "primereact/image";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

export default function TourDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const [tour, setTour] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState("");
  const [priceDialogVisible, setPriceDialogVisible] = useState(false);
  const [selectedDeparture, setSelectedDeparture] = useState<any>(null);

  useEffect(() => {
    if (id) {
      tourService
        .getTourById(id)
        .then((data) => {
          // Sort departures by date ascending
          if (data && data.tour_departures) {
            data.tour_departures.sort(
              (a: any, b: any) =>
                new Date(a.departure_date).getTime() -
                new Date(b.departure_date).getTime()
            );
          }

          setTour(data);
          if (data && data.tour_images && data.tour_images.length > 0) {
            setSelectedImage(data.tour_images[0].image_url);
          }
          // Auto select first departure
          if (data && data.tour_departures && data.tour_departures.length > 0) {
            setSelectedDeparture(data.tour_departures[0]);
          }
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <i className="pi pi-spin pi-spinner text-4xl text-teal-600"></i>
      </div>
    );

  if (!tour)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Tour không tồn tại
      </div>
    );

  // Helper to format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 font-sans">
      {/* Hero / Gallery Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            {/* Hero / Gallery Section - Premium Professional Design */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/50 bg-linear-to-br from-white via-slate-50 to-teal-50/30">
              {/* Decorative gradient overlay */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-teal-400 via-cyan-400 to-blue-400" />

              <Galleria
                value={tour.tour_images}
                numVisible={6}
                circular
                showItemNavigators
                showItemNavigatorsOnHover
                showIndicators={false}
                showThumbnails={true}
                thumbnailsPosition="bottom"
                thumbnail={(item) => (
                  <div className="relative group cursor-pointer mx-1.5 overflow-hidden rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl">
                    <img
                      src={`http://localhost:3000${item.image_url}`}
                      alt="Thumbnail"
                      className="w-full h-24 object-cover block transition-all duration-300 group-hover:brightness-110"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-teal-600/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0 border-2 border-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                  </div>
                )}
                item={(item) => (
                  <div className="w-full h-[480px] md:h-[580px] relative bg-linear-to-br from-slate-100 via-slate-50 to-teal-50 flex items-center justify-center overflow-hidden group">
                    {/* Artistic Background Blur */}
                    <div
                      className="absolute inset-0 blur-3xl opacity-40 scale-110 transition-all duration-700 group-hover:scale-125"
                      style={{
                        backgroundImage: `url(http://localhost:3000${item.image_url})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />

                    {/* Gradient Overlay for depth */}
                    <div className="absolute inset-0 bg-linear-to-br from-teal-500/5 via-transparent to-cyan-500/5" />

                    {/* Main Image with Frame Effect */}
                    <div className="relative z-10 w-full h-full flex items-center justify-center p-6">
                      <div className="relative max-w-full max-h-full">
                        <Image
                          src={`http://localhost:3000${item.image_url}`}
                          alt="Tour Image"
                          width="100%"
                          height="100%"
                          preview
                          className="max-w-full max-h-full object-contain drop-shadow-2xl transition-all duration-700 group-hover:scale-[1.03] rounded-2xl"
                          pt={{
                            image: {
                              className:
                                "max-w-full max-h-full object-contain rounded-2xl",
                            },
                          }}
                        />
                        {/* Subtle frame glow */}
                        <div className="absolute -inset-4 bg-linear-to-r from-teal-400/20 via-cyan-400/20 to-blue-400/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10 rounded-3xl" />
                      </div>
                    </div>

                    {/* Premium Overlay Badges with Glassmorphism */}
                    <div className="absolute top-8 left-8 z-20 flex flex-col gap-3">
                      <div className="flex items-center gap-2.5 bg-linear-to-r from-red-500/95 to-pink-500/95 backdrop-blur-xl text-white px-5 py-2.5 rounded-full shadow-2xl border border-white/20 hover:scale-105 transition-transform duration-300">
                        <i className="pi pi-star-fill text-sm drop-shadow-lg"></i>
                        <span className="font-bold text-sm tracking-wide drop-shadow-lg">
                          Best Seller
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5 bg-linear-to-r from-teal-500/95 to-cyan-500/95 backdrop-blur-xl text-white px-5 py-2.5 rounded-full shadow-2xl border border-white/20 hover:scale-105 transition-transform duration-300">
                        <i className="pi pi-calendar text-sm drop-shadow-lg"></i>
                        <span className="font-bold text-sm drop-shadow-lg">
                          {tour.duration_days}N{tour.duration_nights}Đ
                        </span>
                      </div>
                    </div>

                    {/* Enhanced Image Counter */}
                    <div className="absolute bottom-8 right-8 z-20 bg-linear-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl text-white px-5 py-3 rounded-2xl shadow-2xl border border-white/10">
                      <div className="flex items-center gap-3">
                        <i className="pi pi-images text-base drop-shadow-lg"></i>
                        <div className="flex flex-col">
                          <span className="font-bold text-base leading-none drop-shadow-lg">
                            {tour.tour_images.findIndex(
                              (img: any) => img.image_url === item.image_url
                            ) + 1}{" "}
                            / {tour.tour_images.length}
                          </span>
                          <span className="text-xs text-slate-300 mt-0.5">
                            ảnh
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                autoPlay
                transitionInterval={4000}
                className="tour-galleria-premium"
                pt={{
                  thumbnailContainer: {
                    className:
                      "bg-gradient-to-t from-slate-50 via-white to-white border-t border-slate-200/50 py-5 px-3 overflow-hidden",
                  },
                  itemContainer: {
                    className: "relative",
                  },
                  previousItemButton: {
                    className:
                      "bg-white/95 backdrop-blur-md hover:bg-white shadow-2xl border border-slate-200/50 text-slate-700 hover:text-teal-600 hover:border-teal-300 transition-all duration-300 rounded-full w-14 h-14 flex items-center justify-center hover:scale-110",
                  },
                  nextItemButton: {
                    className:
                      "bg-white/95 backdrop-blur-md hover:bg-white shadow-2xl border border-slate-200/50 text-slate-700 hover:text-teal-600 hover:border-teal-300 transition-all duration-300 rounded-full w-14 h-14 flex items-center justify-center hover:scale-110",
                  },
                }}
              />
            </div>

            {/* Price Details Section - Premium Card Design */}
            <div className="relative bg-linear-to-br from-white via-slate-50 to-teal-50/20 rounded-3xl border border-slate-200/50 shadow-2xl mt-8 overflow-hidden">
              {/* Decorative top gradient */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-teal-400 via-cyan-400 to-blue-400" />

              {/* Header Section */}
              <div className="relative bg-linear-to-br from-slate-50 to-white px-8 py-6 border-b border-slate-200/50">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-teal-500 to-cyan-500 flex items-center justify-center shadow-lg">
                      <i className="pi pi-wallet text-white text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-xl">
                        Bảng giá chi tiết
                      </h4>
                      <p className="text-sm text-slate-500 mt-0.5">
                        Giá vé theo độ tuổi
                      </p>
                    </div>
                  </div>
                  {selectedDeparture && (
                    <div className="flex items-center gap-2 bg-linear-to-r from-teal-50 to-cyan-50 px-4 py-2.5 rounded-xl border border-teal-200/50">
                      <i className="pi pi-calendar text-teal-600"></i>
                      <div className="flex flex-col">
                        <span className="text-xs text-slate-500">
                          Khởi hành
                        </span>
                        <span className="font-bold text-slate-700 text-sm">
                          {new Date(
                            selectedDeparture.departure_date
                          ).toLocaleDateString("vi-VN")}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Price Content */}
              <div className="p-6">
                {selectedDeparture ? (
                  selectedDeparture.tour_prices &&
                  selectedDeparture.tour_prices.length > 0 ? (
                    <div className="grid gap-4">
                      {selectedDeparture.tour_prices
                        .sort((a: any, b: any) => a.age_from - b.age_from)
                        .map((price: any, index: number) => {
                          let finalPrice = 0;
                          const basePrice = Number(
                            selectedDeparture.adult_price
                          );
                          const priceValue = Number(price.value);

                          if (price.price_type === "Percent") {
                            finalPrice = (basePrice * priceValue) / 100;
                          } else {
                            finalPrice = priceValue;
                          }

                          // Icon selection based on customer type
                          const getIcon = (type: string) => {
                            if (
                              type.toLowerCase().includes("người lớn") ||
                              type.toLowerCase().includes("adult")
                            )
                              return "pi-user";
                            if (
                              type.toLowerCase().includes("trẻ nhỏ") ||
                              type.toLowerCase().includes("child")
                            )
                              return "pi-users";
                            if (
                              type.toLowerCase().includes("em bé") ||
                              type.toLowerCase().includes("infant")
                            )
                              return "pi-heart";
                            return "pi-ticket";
                          };

                          const getGradient = (idx: number) => {
                            const gradients = [
                              "from-teal-500 to-cyan-500",
                              "from-blue-500 to-indigo-500",
                              "from-purple-500 to-pink-500",
                              "from-orange-500 to-red-500",
                            ];
                            return gradients[idx % gradients.length];
                          };

                          return (
                            <div
                              key={price.id}
                              className="group relative bg-white hover:bg-linear-to-br hover:from-white hover:to-slate-50 rounded-2xl p-5 border border-slate-200/50 hover:border-teal-300/50 shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
                            >
                              {/* Decorative gradient line */}
                              <div
                                className={`absolute top-0 left-0 right-0 h-1 bg-linear-to-r ${getGradient(
                                  index
                                )} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-2xl`}
                              />

                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                  <div
                                    className={`w-14 h-14 rounded-xl bg-linear-to-br ${getGradient(
                                      index
                                    )} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                                  >
                                    <i
                                      className={`pi ${getIcon(
                                        price.customer_type
                                      )} text-white text-xl`}
                                    ></i>
                                  </div>
                                  <div>
                                    <h5 className="font-bold text-slate-800 text-lg group-hover:text-teal-600 transition-colors">
                                      {price.customer_type}
                                    </h5>
                                    <p className="text-sm text-slate-500 mt-1 flex items-center gap-1.5">
                                      <i className="pi pi-info-circle text-xs"></i>
                                      {price.description ||
                                        `${price.age_from} - ${price.age_to} tuổi`}
                                    </p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="flex items-baseline gap-1">
                                    <span className="text-xl font-bold bg-linear-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
                                      {formatCurrency(finalPrice)}
                                    </span>
                                  </div>
                                  <span className="text-xs text-slate-400 mt-1 block">
                                    / khách
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                      <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                        <i className="pi pi-info-circle text-3xl text-slate-300"></i>
                      </div>
                      <p className="text-lg font-medium">
                        Chưa có thông tin giá chi tiết
                      </p>
                      <p className="text-sm mt-1">
                        Vui lòng chọn ngày khởi hành khác
                      </p>
                    </div>
                  )
                ) : (
                  <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                    <div className="w-20 h-20 rounded-full bg-linear-to-br from-teal-100 to-cyan-100 flex items-center justify-center mb-4">
                      <i className="pi pi-calendar text-3xl text-teal-500"></i>
                    </div>
                    <p className="text-lg font-medium text-slate-600">
                      Vui lòng chọn ngày khởi hành
                    </p>
                    <p className="text-sm mt-1">
                      để xem thông tin giá chi tiết
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 h-fit sticky top-24">
            <div className="border-b border-slate-100 pb-6 mb-6">
              <div className="flex flex-wrap gap-2 mb-4">
                <Tag
                  icon="pi pi-qrcode"
                  value={`Mã: ${tour.id.slice(0, 8).toUpperCase()}`}
                  className="bg-slate-100 text-slate-600 font-medium"
                />
                <Tag
                  icon="pi pi-star-fill"
                  value="4.8 (120 đánh giá)"
                  severity="warning"
                  className="bg-yellow-50 text-yellow-600"
                />
                <Tag
                  icon="pi pi-heart-fill"
                  value="Yêu thích"
                  className="bg-red-50 text-red-500 cursor-pointer hover:bg-red-100 transition-colors"
                />
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 leading-tight mb-4">
                {tour.name}
              </h1>
              <p className="text-slate-600 leading-relaxed text-base">
                {tour.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-100/50 flex flex-col items-center text-center hover:bg-slate-100 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <i className="pi pi-map-marker text-lg"></i>
                </div>
                <p className="text-xs text-slate-400 font-bold uppercase mb-1">
                  Khởi hành
                </p>
                <p className="font-bold text-slate-800 text-sm md:text-base">
                  {tour.destination_id_start_destination?.name || "TP. HCM"}
                </p>
              </div>
              <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-100/50 flex flex-col items-center text-center hover:bg-slate-100 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <i className="pi pi-map text-lg"></i>
                </div>
                <p className="text-xs text-slate-400 font-bold uppercase mb-1">
                  Điểm đến
                </p>
                <p className="font-bold text-slate-800 text-sm md:text-base">
                  {tour.destination_id_end_destination?.name}
                </p>
              </div>
              <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-100/50 flex flex-col items-center text-center hover:bg-slate-100 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <i className="pi pi-clock text-lg"></i>
                </div>
                <p className="text-xs text-slate-400 font-bold uppercase mb-1">
                  Thời gian
                </p>
                <p className="font-bold text-slate-800 text-sm md:text-base">
                  {tour.duration_days}N {tour.duration_nights}Đ
                </p>
              </div>
              <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-100/50 flex flex-col items-center text-center hover:bg-slate-100 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <i className="pi pi-car text-lg"></i>
                </div>
                <p className="text-xs text-slate-400 font-bold uppercase mb-1">
                  Phương tiện
                </p>
                <p className="font-bold text-slate-800 text-sm md:text-base flex gap-2 justify-center">
                  <i className="pi pi-car" title="Xe du lịch"></i>
                  <i className="pi pi-ticket" title="Vé tham quan"></i>
                </p>
              </div>
            </div>

            <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-100">
              <h3 className="font-bold text-blue-800 mb-3 flex items-center gap-2">
                <i className="pi pi-calendar"></i> Lịch khởi hành
              </h3>
              <div className="grid grid-cols-1 gap-8">
                {/* Departure List */}
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {tour.tour_departures?.length > 0 ? (
                    tour.tour_departures.map((dept: any) => (
                      <div
                        key={dept.id}
                        onClick={() => setSelectedDeparture(dept)}
                        className={`p-3 rounded-lg border shadow-sm flex items-center justify-between cursor-pointer transition-all ${
                          selectedDeparture?.id === dept.id
                            ? "bg-white border-teal-500 ring-2 ring-teal-500/20"
                            : "bg-white border-blue-100 hover:border-blue-300"
                        }`}
                      >
                        <div>
                          <p className="font-bold text-slate-800 text-lg">
                            {new Date(dept.departure_date).toLocaleDateString(
                              "vi-VN",
                              {
                                day: "2-digit",
                                month: "2-digit",
                                year: "numeric",
                              }
                            )}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">
                            Còn {dept.available_seats} chỗ
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-red-600 text-lg">
                            {formatCurrency(dept.adult_price)}
                          </p>
                          <div className="flex gap-2 justify-end mt-1">
                            {/* <Button
                              icon="pi pi-eye"
                              className={`p-button-rounded p-button-text w-8 h-8 p-0! ${
                                selectedDeparture?.id === dept.id
                                  ? "text-teal-600"
                                  : "text-slate-400"
                              }`}
                              tooltip="Xem giá chi tiết"
                            /> */}
                            <Button
                              label="Đặt ngay"
                              className="p-button-sm p-button-outlined h-8 text-xs font-bold"
                              onClick={(e) => {
                                e.stopPropagation();
                                router.push(
                                  `/pages/booking?tour=${tour.id}&departure=${dept.id}`
                                );
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-slate-500 text-sm">
                      Chưa có lịch khởi hành
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Details Tabs */}
        <div className="max-w-4xl mx-auto mt-12">
          <TabView className="custom-tabview">
            <TabPanel header="Chương trình Tour" leftIcon="pi pi-list mr-2">
              <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                {tour.tour_schedules?.length > 0 ? (
                  <div className="relative pl-8 md:pl-0 space-y-12 before:content-[''] before:absolute before:left-8 md:before:left-1/2 before:top-2 before:bottom-0 before:w-0.5 before:-ml-px before:bg-teal-200/50">
                    {tour.tour_schedules
                      .sort((a: any, b: any) => a.day_number - b.day_number)
                      .map((item: any, index: number) => (
                        <div
                          key={item.id}
                          className={`relative flex items-start md:items-center justify-between md:justify-normal gap-8 group ${
                            index % 2 === 0 ? "md:flex-row-reverse" : ""
                          }`}
                        >
                          {/* Dot */}
                          <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-4 border-white bg-teal-500 shadow-teal-200 shadow-lg z-10 flex items-center justify-center">
                            <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                          </div>

                          {/* Date/Day Badge - Desktop */}
                          <div
                            className={`hidden md:block w-[calc(50%-2rem)] text-right ${
                              index % 2 === 0 ? "text-left" : ""
                            }`}
                          >
                            <div
                              className={`inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-teal-50 text-teal-700 font-bold text-sm border border-teal-100 shadow-sm ${
                                index % 2 === 0 ? "ml-auto" : "mr-auto"
                              }`}
                            >
                              Ngày {item.day_number}
                            </div>
                          </div>

                          {/* Content Card */}
                          <div className="w-full md:w-[calc(50%-2rem)] pl-4 md:pl-0">
                            {/* Mobile Day Badge */}
                            <div className="md:hidden mb-3">
                              <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-teal-50 text-teal-700 font-bold text-xs border border-teal-100">
                                Ngày {item.day_number}
                              </span>
                            </div>

                            <div className="bg-white rounded-2xl p-6 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 hover:border-teal-100 transition-all duration-300 hover:-translate-y-1 relative group-hover:shadow-teal-100/50">
                              <h4 className="text-xl font-bold text-teal-800 mb-3 group-hover:text-teal-600 transition-colors">
                                {item.title}
                              </h4>
                              <div className="text-slate-600 leading-relaxed whitespace-pre-line text-sm md:text-base">
                                {item.description}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
                      <i className="pi pi-calendar-times text-2xl"></i>
                    </div>
                    <p className="text-slate-500 font-medium">
                      Lịch trình chi tiết đang được cập nhật
                    </p>
                    <p className="text-slate-400 text-sm mt-1">
                      Vui lòng quay lại sau hoặc liên hệ tư vấn viên.
                    </p>
                  </div>
                )}
              </div>
            </TabPanel>

            <TabPanel
              header="Chính sách & Điều khoản"
              leftIcon="pi pi-info-circle mr-2"
            >
              <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm text-slate-600 leading-relaxed space-y-4">
                <h3 className="font-bold text-slate-800 text-lg">
                  Giá bao gồm
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    Xe tham quan (16, 29, 35, 45 chỗ tùy theo số lượng khách)
                    theo chương trình.
                  </li>
                  <li>Khách sạn tiêu chuẩn 3-4 sao (2 khách/phòng).</li>
                  <li>Ăn uống theo chương trình + Nước suối.</li>
                  <li>Vé tham quan các điểm.</li>
                  <li>Bảo hiểm du lịch.</li>
                </ul>
                <div className="h-px bg-slate-100 my-6"></div>
                <h3 className="font-bold text-slate-800 text-lg">
                  Giá không bao gồm
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Chi phí cá nhân (giặt ủi, điện thoại...).</li>
                  <li>Thuế VAT.</li>
                  <li>Tiền Tip cho HDV và tài xế.</li>
                </ul>
              </div>
            </TabPanel>
            <TabPanel
              header="Đánh giá khách hàng"
              leftIcon="pi pi-comments mr-2"
            >
              <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex items-center justify-center min-h-[200px]">
                <div className="text-center">
                  <i className="pi pi-comments text-4xl text-slate-200 mb-3"></i>
                  <p className="text-slate-500">
                    Chưa có đánh giá nào cho tour này.
                  </p>
                </div>
              </div>
            </TabPanel>
            <TabPanel header="Lưu ý" leftIcon="pi pi-exclamation-circle mr-2">
              <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm text-slate-600 leading-relaxed space-y-4">
                {tour.tour_notes?.length > 0 ? (
                  tour.tour_notes.map((note: any, index: number) => (
                    <div key={note.id} className="mb-4 last:mb-0">
                      <h4 className="font-bold text-slate-800 text-base mb-1 flex items-center gap-2">
                        <i className="pi pi-info-circle text-teal-600"></i>
                        {index + 1}. {note.note}
                      </h4>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-slate-400">
                    Không có lưu ý đặc biệt.
                  </div>
                )}
              </div>
            </TabPanel>
          </TabView>
        </div>
      </div>
      <Dialog
        header="Chi tiết bảng giá"
        visible={priceDialogVisible}
        onHide={() => setPriceDialogVisible(false)}
        style={{ width: "50vw" }}
        breakpoints={{ "960px": "75vw", "641px": "90vw" }}
      >
        {selectedDeparture && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 p-2">
            <div>
              <div className="flex justify-between items-baseline border-b border-slate-100 pb-2 mb-2">
                <div>
                  <span className="font-bold text-slate-800">Người lớn</span>
                  <p className="text-xs text-slate-500">(Từ 12 tuổi trở lên)</p>
                </div>
                <span className="font-bold text-red-600 text-lg">
                  {formatCurrency(selectedDeparture.adult_price)}
                </span>
              </div>
            </div>
            {selectedDeparture.tour_prices?.map((price: any) => {
              let finalPrice = 0;
              const basePrice = Number(selectedDeparture.adult_price);
              const priceValue = Number(price.value);

              if (price.price_type === "Percent") {
                finalPrice = (basePrice * priceValue) / 100;
              } else {
                finalPrice = basePrice - priceValue;
              }

              return (
                <div key={price.id}>
                  <div className="flex justify-between items-baseline border-b border-slate-100 pb-2 mb-2">
                    <div>
                      <span className="font-bold text-slate-800">
                        {price.customer_type}
                      </span>
                      <p className="text-xs text-slate-500">
                        {price.description ||
                          `(${price.age_from} - ${price.age_to} tuổi)`}
                      </p>
                    </div>
                    <span className="font-bold text-red-600 text-lg">
                      {formatCurrency(finalPrice)}
                    </span>
                  </div>
                </div>
              );
            })}

            {!selectedDeparture.tour_prices?.length && (
              <>
                <div>
                  <div className="flex justify-between items-baseline border-b border-slate-100 pb-2 mb-2">
                    <div>
                      <span className="font-bold text-slate-800">Trẻ em</span>
                      <p className="text-xs text-slate-500">(Từ 5 - 11 tuổi)</p>
                    </div>
                    <span className="font-bold text-red-600 text-lg">
                      {formatCurrency(selectedDeparture.adult_price * 0.75)}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-baseline border-b border-slate-100 pb-2 mb-2">
                    <div>
                      <span className="font-bold text-slate-800">Em bé</span>
                      <p className="text-xs text-slate-500">(Dưới 2 tuổi)</p>
                    </div>
                    <span className="font-bold text-red-600 text-lg">
                      {formatCurrency(selectedDeparture.adult_price * 0.3)}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-baseline border-b border-slate-100 pb-2 mb-2">
                    <div>
                      <span className="font-bold text-slate-800">
                        Phụ thu phòng đơn
                      </span>
                    </div>
                    <span className="font-bold text-red-600 text-lg">
                      {formatCurrency(selectedDeparture.adult_price * 0.2)}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </Dialog>
    </div>
  );
}
