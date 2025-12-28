"use client";
import React from "react";
import { Tour } from "@/models/Tour";
import { Carousel } from "primereact/carousel";
import Link from "next/link";
import { API_URL } from "@/models/url";
import { Button } from "primereact/button";

interface TourSectionProps {
  title: string;
  tours: Tour[];
  icon: string;
  iconColorClass: string;
}

export default function TourSection({
  title,
  tours,
  icon,
  iconColorClass,
}: TourSectionProps) {
  const responsiveOptions = [
    { breakpoint: "1400px", numVisible: 4, numScroll: 1 },
    { breakpoint: "1199px", numVisible: 3, numScroll: 1 },
    { breakpoint: "767px", numVisible: 2, numScroll: 1 },
    { breakpoint: "575px", numVisible: 1, numScroll: 1 },
  ];

  const productTemplate = (tour: Tour) => {
    // Determine price (simplified logic from LastMinuteDeals)
    const activeDepartures =
      tour.tour_departures?.filter(
        (d) => new Date(d.departure_date) > new Date()
      ) || [];
    activeDepartures.sort(
      (a, b) =>
        new Date(a.departure_date).getTime() -
        new Date(b.departure_date).getTime()
    );

    const price =
      activeDepartures.length > 0 ? activeDepartures[0].adult_price : 0;
    const formattedPrice =
      price > 0 ? Number(price).toLocaleString("vi-VN") + " ₫" : "Liên hệ";

    return (
      <div className="px-3 h-full pb-2">
        <Link href={`/pages/tours/${tour.id}`} className="block h-full">
          <div className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col overflow-hidden">
            <div className="relative h-48 overflow-hidden">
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
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-slate-700 shadow-sm">
                {tour.duration_days}N{tour.duration_nights}Đ
              </div>
            </div>

            <div className="p-4 flex flex-col flex-1">
              <div className="flex items-center gap-1 text-xs text-slate-500 mb-2">
                <i className="pi pi-map-marker text-teal-500"></i>
                {tour.destination_id_end_destination?.name}
              </div>

              <h4 className="font-bold text-slate-800 text-sm mb-3 line-clamp-2 min-h-[40px] group-hover:text-teal-600 transition-colors">
                {tour.name}
              </h4>

              <div className="mt-auto flex items-center justify-between pt-3 border-t border-slate-50">
                <div className="text-red-500 font-bold text-lg">
                  {formattedPrice}
                </div>
                <Button
                  icon="pi pi-arrow-right"
                  rounded
                  text
                  className="w-8! h-8! p-0! hover:bg-teal-50 text-slate-400 hover:text-teal-600"
                />
              </div>
            </div>
          </div>
        </Link>
      </div>
    );
  };

  if (!tours || tours.length === 0) return null;

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconColorClass
                .replace("text-", "bg-")
                .replace("600", "100")} ${iconColorClass}`}
            >
              <i className={`pi ${icon} text-xl`}></i>
            </div>
            <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
          </div>
          <Link
            href="/pages/tours"
            className="text-slate-500 hover:text-teal-600 text-sm font-medium flex items-center gap-1 transition-colors"
          >
            Xem thêm <i className="pi pi-chevron-right text-xs"></i>
          </Link>
        </div>

        <Carousel
          value={tours}
          numVisible={4}
          numScroll={1}
          responsiveOptions={responsiveOptions}
          itemTemplate={productTemplate}
          circular
          autoplayInterval={6000}
          showIndicators={false}
          className="-mx-3"
        />
      </div>
    </div>
  );
}
