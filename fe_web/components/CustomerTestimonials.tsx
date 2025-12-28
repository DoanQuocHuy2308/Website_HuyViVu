"use client";
import React from "react";
import { Carousel } from "primereact/carousel";

export default function CustomerTestimonials() {
  const reviews = [
    {
      name: "Nguyễn Thị Mai",
      role: "Khách hàng thân thiết",
      content:
        "Chuyến đi tuyệt vời! Hướng dẫn viên rất nhiệt tình và chu đáo. Tôi chắc chắn sẽ quay lại HuyViVu cho kỳ nghỉ tiếp theo.",
      avatar: "https://i.pravatar.cc/150?img=1",
      rating: 5,
    },
    {
      name: "Trần Minh Tuấn",
      role: "Doanh nhân",
      content:
        "Dịch vụ đẳng cấp, chuyên nghiệp từ khâu tư vấn đến khi kết thúc hành trình. Rất hài lòng với trải nghiệm này.",
      avatar: "https://i.pravatar.cc/150?img=12",
      rating: 5,
    },
    {
      name: "Lê Ngọc Hân",
      role: "Travel Blogger",
      content:
        "HuyViVu luôn mang đến những điểm đến mới lạ và thú vị. Giá cả rất hợp lý so với chất lượng dịch vụ 5 sao.",
      avatar: "https://i.pravatar.cc/150?img=5",
      rating: 4,
    },
  ];

  const template = (review: any) => {
    return (
      <div className="px-4 py-8">
        <div className="bg-white p-8 rounded-3xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] border border-slate-100 text-center relative mt-10">
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full border-4 border-white shadow-lg overflow-hidden">
            <img
              src={review.avatar}
              alt={review.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-8 mb-4 flex justify-center gap-1 text-yellow-400 text-sm">
            {[...Array(review.rating)].map((_, i) => (
              <i key={i} className="pi pi-star-fill"></i>
            ))}
          </div>

          <p className="text-slate-600 italic leading-relaxed mb-6">
            "{review.content}"
          </p>

          <div>
            <h4 className="font-bold text-slate-800 text-lg">{review.name}</h4>
            <span className="text-teal-600 text-xs font-semibold uppercase">
              {review.role}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-sky-50 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-sky-900 uppercase tracking-tight">
            Khách Hàng Nói Gì?
          </h2>
        </div>
        <Carousel
          value={reviews}
          numVisible={3}
          numScroll={1}
          responsiveOptions={[
            { breakpoint: "1024px", numVisible: 2, numScroll: 1 },
            { breakpoint: "768px", numVisible: 1, numScroll: 1 },
          ]}
          itemTemplate={template}
          circular
          autoplayInterval={6000}
          showIndicators={false}
        />
      </div>
    </div>
  );
}
