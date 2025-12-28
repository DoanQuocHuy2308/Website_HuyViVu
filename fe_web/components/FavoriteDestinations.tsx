"use client";
import React, { useState } from "react";
import { useDestinationsMegaMenu } from "@/hooks/useDestinationsMegaMenu"; // Reusing grouping logic
import Link from "next/link";
import { Destination } from "@/models/Destination";
import { API_URL } from "@/models/url";

export default function FavoriteDestinations() {
  const { groupedDestinations, loading } = useDestinationsMegaMenu(true);
  // Get all unique region names
  const regions = Object.keys(groupedDestinations);
  const [activeRegion, setActiveRegion] = useState<string>(regions[0] || "");

  // Update active region when data loads
  React.useEffect(() => {
    if (regions.length > 0 && !activeRegion) {
      setActiveRegion(regions[0]);
    }
  }, [regions, activeRegion]);

  if (loading || regions.length === 0) return null;

  const currentDestinations = groupedDestinations[activeRegion] || [];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-center text-teal-800 uppercase mb-4">
          Điểm Đến Yêu Thích
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Hãy chọn một điểm đến du lịch nổi tiếng dưới đây để khám phá các
          chuyến đi độc quyền của chúng tôi với mức giá vô cùng hợp lý.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {regions.map((region) => (
          <button
            key={region}
            onClick={() => setActiveRegion(region)}
            className={`px-6 py-2 rounded-full font-bold transition-all ${
              activeRegion === region
                ? "bg-teal-600 text-white shadow-lg shadow-teal-200"
                : "bg-gray-100 text-gray-500 hover:bg-white hover:text-teal-600 hover:shadow-md"
            }`}
          >
            {region}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {currentDestinations.map((dest) => (
          <Link
            href={`/pages/destinations/${dest.id}`}
            key={dest.id}
            className="group relative rounded-2xl overflow-hidden h-64 md:h-80 shadow-md hover:shadow-2xl transition-all duration-500"
          >
            <img
              src={dest.image ? `${API_URL}${dest.image}` : "/travel_bg.png"}
              alt={dest.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={(e) => (e.currentTarget.src = "/travel_bg.png")}
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>

            <div className="absolute bottom-0 left-0 w-full p-6 text-center transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-2">
                {dest.name}
              </h3>
              <span className="inline-block w-0 h-0.5 bg-teal-400 group-hover:w-12 transition-all duration-500"></span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
