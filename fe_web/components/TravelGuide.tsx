"use client";
import React from "react";
import { Button } from "primereact/button";

export default function TravelGuide() {
  const articles = [
    {
      title: "Top 10 bãi biển đẹp nhất Phú Quốc bạn nên ghé thăm",
      image: "/travel_bg.png",
      desc: "Khám phá những hòn đảo hoang sơ và bãi cát trắng mịn...",
      date: "24/12/2025",
    },
    {
      title: "Kinh nghiệm du lịch Đà Nẵng - Hội An cho gia đình",
      image: "/travel_bg.png",
      desc: "Lịch trình chi tiết 4 ngày 3 đêm, ăn gì, chơi đâu...",
      date: "20/12/2025",
    },
    {
      title: "Săn mây Tà Xùa - Hành trình chạm tay vào mây trời",
      image: "/travel_bg.png",
      desc: "Hướng dẫn đường đi, thời điểm săn mây đẹp nhất...",
      date: "15/12/2025",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="flex items-end justify-between mb-12">
        <div>
          <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">
            Blog Du Lịch
          </span>
          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            Cẩm Nang Vi Vu
          </h2>
        </div>
        <Button
          label="Xem thêm bài viết"
          icon="pi pi-arrow-right"
          className="p-button-text p-button-plain"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((item, i) => (
          <div key={i} className="group cursor-pointer">
            <div className="rounded-2xl overflow-hidden h-56 mb-5 relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute flex top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-600 shadow-sm">
                {item.date}
              </div>
            </div>
            <h3 className="font-bold text-xl text-slate-800 mb-3 group-hover:text-teal-600 transition-colors leading-snug">
              {item.title}
            </h3>
            <p className="text-slate-500 text-sm line-clamp-2">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
