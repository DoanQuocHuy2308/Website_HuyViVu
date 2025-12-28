"use client";
import React, { useState, useEffect } from "react";
import { Dropdown } from "primereact/dropdown";
import { Slider } from "primereact/slider";
import { Calendar } from "primereact/calendar";
import { Button } from "primereact/button";
import { useDestinations } from "../hooks/useDestinations";
import { useRegions } from "../hooks/useRegions";

interface TourFilterProps {
  onFilterChange: (filters: any) => void;
}

export default function TourFilter({ onFilterChange }: TourFilterProps) {
  const { destinations, loadDestinations } = useDestinations();
  const { regions, loadRegions } = useRegions();

  // States for filters
  const [selectedDestination, setSelectedDestination] = useState<any>(null);
  const [selectedRegion, setSelectedRegion] = useState<any>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000000]);
  const [date, setDate] = useState<Date | null>(null);

  useEffect(() => {
    loadDestinations();
    loadRegions();
  }, []);

  const handleFilter = () => {
    onFilterChange({
      destinationId: selectedDestination?.id,
      regionId: selectedRegion?.id,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      startDate: date,
    });
  };

  const handleReset = () => {
    setSelectedDestination(null);
    setSelectedRegion(null);
    setPriceRange([0, 50000000]);
    setDate(null);
    onFilterChange({});
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      {/* ... Header ... */}
      <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
        <i className="pi pi-filter text-teal-600"></i>
        Bộ lọc tìm kiếm
      </h3>

      <div className="space-y-6">
        {/* Region Filter */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Vùng miền
          </label>
          <Dropdown
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.value)}
            options={regions}
            optionLabel="name"
            placeholder="Chọn vùng miền"
            className="w-full"
            pt={{
              root: { className: "w-full rounded-xl border-slate-200" },
              input: { className: "text-sm" },
            }}
            showClear
          />
        </div>

        {/* Destination */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Điểm đến
          </label>
          <Dropdown
            value={selectedDestination}
            onChange={(e) => setSelectedDestination(e.value)}
            options={destinations}
            optionLabel="name"
            placeholder="Chọn điểm đến"
            className="w-full"
            pt={{
              root: { className: "w-full rounded-xl border-slate-200" },
              input: { className: "text-sm" },
            }}
            showClear
            filter
          />
        </div>

        {/* Departure Date */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Ngày khởi hành
          </label>
          <Calendar
            value={date}
            onChange={(e) => setDate(e.value ?? null)}
            placeholder="Chọn ngày"
            className="w-full"
            pt={{
              input: {
                className: "w-full rounded-xl border-slate-200 text-sm",
              },
            }}
            showIcon
            dateFormat="dd/mm/yy"
          />
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Khoảng giá
          </label>
          <div className="px-2 mb-4">
            <Slider
              value={priceRange}
              onChange={(e: any) => setPriceRange(e.value)}
              range
              min={0}
              max={50000000}
              step={500000}
              className="w-full"
            />
          </div>
          <div className="flex justify-between text-xs text-slate-500 font-medium">
            <span>{priceRange[0].toLocaleString("vi-VN")}đ</span>
            <span>{priceRange[1].toLocaleString("vi-VN")}đ</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="pt-2 flex flex-col gap-3">
          <Button
            label="Tìm kiếm"
            icon="pi pi-search"
            className="w-full rounded-xl bg-teal-600 border-teal-600 hover:bg-teal-700 font-bold"
            onClick={handleFilter}
          />
          <Button
            label="Đặt lại"
            icon="pi pi-refresh"
            severity="secondary"
            outlined
            className="w-full rounded-xl font-bold text-slate-500 border-slate-300 hover:bg-slate-50"
            onClick={handleReset}
          />
        </div>
      </div>
    </div>
  );
}
