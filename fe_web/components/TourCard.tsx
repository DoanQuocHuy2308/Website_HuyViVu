"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "primereact/button";
import { favoriteService } from "@/services/favoriteService";
import { useRouter } from "next/navigation";

interface TourCardProps {
  tour: any;
  onRemove?: (tourId: string) => void;
}

export default function TourCard({ tour, onRemove }: TourCardProps) {
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(false);
  const [loadingFav, setLoadingFav] = useState(false);

  useEffect(() => {
    const checkFav = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        const status = await favoriteService.checkFavorite(tour.id);
        setIsFavorite(status);
      }
    };
    checkFav();
  }, [tour.id]);

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/auth/login");
      return;
    }

    setLoadingFav(true);
    try {
      if (isFavorite) {
        await favoriteService.removeFavorite(tour.id);
        setIsFavorite(false);
        if (onRemove) {
          onRemove(tour.id);
        }
      } else {
        await favoriteService.addFavorite(tour.id);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error("Error toggling favorite", error);
    } finally {
      setLoadingFav(false);
    }
  };

  const nextDeparture =
    tour.tour_departures?.find(
      (d: any) => new Date(d.departure_date) > new Date()
    ) || tour.tour_departures?.[0];

  const price = nextDeparture?.adult_price || 5000000;
  const oldPrice = Number(price) * 1.2;

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 overflow-hidden flex flex-col h-full">
      <Link href={`/pages/tours/${tour.id}`}>
        <div className="relative h-56 overflow-hidden shrink-0">
          <img
            src={`http://localhost:3000${
              tour.tour_images?.[0]?.image_url || "/travel_bg.png"
            }`}
            alt={tour.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div
            onClick={handleToggleFavorite}
            className={`absolute top-3 left-3 w-8 h-8 backdrop-blur-md rounded-full flex items-center justify-center transition-all cursor-pointer z-10 ${
              isFavorite
                ? "bg-red-500 text-white hover:bg-white hover:text-red-500 shadow-red-200 shadow-lg"
                : "bg-black/30 text-white hover:bg-red-500 hover:scale-110"
            }`}
          >
            {loadingFav ? (
              <i className="pi pi-spin pi-spinner text-xs"></i>
            ) : (
              <i
                className={`pi ${isFavorite ? "pi-heart-fill" : "pi-heart"}`}
              ></i>
            )}
          </div>

          <div className="absolute bottom-3 left-3 flex items-center gap-2 w-[calc(100%-24px)]">
            <div className="bg-blue-600 text-white text-[10px] uppercase font-bold px-2 py-1 rounded flex items-center gap-1 shadow-md">
              <i className="pi pi-stopwatch"></i> Giờ chót
            </div>
            <div className="bg-white text-red-600 text-xs font-bold px-3 py-1 rounded flex-1 text-center shadow-md">
              <span className="text-slate-500 font-normal mr-1">TĐ:</span> 1
              Ngày 19:33:38
            </div>
          </div>
        </div>
        <div className="p-4 flex flex-col flex-1">
          <h3
            className="font-bold text-slate-800 text-base mb-3 line-clamp-2 h-12 hover:text-teal-600 transition-colors cursor-pointer"
            title={tour.name}
          >
            {tour.name}
          </h3>

          <div className="space-y-2 text-sm text-slate-600 mb-4">
            <div className="flex items-center gap-2">
              <i className="pi pi-ticket text-slate-400 w-4"></i>
              <span className="truncate">
                {tour.id.substring(0, 8).toUpperCase()}-
                {(nextDeparture?.departure_date || "").slice(0, 10)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <i className="pi pi-map-marker text-slate-400 w-4"></i>
              <span>
                Khởi hành:{" "}
                <span className="font-semibold text-blue-600">
                  {tour.destination_id_start_destination?.name ||
                    "TP. Hồ Chí Minh"}
                </span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <i className="pi pi-calendar text-slate-400 w-4"></i>
              <span>
                Ngày khởi hành:{" "}
                {new Date(
                  nextDeparture?.departure_date || Date.now()
                ).toLocaleDateString("vi-VN")}
              </span>
            </div>

            <div className="flex items-center justify-between mt-1 pt-2 border-t border-dashed border-slate-100">
              <div className="flex items-center gap-2">
                <i className="pi pi-clock text-slate-400 w-4"></i>
                <span>
                  {tour.duration_days}N{tour.duration_nights}Đ
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs">
                <i className="pi pi-users text-slate-400"></i>
                <span>
                  Số chỗ còn:{" "}
                  <span className="text-red-600 font-bold text-sm">
                    {nextDeparture?.available_seats || 5}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="mt-auto">
            <div className="flex items-end justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs mb-0.5">
                  <span className="text-slate-400">Giá từ:</span>
                  <span className="text-slate-400 line-through decoration-slate-400">
                    {Number(oldPrice).toLocaleString("vi-VN")}đ
                  </span>
                </div>
                <div className="text-xl font-bold text-red-600 leading-none">
                  {Number(price).toLocaleString("vi-VN")}{" "}
                  <span className="text-sm underline">đ</span>
                </div>
              </div>
              <Button
                label="Đặt ngay"
                className="p-button-outlined p-button-danger text-sm font-bold px-4 py-2 h-9 border-red-500 text-red-500 hover:bg-red-50"
              />
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
