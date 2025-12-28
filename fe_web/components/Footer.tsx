"use client";
import React from "react";
import Link from "next/link";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Image } from "primereact/image";

export default function Footer() {
  return (
    <footer className="relative bg-linear-to-br from-green-900 via-emerald-900 to-teal-950 text-emerald-100 pt-20 pb-10 font-sans overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-emerald-500/50 to-transparent"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-12 gap-x-8 mb-16">
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block group">
              <div className="flex items-center gap-3">
                <div className="relative w-32 h-32 flex items-center justify-center rounded-xl shadow-lg shadow-emerald-900/20 group-hover:scale-105 transition-transform duration-300 p-1">
                  <img
                    src="/favicon.png"
                    alt="HuyViVu Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-2xl text-white tracking-tight leading-none">
                    HuyViVu
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.3em] text-emerald-400 uppercase mt-1">
                    Travel & Explore
                  </span>
                </div>
              </div>
            </Link>

            <p className="text-emerald-100/80 leading-relaxed text-sm font-light max-w-sm">
              Khám phá vẻ đẹp bất tận của Việt Nam và thế giới cùng Huy Vi Vu.
              Chúng tôi kiến tạo những hành trình độc bản, mang đến trải nghiệm
              du lịch an toàn, đẳng cấp và đáng nhớ.
            </p>

            <div className="flex gap-3 pt-2">
              {[
                { icon: "facebook", color: "hover:bg-[#1877F2]" },
                { icon: "twitter", color: "hover:bg-[#1DA1F2]" },
                {
                  icon: "instagram",
                  color:
                    "hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF]",
                },
                { icon: "youtube", color: "hover:bg-[#FF0000]" },
              ].map((item) => (
                <a
                  key={item.icon}
                  href="#"
                  className={`w-10 h-10 rounded-full bg-emerald-900/50 border border-emerald-700/50 flex items-center justify-center text-emerald-200 hover:text-white hover:border-transparent transition-all duration-300 group ${item.color}`}
                  aria-label={item.icon}
                >
                  <i
                    className={`pi pi-${item.icon} text-lg group-hover:scale-110 transition-transform`}
                  ></i>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 lg:pl-4">
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Khám phá
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-emerald-500 rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Về chúng tôi", href: "/about" },
                { label: "Tour trong nước", href: "/tours?type=domestic" },
                { label: "Tour quốc tế", href: "/tours?type=international" },
                { label: "Dịch vụ Visa", href: "/services/visa" },
                { label: "Cẩm nang du lịch", href: "/blog" },
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="text-emerald-100/70 hover:text-white hover:translate-x-1 transition-all duration-200 flex items-center gap-2 text-sm"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 group-hover:bg-emerald-400 transition-colors"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Liên hệ
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-teal-500 rounded-full"></span>
            </h3>
            <ul className="space-y-5 text-sm">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-emerald-900/50 flex items-center justify-center shrink-0 border border-emerald-700/50 group-hover:border-emerald-500/50 group-hover:bg-emerald-500/10 transition-all duration-300">
                  <i className="pi pi-map-marker text-emerald-400"></i>
                </div>
                <div>
                  <p className="text-white font-medium mb-1">Trụ sở chính</p>
                  <span className="text-emerald-100/70 text-xs leading-snug block">
                    123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh, Việt Nam
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-emerald-900/50 flex items-center justify-center shrink-0 border border-emerald-700/50 group-hover:border-teal-500/50 group-hover:bg-teal-500/10 transition-all duration-300">
                  <i className="pi pi-phone text-teal-400"></i>
                </div>
                <div>
                  <p className="text-white font-medium mb-1">Hotline hỗ trợ</p>
                  <span className="text-xl font-bold text-white tracking-wide">
                    0978 320 093
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-emerald-900/50 flex items-center justify-center shrink-0 border border-emerald-700/50 group-hover:border-lime-500/50 group-hover:bg-lime-500/10 transition-all duration-300">
                  <i className="pi pi-envelope text-lime-400"></i>
                </div>
                <div>
                  <p className="text-white font-medium mb-1">Email liên hệ</p>
                  <span className="text-emerald-100/70 text-sm hover:text-white transition-colors cursor-pointer">
                    booking@huyvivu.com
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter Column - Spans 3 columns */}
          <div className="lg:col-span-3">
            <h3 className="text-white font-bold text-lg mb-6 relative inline-block">
              Đăng ký nhận tin
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-linear-to-r from-emerald-400 to-teal-500 rounded-full"></span>
            </h3>
            <div className="bg-linear-to-b from-emerald-900/50 to-teal-900/50 p-6 rounded-2xl border border-emerald-700/30 backdrop-blur-sm relative overflow-hidden group">
              <div className="absolute inset-0 bg-linear-to-r from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <p className="text-emerald-100/80 mb-5 text-sm leading-relaxed relative z-10">
                Nhận ngay voucher{" "}
                <span className="text-emerald-400 font-bold">500k</span> và
                thông tin khuyến mãi độc quyền hàng tuần.
              </p>
              <div className="flex flex-col gap-3 relative z-10">
                <div className="relative">
                  <i className="pi pi-envelope absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500"></i>
                  <InputText
                    placeholder="Địa chỉ email của bạn"
                    className="w-full bg-emerald-950/50 border-emerald-700/50 text-white placeholder-emerald-600/70 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 rounded-xl py-3 pl-10 text-sm transition-all shadow-inner"
                  />
                </div>
                <Button
                  label="Đăng Ký Ngay"
                  icon="pi pi-send"
                  className="w-full bg-linear-to-r from-emerald-600 to-teal-600 border-none hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-emerald-900/20 transition-all hover:shadow-emerald-500/30 hover:-translate-y-0.5"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-emerald-800/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-emerald-100/50">
          <p className="flex items-center gap-2">
            © 2025 <span className="text-white">Huy Vi Vu Travel</span>. Made
            with{" "}
            <i className="pi pi-heart-fill text-red-500 text-[10px] animate-pulse"></i>{" "}
            in Vietnam.
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            <Link
              href="/terms"
              className="hover:text-emerald-400 transition-colors"
            >
              Điều khoản sử dụng
            </Link>
            <Link
              href="/privacy"
              className="hover:text-emerald-400 transition-colors"
            >
              Chính sách bảo mật
            </Link>
            <Link
              href="/payment-policy"
              className="hover:text-emerald-400 transition-colors"
            >
              Chính sách thanh toán
            </Link>
            <Link
              href="/sitemap"
              className="hover:text-emerald-400 transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
