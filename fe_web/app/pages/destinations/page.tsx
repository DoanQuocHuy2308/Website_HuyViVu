"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { destinationService } from "@/services/destinationService";
import { Destination } from "@/models/Destination";
import { API_URL } from "@/models/url";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";

export default function Destinations() {
  const router = useRouter();
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  useEffect(() => {
    loadDestinations();
  }, []);

  const loadDestinations = async () => {
    try {
      const data = await destinationService.getAllDestinations();
      setDestinations(data);
    } catch (error) {
      console.error("Failed to load destinations", error);
    } finally {
      setLoading(false);
    }
  };

  // Extract unique regions
  const regions = Array.from(
    new Set(destinations.map((d) => d.region?.name).filter(Boolean))
  ).sort();

  const filteredDestinations = destinations.filter((d) => {
    const matchesSearch = d.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesRegion = selectedRegion
      ? d.region?.name === selectedRegion
      : true;
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Hero Section */}
      <div className="relative h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-teal-900/90 to-green-900/30 z-10" />
        <img
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop"
          alt="Destinations Hero"
          className="w-full h-full object-cover absolute inset-0"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-down">
            Khám Phá Điểm Đến
          </h1>
          <p className="text-teal-50 text-lg md:text-xl max-w-2xl animate-fade-in-up">
            Hơn 100+ địa điểm du lịch hấp dẫn đang chờ đón bạn. Hãy bắt đầu hành
            trình ngay hôm nay!
          </p>

          {/* Search Box */}
          <div className="mt-8 relative max-w-lg w-full animate-fade-in-up delay-100">
            <span className="p-input-icon-left w-full">
              <i className="pi pi-search text-slate-400" />
              <InputText
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm kiếm điểm đến..."
                className="w-full pl-10 py-3 rounded-full border-none shadow-lg text-slate-700"
              />
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 -mt-10 relative z-30">
        {/* Region Filter */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8 animate-fade-in-up delay-200">
          <button
            onClick={() => setSelectedRegion(null)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-md ${
              !selectedRegion
                ? "bg-teal-600 text-white shadow-teal-200"
                : "bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            Tất cả
          </button>
          {regions.map((region) => (
            <button
              key={region as string}
              onClick={() => setSelectedRegion(region as string)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-md ${
                selectedRegion === region
                  ? "bg-teal-600 text-white shadow-teal-200"
                  : "bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {region as string}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="h-64 bg-slate-200 rounded-2xl animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDestinations.map((dest) => (
              <div
                key={dest.id}
                onClick={() => router.push(`/pages/destinations/${dest.id}`)}
                className="group cursor-pointer bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 hover:-translate-y-1"
              >
                {/* Image Container */}
                <div className="relative aspect-4/3 overflow-hidden">
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
                  <img
                    src={`${API_URL}${dest.image}`}
                    alt={dest.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    onError={(e) =>
                      (e.currentTarget.src =
                        "https://via.placeholder.com/400x300?text=No+Image")
                    }
                  />
                  <div className="absolute bottom-4 left-4 right-4 z-20">
                    <h3 className="text-white font-bold text-xl drop-shadow-md group-hover:text-teal-200 transition-colors">
                      {dest.name}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <p className="text-slate-500 text-sm line-clamp-2 mb-4 h-10">
                    {dest.description || "Khám phá vẻ đẹp của " + dest.name}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-teal-600 bg-teal-50 px-3 py-1 rounded-full group-hover:bg-teal-100 transition-colors">
                      Khám phá ngay
                    </span>
                    <i className="pi pi-arrow-right text-slate-300 group-hover:text-teal-500 transition-colors"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredDestinations.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm mt-10">
            <i className="pi pi-map text-slate-300 text-6xl mb-4"></i>
            <h3 className="text-xl font-bold text-slate-700">
              Không tìm thấy điểm đến
            </h3>
            <p className="text-slate-500">
              Thử tìm kiếm với từ khóa khác xem sao.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
