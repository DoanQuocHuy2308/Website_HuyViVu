"use client";
import React from "react";
import Link from "next/link";

export default function FeatureIcons() {
  const features = [
    {
      label: "WORLD CUP 2026",
      icon: "pi pi-trophy",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "TẾT NGUYÊN ĐÁN",
      icon: "pi pi-star",
      color: "text-red-500",
      bg: "bg-red-50",
    },
    {
      label: "HOA ANH ĐÀO",
      icon: "pi pi-palette",
      color: "text-pink-500",
      bg: "bg-pink-50",
    }, // Using generic palette as flower substitute
    {
      label: "LỄ 30-04",
      icon: "pi pi-globe",
      color: "text-sky-500",
      bg: "bg-sky-50",
    },
    {
      label: "ƯU ĐÃI ONLINE",
      icon: "pi pi-mobile",
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
    {
      label: "TIÊU CHUẨN VIP",
      icon: "pi pi-verified",
      color: "text-emerald-500",
      bg: "bg-emerald-50",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-8 max-w-5xl mx-auto justify-items-center">
        {features.map((feature, index) => (
          <div
            key={index}
            className="group flex flex-col items-center gap-2 cursor-pointer"
          >
            <div
              className={`w-16 h-16 md:w-20 md:h-20 rounded-3xl ${feature.bg} flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-teal-100 shadow-sm border border-white relative overflow-hidden`}
            >
              <div className="absolute top-0 left-0 w-full h-full bg-linear-to-tr from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <i
                className={`${feature.icon} text-2xl md:text-3xl ${feature.color} drop-shadow-sm`}
              ></i>
            </div>
            <span className="text-[11px] md:text-xs font-bold text-center text-slate-500 group-hover:text-teal-600 transition-colors uppercase tracking-wider max-w-[100px] leading-tight">
              {feature.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
