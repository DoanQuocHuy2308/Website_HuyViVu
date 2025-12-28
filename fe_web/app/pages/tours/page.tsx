"use client";
import React, { useState, useMemo } from "react";
import Layout from "../layout";
import { useTours } from "@/hooks/useTours";
import TourFilter from "@/components/TourFilter";
import { Button } from "primereact/button";
import Link from "next/link";
import { Tag } from "primereact/tag";
import { Dropdown } from "primereact/dropdown";
import { Paginator } from "primereact/paginator";
import TourCard from "@/components/TourCard";

export default function Tours() {
  const { tours, loading } = useTours();
  const [filters, setFilters] = useState<any>({});
  const [sortKey, setSortKey] = useState<string>("");
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(6);

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
    setFirst(0);
  };

  const onPageChange = (event: any) => {
    setFirst(event.first);
    setRows(event.rows);
  };

  const processedTours = useMemo(() => {
    let result = tours.filter((tour) => {
      // 1. Destination
      if (
        filters.destinationId &&
        tour.destination_id_end_destination?.id !== filters.destinationId
      ) {
        return false;
      }

      // 2. Region
      if (
        filters.regionId &&
        tour.destination_id_end_destination?.region_id !== filters.regionId
      ) {
        return false;
      }

      // 3. Date
      const validDepartures = tour.tour_departures?.filter((d) => {
        let isValid = true;
        const depDate = new Date(d.departure_date);

        if (filters.startDate) {
          const filterDate = new Date(filters.startDate);
          if (
            depDate.getDate() !== filterDate.getDate() ||
            depDate.getMonth() !== filterDate.getMonth() ||
            depDate.getFullYear() !== filterDate.getFullYear()
          ) {
            isValid = false;
          }
        }
        return isValid;
      });

      if (!validDepartures || validDepartures.length === 0) {
        if (filters.startDate) return false;
      }

      // 4. Price
      if (filters.minPrice !== undefined && filters.maxPrice !== undefined) {
        const nextDeparture =
          tour.tour_departures?.find(
            (d: any) => new Date(d.departure_date) > new Date()
          ) || tour.tour_departures?.[0];

        const price = Number(nextDeparture?.adult_price || 0);

        if (price < filters.minPrice || price > filters.maxPrice) {
          return false;
        }
      }

      return true;
    });

    // Sorting
    if (sortKey) {
      result.sort((a, b) => {
        const getPrice = (tour: any) => {
          const nextDeparture =
            tour.tour_departures?.find(
              (d: any) => new Date(d.departure_date) > new Date()
            ) || tour.tour_departures?.[0];
          return Number(nextDeparture?.adult_price || 0);
        };

        const priceA = getPrice(a);
        const priceB = getPrice(b);

        if (sortKey === "price_asc") return priceA - priceB;
        if (sortKey === "price_desc") return priceB - priceA;
        return 0;
      });
    }

    return result;
  }, [tours, filters, sortKey]);

  // Pagination Slice
  const displayedTours = processedTours.slice(first, first + rows);


  // ... inside Tours component ...

  const renderTourCard = (tour: any) => {
    return <TourCard key={tour.id} tour={tour} />;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      {/* Header Banner */}
      <div className="bg-linear-to-r from-teal-900/90 to-green-900/30 py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/travel_bg.png')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Danh Sách Tour Du Lịch
          </h1>
          <p className="text-teal-100 text-lg max-w-2xl mx-auto">
            Hơn 100+ tour trong nước và quốc tế đang chờ đón bạn. Săn ngay các
            deal giờ chót để nhận ưu đãi cực khủng!
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 -mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/4">
            <div className="sticky top-4">
              <TourFilter onFilterChange={handleFilterChange} />
            </div>
          </div>

          <div className="lg:w-3/4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="font-bold text-slate-700">
                Tìm thấy{" "}
                <span className="text-teal-600">{processedTours.length}</span>{" "}
                tour phù hợp
              </p>
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-500">Sắp xếp:</span>
                <Dropdown
                  value={sortKey}
                  onChange={(e) => setSortKey(e.value)}
                  options={[
                    { label: "Giá thấp đến cao", value: "price_asc" },
                    { label: "Giá cao đến thấp", value: "price_desc" },
                  ]}
                  placeholder="Mặc định"
                  className="w-48 h-10 flex items-center"
                />
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl h-[450px] animate-pulse"
                  >
                    <div className="h-48 bg-slate-200 rounded-t-2xl"></div>
                    <div className="p-4 space-y-4">
                      <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                      <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                      <div className="h-20 bg-slate-100 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayedTours.map((tour) => renderTourCard(tour))}
                </div>
                {processedTours.length > 0 && (
                  <div className="mt-8">
                    <Paginator
                      first={first}
                      rows={rows}
                      totalRecords={processedTours.length}
                      onPageChange={onPageChange}
                      template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink"
                      className="rounded-xl border border-slate-100"
                    />
                  </div>
                )}
              </>
            )}

            {!loading && processedTours.length === 0 && (
              <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
                <i className="pi pi-search text-6xl text-slate-200 mb-4"></i>
                <h3 className="text-xl font-bold text-slate-800">
                  Không tìm thấy tour nào
                </h3>
                <p className="text-slate-500">
                  Vui lòng thử lại với bộ lọc khác
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
