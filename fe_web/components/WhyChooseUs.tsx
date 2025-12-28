"use client";
import React from "react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: "pi-globe",
      color: "text-blue-600",
      bg: "bg-blue-50",
      title: "Mạng Lưới Rộng Khắp",
      desc: "Hơn 500 điểm đến trong và ngoài nước, kết nối bạn với những trải nghiệm tuyệt vời nhất trên toàn thế giới.",
    },
    {
      icon: "pi-wallet",
      color: "text-teal-600",
      bg: "bg-teal-50",
      title: "Giá Tốt Nhất & Minh Bạch",
      desc: "Cam kết giá cạnh tranh, không phí ẩn. Nhiều ưu đãi độc quyền dành riêng cho thành viên HuyViVu.",
    },
    {
      icon: "pi-shield",
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      title: "Thanh Toán An Toàn",
      desc: "Hệ thống bảo mật tiêu chuẩn quốc tế (PCI DSS). Đa dạng phương thức thanh toán linh hoạt và an toàn.",
    },
    {
      icon: "pi-heart",
      color: "text-rose-600",
      bg: "bg-rose-50",
      title: "Hỗ Trợ Tận Tâm 24/7",
      desc: "Đội ngũ chuyên viên giàu kinh nghiệm luôn sẵn sàng đồng hành và giải quyết mọi vấn đề của bạn mọi lúc.",
    },
  ];

  return (
    <div className="bg-slate-50 py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-slate-200 to-transparent"></div>
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-teal-500/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 -right-24 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-800 mb-6 tracking-tight">
            Tại Sao Chọn <span className="text-teal-600">HuyViVu?</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Chúng tôi không chỉ bán tour, chúng tôi mang đến những hành trình
            hạnh phúc và kỷ niệm vô giá cho mỗi chuyến đi của bạn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-4xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 hover:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-300"
            >
              <div
                className={`w-20 h-20 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center mb-8 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-sm`}
              >
                <i className={`pi ${item.icon} text-3xl`}></i>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4 text-center group-hover:text-teal-600 transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed text-center">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
