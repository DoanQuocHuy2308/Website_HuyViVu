"use client";
import React from "react";
import { Button } from "primereact/button";

export default function Newsletter() {
  return (
    <div className="bg-teal-600 py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/travel_bg.png')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Đừng Bỏ Lỡ Ưu Đãi!
        </h2>
        <p className="text-teal-100 text-lg mb-10 max-w-2xl mx-auto">
          Đăng ký nhận bản tin để cập nhật những địa điểm du lịch mới nhất và
          nhận voucher giảm giá 10% cho chuyến đi đầu tiên.
        </p>

        <div className="flex bg-white p-2 rounded-full max-w-lg mx-auto shadow-2xl">
          <input
            type="email"
            placeholder="Nhập email của bạn..."
            className="flex-1 px-6 py-3 rounded-full outline-none text-slate-700 bg-transparent"
          />
          <Button
            label="Đăng ký"
            className="rounded-full bg-teal-800 text-white font-bold px-8 hover:bg-teal-900 border-none"
          />
        </div>
      </div>
    </div>
  );
}
