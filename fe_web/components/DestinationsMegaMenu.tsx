"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useDestinationsMegaMenu } from "@/hooks/useDestinationsMegaMenu";

interface DestinationsMegaMenuProps {
  visible: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClose: () => void;
}

export default function DestinationsMegaMenu({
  visible,
  onMouseEnter,
  onMouseLeave,
  onClose,
}: DestinationsMegaMenuProps) {
  const { activeTab, setActiveTab, currentRegions, groupedDestinations } =
    useDestinationsMegaMenu(visible);

  if (!visible) return null;

  return (
    <div
      className="absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-[95vw] max-w-7xl bg-white/95 backdrop-blur-xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] rounded-3xl z-50 animate-in fade-in slide-in-from-top-2 duration-300 border border-white/20 overflow-hidden"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="flex min-h-[450px]">
        <div className="w-72 bg-slate-50/80 p-6 flex flex-col gap-2 border-r border-slate-100">
          <div className="mb-4 px-4">
            <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">
              Khu Vực
            </span>
          </div>
          <button
            onClick={() => setActiveTab("outbound")}
            className={`w-full text-left px-5 py-4 rounded-2xl font-bold transition-all flex items-center justify-between group ${
              activeTab === "outbound"
                ? "bg-white text-teal-600 shadow-lg shadow-teal-100/50 ring-1 ring-teal-50"
                : "text-slate-500 hover:bg-white hover:text-teal-600 hover:shadow-sm"
            }`}
          >
            NƯỚC NGOÀI
            <i
              className={`pi pi-angle-right transition-transform ${
                activeTab === "outbound"
                  ? "text-teal-500 translate-x-1"
                  : "text-slate-300 opacity-0 group-hover:opacity-100"
              }`}
            ></i>
          </button>

          <button
            onClick={() => setActiveTab("inbound")}
            className={`w-full text-left px-5 py-4 rounded-2xl font-bold transition-all flex items-center justify-between group ${
              activeTab === "inbound"
                ? "bg-white text-teal-600 shadow-lg shadow-teal-100/50 ring-1 ring-teal-50"
                : "text-slate-500 hover:bg-white hover:text-teal-600 hover:shadow-sm"
            }`}
          >
            TRONG NƯỚC
            <i
              className={`pi pi-angle-right transition-transform ${
                activeTab === "inbound"
                  ? "text-teal-500 translate-x-1"
                  : "text-slate-300 opacity-0 group-hover:opacity-100"
              }`}
            ></i>
          </button>

          <div className="mt-auto relative rounded-2xl overflow-hidden h-32 group">
            <div className="absolute inset-0 bg-linear-to-t from-teal-900/80 to-transparent z-10"></div>
            <img
              src="/travel_bg.png"
              alt="Travel"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute bottom-3 left-4 z-20 text-white">
              <p className="text-[10px] font-medium opacity-80 uppercase tracking-wider">
                Khám phá ngay
              </p>
              <p className="font-bold text-lg">Mùa Hè 2025</p>
            </div>
          </div>
        </div>

        <div className="flex-1 p-10 relative">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition-colors"
          >
            <i className="pi pi-times"></i>
          </button>

          {currentRegions.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-300 gap-4">
              <i className="pi pi-compass text-5xl opacity-20"></i>
              <p>Đang cập nhật danh sách điểm đến...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-10">
              {currentRegions.map((regionName) => (
                <div key={regionName} className="group/region">
                  <h3 className="font-bol text-slate-800 mb-4 uppercase text-xs tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 group-hover/region:scale-150 transition-transform"></span>
                    {regionName}
                  </h3>
                  <ul className="space-y-2.5">
                    {groupedDestinations[regionName].map((dest) => (
                      <li key={dest.id}>
                        <Link
                          href={`/pages/destinations/${dest.id}`}
                          className="text-slate-500 hover:text-teal-600 text-sm font-medium transition-all hover:translate-x-1 flex items-center gap-2 group/link"
                          onClick={onClose}
                        >
                          <span className="w-0 overflow-hidden group-hover/link:w-2 transition-all duration-300 opacity-0 group-hover/link:opacity-100">
                            <i className="pi pi-arrow-right text-[10px]"></i>
                          </span>
                          {dest.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          <div className="absolute bottom-8 right-10">
            <Link
              href="/pages/destinations"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-teal-50 text-teal-700 rounded-full font-bold text-sm hover:bg-teal-100 transition-all"
            >
              Xem tất cả điểm đến
              <i className="pi pi-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
