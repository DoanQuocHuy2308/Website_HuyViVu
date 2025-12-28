"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sidebar } from "primereact/sidebar";
import { Button } from "primereact/button";
import { Ripple } from "primereact/ripple";

import DestinationsMegaMenu from "./DestinationsMegaMenu";

import { useNavbar } from "@/hooks/useNavbar";

export default function Navbar() {
  const {
    visible,
    setVisible,
    showDestinationsMenu,
    setShowDestinationsMenu,
    showMenu,
    hideMenu,
    isActive,
  } = useNavbar();

  const navLinks = [
    { label: "Trang Chủ", href: "/pages/home" },
    { label: "Tour Du Lịch", href: "/pages/tours" },
    { label: "Điểm Đến", href: "/pages/destinations", hasMegaMenu: true },
    { label: "Dịch Vụ", href: "/pages/services" },
    { label: "Khuyến Mãi", href: "/pages/vouchers" },
    { label: "Tin Tức", href: "/pages/news" },
    { label: "Liên Hệ", href: "/pages/contact" },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-2xl border-b border-white/20 sticky top-0 z-40 shadow-sm transition-all duration-500 supports-backdrop-blur:bg-white/60">
      <div className="container mx-auto px-6 md:px-12 h-[90px] flex items-center justify-between">
        <Link href="/pages/home" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute -inset-2 bg-linear-to-tr from-teal-500/20 to-cyan-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img
              src="/favicon.png"
              alt="HuyViVu"
              className="w-32 h-32 object-contain drop-shadow-sm relative z-10 group-hover:-rotate-12 transition-transform duration-500"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-2xl leading-none text-slate-800 tracking-tight group-hover:text-teal-600 transition-colors duration-300">
              HuyViVu
            </span>
            <span className="text-[10px] text-slate-400 font-bold tracking-[0.25em] uppercase mt-0.5 group-hover:tracking-[0.35em] transition-all duration-500">
              Travel
            </span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-1 bg-white/50 p-1.5 rounded-full border border-white/20 shadow-sm backdrop-blur-md">
          {navLinks.map((link) => (
            <div
              key={link.href}
              className="relative"
              onMouseEnter={link.hasMegaMenu ? showMenu : undefined}
              onMouseLeave={link.hasMegaMenu ? hideMenu : undefined}
            >
              <Link
                href={link.href}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 relative overflow-hidden group block ${
                  isActive(link.href)
                    ? "text-teal-600 bg-teal-50/80 shadow-inner"
                    : "text-slate-500 hover:text-teal-600 hover:bg-white/60"
                }`}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-teal-500 rounded-full"></span>
                )}
              </Link>
            </div>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3 ml-4">
          <Link href="/pages/favorites">
            <Button
              icon={
                isActive("/pages/favorites")
                  ? "pi pi-heart-fill"
                  : "pi pi-heart"
              }
              rounded
              className={`w-11 h-11 transition-all duration-300 shadow-sm ${
                isActive("/pages/favorites")
                  ? "bg-rose-500! text-white! border-rose-500! shadow-rose-200"
                  : "bg-white! text-rose-500! border-rose-100! hover:bg-rose-500! hover:text-white! hover:border-rose-500! hover:shadow-rose-200"
              }`}
              tooltip="Tour yêu thích"
              tooltipOptions={{ position: "bottom" }}
            />
          </Link>
        </div>

        <Button
          icon="pi pi-bars"
          text
          rounded
          className="lg:hidden text-slate-600 hover:text-teal-600 hover:bg-teal-50 w-11 h-11 border border-transparent hover:border-teal-100 transition-all duration-300"
          onClick={() => setVisible(true)}
        />
      </div>

      <Sidebar
        visible={visible}
        onHide={() => setVisible(false)}
        position="right"
        className="w-[320px] bg-white/95 backdrop-blur-xl border-l border-white/20 shadow-2xl"
        maskClassName="backdrop-blur-sm bg-slate-900/20"
      >
        <div className="flex flex-col h-full font-sans">
          <div className="mb-8 flex flex-col items-center pt-8 border-b border-slate-100 pb-8 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-teal-500 to-cyan-500"></div>
            <img
              src="/favicon.png"
              alt="Logo"
              className="w-32 h-20 mb-4 drop-shadow-xl"
            />
            <span className="font-black text-3xl text-slate-800 tracking-tight">
              HuyViVu
            </span>
            <span className="text-xs text-teal-500 font-bold tracking-[0.3em] uppercase mt-2">
              Premium Travel
            </span>
          </div>

          <div className="flex flex-col gap-3 overflow-y-auto flex-1 px-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setVisible(false)}
                className={`p-4 rounded-2xl flex items-center gap-4 transition-all duration-300 border ${
                  isActive(link.href)
                    ? "bg-teal-50/80 border-teal-100 text-teal-700 font-bold shadow-sm"
                    : "border-transparent hover:bg-slate-50 text-slate-500 hover:text-teal-600 font-medium"
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors shadow-sm ${
                    isActive(link.href)
                      ? "bg-white text-teal-600"
                      : "bg-white text-slate-400"
                  }`}
                >
                  <i
                    className={`pi ${
                      isActive(link.href) ? "pi-star-fill" : "pi-angle-right"
                    } text-sm`}
                  ></i>
                </span>
                <span className="flex-1 text-base tracking-wide">
                  {link.label}
                </span>
              </Link>
            ))}

            <Link
              href="/pages/favorites"
              onClick={() => setVisible(false)}
              className={`p-4 rounded-2xl flex items-center gap-4 transition-all duration-300 border ${
                isActive("/pages/favorites")
                  ? "bg-red-50/80 border-red-100 text-red-600 font-bold shadow-sm"
                  : "border-transparent hover:bg-red-50 text-slate-500 hover:text-red-500 font-medium"
              }`}
            >
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors shadow-sm ${
                  isActive("/pages/favorites")
                    ? "bg-white text-red-500"
                    : "bg-white text-slate-400"
                }`}
              >
                <i
                  className={`pi ${
                    isActive("/pages/favorites") ? "pi-heart-fill" : "pi-heart"
                  } text-sm`}
                ></i>
              </span>
              <span className="flex-1 text-base tracking-wide">
                Tour Yêu Thích
              </span>
            </Link>
          </div>

          <div className="mt-auto p-6 m-4 bg-linear-to-br from-slate-900 to-slate-800 rounded-3xl text-center text-white relative overflow-hidden shadow-lg group cursor-pointer">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-teal-500/20 rounded-full blur-2xl group-hover:bg-teal-500/30 transition-colors"></div>
            <p className="text-sm font-medium text-slate-400 mb-1 relative z-10">
              Tổng đài hỗ trợ 24/7
            </p>
            <p className="text-2xl font-bold text-teal-400 relative z-10">
              0978 320 093
            </p>
          </div>
        </div>
      </Sidebar>
      <DestinationsMegaMenu
        visible={showDestinationsMenu}
        onMouseEnter={showMenu}
        onMouseLeave={hideMenu}
        onClose={() => setShowDestinationsMenu(false)}
      />
    </nav>
  );
}
