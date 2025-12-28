"use client";
import { Toast } from "primereact/toast";
import React, { useEffect, useRef, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { favoriteService } from "@/services/favoriteService";
import { Tour } from "@/models/Tour";
import TourCard from "@/components/TourCard";
import { Button } from "primereact/button";
import { ProgressSpinner } from "primereact/progressspinner";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";

export default function Favorites() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const toast = useRef<Toast>(null);

  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<string | null>(
    null
  );
  const [sortOption, setSortOption] = useState<string>("newest");

  useEffect(() => {
    // Check auth
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/auth/login");
      return;
    }
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const data = await favoriteService.getMyFavorites();
      setFavorites(data);
    } catch (error) {
      console.error("Failed to load favorites", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = (tourId: string) => {
    setFavorites((prev) => prev.filter((fav) => fav.tour.id !== tourId));
    toast.current?.show({
      severity: "success",
      summary: "Thành công",
      detail: "Đã xóa tour khỏi danh sách yêu thích",
      life: 3000,
    });
  };

  // Extract raw tour list
  const rawTours = useMemo(
    () => favorites.map((fav) => fav.tour).filter(Boolean),
    [favorites]
  );

  // Derive unique Regions and Destinations from the raw list
  const uniqueRegions = useMemo(() => {
    const regions = rawTours
      .map((t) => t.destination_id_end_destination?.region?.name)
      .filter(Boolean);
    return Array.from(new Set(regions)).map((r) => ({ label: r, value: r }));
  }, [rawTours]);

  const uniqueDestinations = useMemo(() => {
    let dests = rawTours;
    if (selectedRegion) {
      dests = dests.filter(
        (t) => t.destination_id_end_destination?.region?.name === selectedRegion
      );
    }
    const names = dests
      .map((t) => t.destination_id_end_destination?.name)
      .filter(Boolean);
    return Array.from(new Set(names)).map((n) => ({ label: n, value: n }));
  }, [rawTours, selectedRegion]);

  // Filter and Sort Logic
  const filteredTours = useMemo(() => {
    let result = [...rawTours];

    // Search
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter((t) => t.name.toLowerCase().includes(lower));
    }

    // Region
    if (selectedRegion) {
      result = result.filter(
        (t) => t.destination_id_end_destination?.region?.name === selectedRegion
      );
    }

    // Destination
    if (selectedDestination) {
      result = result.filter(
        (t) => t.destination_id_end_destination?.name === selectedDestination
      );
    }

    // Sort
    result.sort((a, b) => {
      const priceA = a.tour_departures?.[0]?.adult_price || 0;
      const priceB = b.tour_departures?.[0]?.adult_price || 0;

      switch (sortOption) {
        case "price_asc":
          return priceA - priceB;
        case "price_desc":
          return priceB - priceA;
        case "name_asc":
          return a.name.localeCompare(b.name);
        default: // newest (default from backend usually, or just keep order)
          return 0;
      }
    });

    return result;
  }, [rawTours, searchTerm, selectedRegion, selectedDestination, sortOption]);

  const sortOptions = [
    { label: "Mới nhất", value: "newest" },
    { label: "Giá thấp đến cao", value: "price_asc" },
    { label: "Giá cao đến thấp", value: "price_desc" },
    { label: "Tên A-Z", value: "name_asc" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <ProgressSpinner
          style={{ width: "50px", height: "50px" }}
          strokeWidth="4"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Toast ref={toast} />
      {/* Hero Section */}
      <div className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2 flex items-center gap-3">
                <i className="pi pi-heart-fill text-red-500 animate-pulse"></i>
                Tour Yêu Thích
              </h1>
              <p className="text-slate-500 text-lg">
                {rawTours.length} hành trình bạn đang quan tâm
              </p>
            </div>

            {/* Search Bar */}
            <div className="w-full md:w-auto relative">
              <span className="p-input-icon-left w-full md:w-80">
                <i className="pi pi-search" />
                <InputText
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Tìm kiếm theo tên tour..."
                  className="w-full rounded-full border-slate-200 focus:ring-teal-500 focus:border-teal-500"
                />
              </span>
            </div>
          </div>

          {/* Filter Bar */}
          {rawTours.length > 0 && (
            <div className="flex flex-wrap gap-3 items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="text-sm font-semibold text-slate-600 mr-2">
                <i className="pi pi-filter mr-1"></i>Lọc:
              </span>

              <Dropdown
                value={selectedRegion}
                onChange={(e) => {
                  setSelectedRegion(e.value);
                  setSelectedDestination(null);
                }}
                options={uniqueRegions}
                optionLabel="label"
                placeholder="Vùng miền"
                showClear
                className="w-40 md:w-48 text-sm"
                pt={{ root: { className: "rounded-lg border-slate-200" } }}
              />

              <Dropdown
                value={selectedDestination}
                onChange={(e) => setSelectedDestination(e.value)}
                options={uniqueDestinations}
                optionLabel="label"
                placeholder="Điểm đến"
                showClear
                disabled={!uniqueDestinations.length && !selectedRegion}
                className="w-40 md:w-48 text-sm"
                pt={{ root: { className: "rounded-lg border-slate-200" } }}
              />

              <div className="ml-auto flex items-center gap-2 w-full md:w-auto mt-3 md:mt-0">
                <span className="text-sm font-semibold text-slate-600 whitespace-nowrap">
                  Sắp xếp:
                </span>
                <Dropdown
                  value={sortOption}
                  onChange={(e) => setSortOption(e.value)}
                  options={sortOptions}
                  optionLabel="label"
                  className="w-full md:w-48 text-sm"
                  pt={{ root: { className: "rounded-lg border-slate-200" } }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in-up">
            {filteredTours.map((tour) => (
              <TourCard
                key={tour.id}
                tour={tour}
                onRemove={() => handleRemove(tour.id)}
              />
            ))}
          </div>
        ) : rawTours.length > 0 ? (
          <div className="text-center py-20">
            <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
              <i className="pi pi-search text-2xl"></i>
            </div>
            <h3 className="text-lg font-bold text-slate-700">
              Không tìm thấy kết quả
            </h3>
            <p className="text-slate-500">
              Vui lòng thử thay đổi bộ lọc tìm kiếm
            </p>
            <Button
              label="Xóa bộ lọc"
              link
              onClick={() => {
                setSearchTerm("");
                setSelectedRegion(null);
                setSelectedDestination(null);
              }}
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm text-center animate-fade-in-up">
            <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6">
              <i className="pi pi-heart text-4xl text-red-300"></i>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">
              Chưa có tour yêu thích nào
            </h3>
            <p className="text-slate-500 max-w-lg mb-8 text-lg">
              Hãy khám phá các điểm đến hấp dẫn và thả tim{" "}
              <i className="pi pi-heart text-red-400 mx-1"></i> cho những tour
              bạn quan tâm nhé!
            </p>
            <div className="flex gap-4">
              <Button
                label="Khám phá diểm đến"
                icon="pi pi-map"
                className="p-button-outlined p-button-secondary"
                onClick={() => router.push("/pages/destinations")}
              />
              <Button
                label="Xem tất cả tour"
                icon="pi pi-compass"
                className="bg-teal-600 border-teal-600 hover:bg-teal-700 hover:border-teal-700"
                onClick={() => router.push("/")}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
