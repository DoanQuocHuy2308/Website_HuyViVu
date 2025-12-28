"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "../hooks/auth";
import { Users } from "../models/Users";
import { useRouter } from "next/navigation";
import { Menu } from "primereact/menu";
import { API_URL } from "@/models/url";

export default function TopBar() {
  const { logout } = useAuth();
  const router = useRouter();
  const [user, setUser] = useState<Users | null>(null);
  const menuRef = React.useRef<Menu>(null);

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        setUser(JSON.parse(userStr));
      } catch (e) {
        console.error("Parse user error", e);
      }
    }
  }, []);

  const userItems = [
    {
      label: "Hồ sơ",
      icon: "pi pi-user",
      command: () => router.push("/pages/profile"),
    },
    {
      label: "Kho voucher",
      icon: "pi pi-ticket",
      command: () => router.push("/pages/my_vouchers"),
    },
    {
      label: "Đăng xuất",
      icon: "pi pi-sign-out",
      command: () => {
        logout();
        setUser(null);
      },
    },
  ];

  return (
    <div className="bg-linear-to-r from-green-600 via-green-900 to-green-800 text-white py-2.5 px-4 md:px-8 flex justify-between items-center text-sm font-medium z-50 relative shadow-md">
      <div className="flex items-center gap-6">
        <span className="font-extrabold tracking-widest uppercase text-white drop-shadow-sm flex items-center gap-2 group cursor-pointer">
          <i className="pi pi-compass text-teal-200 group-hover:rotate-180 transition-transform duration-700"></i>
          <span className="bg-clip-text text-transparent bg-linear-to-r from-white to-teal-100 group-hover:from-teal-100 group-hover:to-white transition-all duration-500">
            Huy Vi Vu
          </span>
        </span>
        <span className="hidden md:inline text-white/30 h-4 w-px bg-white/30"></span>
        <div className="hidden md:flex items-center gap-2 hover:text-cyan-100 transition-colors cursor-pointer group">
          <div className="bg-white/20 p-1.5 rounded-full group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300">
            <i className="pi pi-phone text-xs animate-tada"></i>
          </div>
          <span>
            Hotline:{" "}
            <span className="font-extrabold tracking-wide group-hover:text-yellow-300 transition-colors duration-300">
              0978 320 093
            </span>
          </span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-2 hover:text-cyan-100 transition-colors cursor-pointer group">
          <div className="bg-white/20 p-1.5 rounded-full group-hover:bg-white/30 transition-colors">
            <i className="pi pi-envelope text-xs"></i>
          </div>
          <span className="group-hover:underline decoration-teal-300 underline-offset-4 decoration-2 transition-all">
            support@huyvivu.com
          </span>
        </div>
        <span className="text-white/30 h-4 w-px bg-white/30"></span>
        {user ? (
          <>
            <div
              className="flex items-center gap-3 cursor-pointer hover:bg-white/10 py-1.5 px-4 rounded-full transition-all border border-transparent hover:border-white/20"
              onClick={(e) => menuRef.current?.toggle(e)}
            >
              {user.avatar ? (
                <img
                  src={API_URL + user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full border-2 border-white/50 object-cover shadow-sm"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-linear-to-br from-white to-teal-100 text-teal-700 flex items-center justify-center text-sm shadow-sm border-2 border-white/50">
                  {user.name}
                </div>
              )}
              <div className="flex flex-col items-start leading-none gap-0.5">
                <span className="font-bold text-xs">Xin chào,</span>
                <span className=" truncate max-w-[100px] text-teal-100">
                  {user.name}
                </span>
              </div>
              <i className="pi pi-angle-down text-[10px] opacity-70 ml-1"></i>
            </div>
            <Menu
              model={userItems}
              popup
              ref={menuRef}
              className="mt-2 w-56 rounded-xl shadow-xl border-none"
            />
          </>
        ) : (
          <Link
            href="/auth/login"
            className="flex items-center gap-2 hover:bg-white/20 py-2 px-5 rounded-full transition-all font-bold bg-white/10 border border-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] shadow-inner transform active:scale-95 duration-200"
          >
            <i className="pi pi-sign-in text-xs"></i>
            <span>Đăng nhập</span>
          </Link>
        )}
      </div>
    </div>
  );
}
