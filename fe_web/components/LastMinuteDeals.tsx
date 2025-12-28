"use client";
import React, { useEffect, useState } from "react";
import { useTours } from "@/hooks/useTours";
import { Carousel } from "primereact/carousel";
import { Button } from "primereact/button";
import { API_URL } from "@/models/url";
import Link from "next/link";
import { Tour } from "@/models/Tour";

export default function LastMinuteDeals() {
  const { tours, loading } = useTours();
  const [dealTours, setDealTours] = useState<Tour[]>([]);

  useEffect(() => {
    if (tours.length > 0) {
      // Filter logic: Tours with departures in the next 30 days and available seats
      const now = new Date();
      const next30Days = new Date();
      next30Days.setDate(now.getDate() + 30);

      const filtered = tours.filter((tour) => {
        if (!tour.tour_departures || tour.tour_departures.length === 0)
          return false;

        // Check if any departure is valid
        return tour.tour_departures.some((dep) => {
          const depDate = new Date(dep.departure_date);
          return (
            depDate >= now && depDate <= next30Days && dep.available_seats > 0
          );
        });
      });
      setDealTours(filtered);
    }
  }, [tours]);

  const responsiveOptions = [
    { breakpoint: "1400px", numVisible: 4, numScroll: 1 },
    { breakpoint: "1199px", numVisible: 3, numScroll: 1 },
    { breakpoint: "767px", numVisible: 2, numScroll: 1 },
    { breakpoint: "575px", numVisible: 1, numScroll: 1 },
  ];

  const productTemplate = (tour: Tour) => {
    // Find the best valid departure (soonest)
    const now = new Date();
    const sortedDepartures =
      tour.tour_departures
        ?.filter(
          (d) => new Date(d.departure_date) >= now && d.available_seats > 0
        )
        .sort(
          (a, b) =>
            new Date(a.departure_date).getTime() -
            new Date(b.departure_date).getTime()
        ) || [];

    const nextDeparture = sortedDepartures[0];
    if (!nextDeparture) return null;

    const price = nextDeparture.adult_price;
    const oldPrice = price * 1.2;
    const daysLeft = Math.ceil(
      (new Date(nextDeparture.departure_date).getTime() - now.getTime()) /
        (1000 * 3600 * 24)
    );

    return (
      <div className="px-3 h-full">
        <div className="group bg-white rounded-3xl border border-slate-100 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 h-full flex flex-col overflow-hidden relative">
          {/* Badge */}
          <Link href={`/pages/tours/${tour.id}`}>
            <div className="absolute top-4 left-4 z-20">
              <span className="flex items-center gap-1 bg-red-500 text-white text-[10px] uppercase font-bold px-3 py-1.5 rounded-full shadow-lg shadow-red-200">
                <i className="pi pi-clock text-[10px]"></i> Giờ chót
              </span>
            </div>
            <div className="relative h-56 overflow-hidden">
              <img
                src={
                  tour.tour_images && tour.tour_images.length > 0
                    ? `${API_URL}${tour.tour_images[0].image_url}`
                    : "/travel_bg.png"
                }
                alt={tour.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                onError={(e) => (e.currentTarget.src = "/travel_bg.png")}
              />
              {/* Days Left Overlay */}
              <div className="absolute bottom-0 inset-x-0 p-3 bg-linear-to-t from-black/80 to-transparent">
                <div className="text-white text-xs font-bold flex items-center justify-end gap-1">
                  Còn{" "}
                  <span className="text-amber-400 text-base">{daysLeft}</span>{" "}
                  ngày
                </div>
              </div>
            </div>

            <div className="p-5 flex flex-col flex-1">
              <h4 className="font-bold text-slate-800 text-sm mb-3 line-clamp-2 min-h-[40px] group-hover:text-teal-600 transition-colors leading-relaxed">
                {tour.name}
              </h4>

              <div className="mt-auto">
                <div className="flex flex-col gap-2 mb-3">
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                      <i className="pi pi-clock text-teal-500"></i>
                      {tour.duration_days}N{tour.duration_nights}Đ
                    </span>
                    <span className="flex items-center gap-1 bg-slate-50 px-2 py-1 rounded-md border border-slate-100 flex-1 truncate">
                      <i className="pi pi-map-marker text-teal-500"></i>
                      {tour.destination_id_start_destination?.name}{" "}
                      <i className="pi pi-arrow-right text-[10px]"></i>{" "}
                      {tour.destination_id_end_destination?.name}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-2">
                    <div className="flex items-center gap-1.5">
                      <i className="pi pi-calendar text-teal-500"></i>
                      Khởi hành:{" "}
                      <span className="font-semibold text-slate-700">
                        {new Date(nextDeparture.departure_date)
                          .toLocaleDateString("vi-VN")}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <i className="pi pi-users text-teal-500"></i>
                      Chỗ:{" "}
                      <span className="font-semibold text-red-500">
                        {nextDeparture.available_seats}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-end justify-between pt-2 border-t border-dashed border-gray-100">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-lg font-semibold">Giá từ:</p>
                      <p className="text-lg text-slate-400 line-through mb-0.5">
                        {Number(oldPrice).toLocaleString("vi-VN")} ₫
                      </p>
                    </div>
                    <p className="text-xl font-extrabold text-red-500 leading-none">
                      {Number(price).toLocaleString("vi-VN")} ₫
                    </p>
                  </div>
                  <button className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 text-slate-400 hover:bg-teal-500 hover:text-white hover:scale-110 hover:shadow-lg hover:shadow-teal-200 transition-all">
                    <i className="pi pi-arrow-right text-xs font-bold"></i>
                  </button>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    );
  };

  if (loading || dealTours.length === 0) return null;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 animate-pulse">
            <i className="pi pi-bolt text-2xl"></i>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-800 uppercase tracking-tight">
              Ưu Đãi Giờ Chót
            </h2>
            <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              Đang diễn ra
            </div>
          </div>
        </div>
        <div className="hidden md:block">
          <Link
            href="/pages/tours"
            className="group flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-red-500 transition-colors bg-white px-5 py-2.5 rounded-full border border-slate-200 hover:border-red-100 shadow-sm"
          >
            Xem tất cả{" "}
            <i className="pi pi-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
          </Link>
        </div>
      </div>

      <Carousel
        value={dealTours}
        numVisible={4}
        numScroll={1}
        responsiveOptions={responsiveOptions}
        itemTemplate={productTemplate}
        autoplayInterval={5000}
        circular
        showIndicators={false}
        className="custom-carousel-deal -mx-2"
        pt={{
          itemsContent: { className: "py-4 pl-1" }, // Add padding to avoid shadow clipping
        }}
      />
    </div>
  );
}
