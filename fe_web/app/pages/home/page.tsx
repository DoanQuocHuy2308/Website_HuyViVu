"use client";
import HomeBanner from "@/components/HomeBanner";
import SearchBox from "@/components/SearchBox";
import FeatureIcons from "@/components/FeatureIcons";
import PromotionalBanners from "@/components/PromotionalBanners";
import { Button } from "primereact/button";

import DiscoverSection from "@/components/DiscoverSection";
import LastMinuteDeals from "@/components/LastMinuteDeals";
import FavoriteDestinations from "@/components/FavoriteDestinations";

import { useTours } from "@/hooks/useTours";
import TourSection from "@/components/TourSection";

export default function Home() {
  const { tours, loading } = useTours();

  const domesticTours = tours.filter((t) => {
    const regionName = t.destination_id_end_destination?.region?.name;
    return (
      regionName === "Miền Bắc" ||
      regionName === "Miền Trung" ||
      regionName === "Miền Nam"
    );
  });

  const internationalTours = tours.filter((t) => {
    const regionName = t.destination_id_end_destination?.region?.name;
    return (
      regionName !== "Miền Bắc" &&
      regionName !== "Miền Trung" &&
      regionName !== "Miền Nam"
    );
  });

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <HomeBanner />
      <SearchBox />
      <FeatureIcons />
      <PromotionalBanners />

      <div className="bg-white">
        <DiscoverSection />
      </div>

      <div className="bg-sky-50/30">
        <LastMinuteDeals />
      </div>

      {/* Domestic Tours */}
      <div className="bg-white">
        <TourSection
          title="Tour Trong Nước"
          tours={domesticTours}
          icon="pi-map"
          iconColorClass="text-teal-600"
        />
      </div>

      {/* International Tours */}
      <div className="bg-slate-50">
        <TourSection
          title="Tour Nước Ngoài"
          tours={internationalTours}
          icon="pi-globe"
          iconColorClass="text-blue-600"
        />
      </div>

      <div className="bg-white">
        <FavoriteDestinations />
      </div>

      {/* Why Choose Us */}
      <div className="bg-slate-50 py-20 border-t border-slate-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Tại Sao Chọn Huy Vi Vu?
            </h2>
            <div className="w-20 h-1.5 bg-teal-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-center">
            <div className="p-8 bg-white rounded-3xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-teal-600">
                <i className="pi pi-globe text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800">
                Mạng Lưới Rộng Khắp
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Kết nối hơn 500 điểm đến trong và ngoài nước với dịch vụ đẳng
                cấp.
              </p>
            </div>
            <div className="p-8 bg-white rounded-3xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600">
                <i className="pi pi-wallet text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800">
                Giá Tốt Nhất
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Cam kết giá cạnh tranh, minh bạch và nhiều ưu đãi hấp dẫn mỗi
                ngày.
              </p>
            </div>
            <div className="p-8 bg-white rounded-3xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-rose-600">
                <i className="pi pi-users text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800">
                Hỗ Trợ 24/7
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Đội ngũ tư vấn viên nhiệt tình luôn sẵn sàng hỗ trợ bạn mọi lúc
                mọi nơi.
              </p>
            </div>
            <div className="p-8 bg-white rounded-3xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-amber-600">
                <i className="pi pi-verified text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800">
                Uy Tín Hàng Đầu
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Thương hiệu du lịch được tin dùng nhất năm 2025 với hàng ngàn
                đánh giá tốt.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
