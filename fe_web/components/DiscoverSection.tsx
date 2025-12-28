"use client";
import React from "react";
import Link from "next/link";
import { Button } from "primereact/button";

export default function DiscoverSection() {
  const items = [
    {
      title: "TOUR CARAVAN THÚ VỊ TRÊN KHẮP NẺO ĐƯỜNG",
      image: "/Sydney2.jpg", 
      link: "/tours?type=caravan",
      bgClass: "col-span-1 md:col-span-1",
    },
    {
      title: "DU LỊCH THĂM THÂN TẠI ÚC - MỸ - CANADA",
      image: "/New York2.jpg",
      link: "/tours?type=visiting",
      bgClass: "col-span-1 md:col-span-1",
    },
    {
      title: "TỰ HÀO NÉT VIỆT - ƯU ĐÃI KÍCH CẦU DU LỊCH",
      image: "/hoian5.jpg", 
      link: "/tours?type=domestic",
      bgClass: "col-span-1 md:col-span-1",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-10">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold text-slate-800 mb-4 relative inline-block">
            KHÁM PHÁ SẢN PHẨM HUY VI VU
            <div className="h-1 bg-linear-to-r from-teal-500 to-cyan-500 w-1/2 mt-2 rounded-full"></div>
          </h2>
          <p className="text-slate-500 mt-2 leading-relaxed">
            Trải nghiệm những hành trình được thiết kế riêng biệt, đẳng cấp và
            đầy cảm hứng.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex gap-2">
          <Link
            href="/tours"
            className="text-sm font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1 transition-colors"
          >
            Xem tất cả sản phẩm <i className="pi pi-arrow-right text-xs"></i>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 min-h-[380px]">
        {/* Large Item - Caravan */}
        <Link
          href={items[0].link}
          className="md:col-span-2 md:row-span-2 group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
        >
          <img
            src={items[0].image}
            alt={items[0].title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            onError={(e) => (e.currentTarget.src = "/travel_bg.png")}
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
          <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
            <span className="inline-block px-3 py-1 bg-teal-500/90 backdrop-blur-md text-white text-xs font-bold rounded-full mb-3 shadow-lg">
              New Trend
            </span>
            <h3 className="text-white font-bold text-2xl md:text-3xl leading-tight mb-2">
              {items[0].title}
            </h3>
            <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2">
              Khám phá những cung đường tuyệt đẹp với trải nghiệm lái xe đầy
              phấn khích.
            </p>
          </div>
        </Link>

        {/* Secondary Item 1 - Visiting */}
        <Link
          href={items[1].link}
          className="md:col-span-2 group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
        >
          <img
            src={items[1].image}
            alt={items[1].title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            onError={(e) => (e.currentTarget.src = "/travel_bg.png")}
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <h3 className="text-white font-bold text-lg md:text-xl leading-snug mb-1">
              {items[1].title}
            </h3>
            <span className="w-10 h-1 bg-teal-500 block rounded-full group-hover:w-20 transition-all duration-500"></span>
          </div>
        </Link>

        {/* Secondary Item 2 - Domestic */}
        <Link
          href={items[2].link}
          className="md:col-span-2 group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
        >
          <img
            src={items[2].image}
            alt={items[2].title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            onError={(e) => (e.currentTarget.src = "/travel_bg.png")}
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <h3 className="text-white font-bold text-lg md:text-xl leading-snug mb-1">
              {items[2].title}
            </h3>
            <span className="w-10 h-1 bg-amber-500 block rounded-full group-hover:w-20 transition-all duration-500"></span>
          </div>
        </Link>
      </div>
    </div>
  );
}
