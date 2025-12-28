"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

interface MenuItem {
  label: string;
  icon: string;
  href?: string;
  children?: MenuItem[];
}

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    "Quản lý Tour": true,
  });

  const toggleMenu = (label: string) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const menuItems: MenuItem[] = [
    { label: "Dashboard", icon: "pi pi-home", href: "/managers/dashboard" },
    {
      label: "Quản lý Người Dùng",
      icon: "pi pi-user",
      children: [
        {
          label: "Quản lý khách hàng",
          icon: "pi pi-user",
          href: "/managers/customers",
        },
        {
          label: "Quản lý nhân viên",
          icon: "pi pi-user",
          href: "/managers/users",
        },
      ],
    },
    {
      label: "Quản lý địa điểm",
      icon: "pi pi-map-marker",
      children: [
        {
          label: "Quản lý vùng miền",
          icon: "pi pi-map",
          href: "/managers/regions",
        },
        {
          label: "Quản lý địa điểm",
          icon: "pi pi-map-marker",
          href: "/managers/locations",
        },
      ],
    },
    {
      label: "Quản lý Tour",
      icon: "pi pi-map",
      children: [
        {
          label: "Quản lý loại Tour",
          icon: "pi pi-list",
          href: "/managers/tour_types",
        },
        {
          label: "Quản lý Tour",
          icon: "pi pi-ticket",
          href: "/managers/tours",
        },
        {
          label: "Quản lý khởi hành Tour",
          icon: "pi pi-calendar-plus",
          href: "/managers/tour_departures",
        },
        {
          label: "Quản lý lịch trình",
          icon: "pi pi-map",
          href: "/managers/tour_schedules",
        },
        {
          label: "Quản lý giá",
          icon: "pi pi-dollar",
          href: "/managers/tour_prices",
        },
        {
          label: "Quản lý ảnh",
          icon: "pi pi-images",
          href: "/managers/tour_images",
        },
        {
          label: "Quản lý đánh giá",
          icon: "pi pi-star",
          href: "/managers/tour_reviews",
        },
        {
          label: "Quản lý nội dung",
          icon: "pi pi-file-edit",
          href: "/managers/tour_notes",
        },
      ],
    },
    {
      label: "Quản lý dịch vụ",
      icon: "pi pi-cart-plus",
      children: [
        {
          label: "Quản lý loại dịch vụ",
          icon: "pi pi-list",
          href: "/managers/service_types",
        },
        {
          label: "Quản lý nhà cung cấp",
          icon: "pi pi-user",
          href: "/managers/suppliers",
        },
        {
          label: "Quản lý dịch vụ",
          icon: "pi pi-cart-plus",
          href: "/managers/services",
        },
        {
          label: "Quản lý ảnh dịch vụ",
          icon: "pi pi-images",
          href: "/managers/service_images",
        },
      ],
    },
    {
      label: "Quản lý combo",
      icon: "pi pi-cart-plus",
      href: "/managers/combos",
    },
    {
      label: "Khác",
      icon: "pi pi-equals",
      children: [
        {
          label: "Quản lý banner",
          icon: "pi pi-image",
          href: "/managers/banners",
        },
        {
          label: "Quản lý voucher",
          icon: "pi pi-ticket",
          href: "/managers/vouchers",
        },
        {
          label: "Quản lý thanh toán",
          icon: "pi pi-wallet",
          href: "/managers/payments",
        },
        {
          label: "Quản lý liên hệ",
          icon: "pi pi-envelope",
          href: "/managers/contacts",
        },
      ],
    },
    {
      label: "Booking",
      icon: "pi pi-ticket",
      href: "/managers/bookings",
    },
    {
      label: "Báo cáo & Thống kê",
      icon: "pi pi-chart-pie",
      href: "/managers/statistics",
    },
    { label: "Cài đặt", icon: "pi pi-cog", href: "/managers/settings" },
  ];

  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    const isActive = item.href ? pathname === item.href : false;
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedMenus[item.label];

    if (hasChildren) {
      return (
        <div key={item.label} className="mb-1">
          <button
            onClick={() => toggleMenu(item.label)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group font-medium text-sm text-gray-600 hover:bg-gray-50 hover:text-teal-600 ${
              isExpanded ? "bg-gray-50/50" : ""
            }`}
          >
            <div className="flex items-center gap-3">
              <i
                className={`${item.icon} text-lg text-gray-400 group-hover:text-teal-500 transition-colors`}
              />
              <span>{item.label}</span>
            </div>
            <i
              className={`pi pi-angle-down text-xs text-gray-400 transition-transform duration-200 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              isExpanded ? "max-h-96 opacity-100 mt-1" : "max-h-0 opacity-0"
            }`}
          >
            <div className="pl-4 space-y-1">
              {item.children?.map((child) => renderMenuItem(child, level + 1))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div key={item.href || item.label} className="mb-1">
        <Link
          href={item.href || "#"}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group font-medium text-sm relative overflow-hidden
                        ${
                          isActive
                            ? "bg-teal-50 text-teal-700 shadow-sm"
                            : "text-gray-600 hover:bg-gray-50 hover:text-teal-600"
                        }`}
        >
          {isActive && (
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-teal-500 rounded-r-lg" />
          )}
          <i
            className={`${item.icon} ${
              isActive
                ? "text-teal-600"
                : "text-gray-400 group-hover:text-teal-500"
            } transition-colors text-lg`}
          />
          <span>{item.label}</span>
        </Link>
      </div>
    );
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />
      <aside
        className={`h-screen w-72 bg-white border-r border-gray-100 flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)] fixed left-0 top-0 z-50 transition-transform duration-300 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-auto my-3 flex items-center px-6 border-b border-gray-50 bg-white">
          <Link
            href="/managers/dashboard"
            className="flex items-center gap-3 group"
          >
            <div className="w-20 h-20 bg-linear-to-br from-white/25 to-cyan-600 rounded-xl flex items-center overflow-hidden justify-center text-white font-bold text-lg shadow-lg shadow-teal-500/20 group-hover:scale-105 border border-cyan-700 transition-transform duration-300">
              <Image
                src="/favicon.png"
                width={100}
                height={100}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight group-hover:text-teal-600 text-teal-600 transition-colors">
                HUY VI VU
              </h1>
              <p className="text-[10px] text-gray-400 font-medium tracking-widest uppercase">
                Travel Admin
              </p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 scrollbar-hide">
          <div className="space-y-1">
            {menuItems.map((item) => renderMenuItem(item))}
          </div>
        </nav>

        <div className="p-6 border-t border-gray-50 bg-gray-50/30">
          <div className="bg-linear-to-r from-teal-500 to-cyan-600 rounded-2xl p-4 text-center text-white shadow-lg shadow-teal-500/20">
            <p className="text-xs opacity-90 mb-2">Cần hỗ trợ?</p>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md px-4 py-2 rounded-lg text-xs font-semibold transition-colors w-full">
              Liên hệ kỹ thuật
            </button>
          </div>
        </div>

        <style jsx global>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
      </aside>
    </>
  );
}
