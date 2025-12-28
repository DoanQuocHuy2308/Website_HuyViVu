"use client";
import React, { useState } from "react";
import { Calendar } from "primereact/calendar";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";

export default function SearchBox() {
  const [activeTab, setActiveTab] = useState("combo");
  const [subTab, setSubTab] = useState("combo_best");
  const [date, setDate] = useState<Date | null>(new Date());

  const categories = [
    { id: "visa", label: "Visa", icon: "pi pi-id-card" },
    { id: "tour", label: "Tour trọn gói", icon: "pi pi-map" },
    { id: "hotel", label: "Khách sạn", icon: "pi pi-building" },
    { id: "flight", label: "Vé máy bay", icon: "pi pi-send" },
    { id: "combo", label: "Combo", icon: "pi pi-box" },
    { id: "more", label: "Dịch vụ cộng thêm", icon: "pi pi-th-large" },
  ];

  const comboOptions = [
    { id: "combo_best", label: "Combo giá tốt", icon: "pi pi-ticket" },
    { id: "combo_custom", label: "Combo tự chọn", icon: "pi pi-sliders-h" },
    { id: "combo_car_hotel", label: "Combo Xe - Khách sạn", icon: "pi pi-car" },
  ];

  return (
    <div className="container mx-auto px-4 -mt-20 relative z-30">
      <div className="bg-white rounded-xl shadow-xl overflow-hidden max-w-6xl mx-auto border border-slate-100">
        {/* Main Tabs */}
        <div className="flex overflow-x-auto scrollbar-hide border-b border-slate-100">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-2 px-6 py-4 font-bold text-sm transition-all whitespace-nowrap ${
                activeTab === cat.id
                  ? "text-teal-600 border-b-2 border-teal-600 bg-teal-50/50"
                  : "text-slate-500 hover:text-teal-600 hover:bg-slate-50"
              }`}
            >
              <i className={`${cat.icon} text-lg`}></i>
              {cat.label}
            </button>
          ))}
        </div>

        <div className="p-6 md:p-8">
          {/* Sub Tabs (Only for Combo for now as per design) */}
          {activeTab === "combo" && (
            <div className="flex flex-wrap gap-4 mb-8 justify-center">
              {comboOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSubTab(opt.id)}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-full border text-sm font-bold transition-all ${
                    subTab === opt.id
                      ? "border-teal-600 text-teal-600 bg-teal-50 shadow-sm"
                      : "border-slate-200 text-slate-500 hover:border-teal-300 hover:text-teal-500"
                  }`}
                >
                  <i className={opt.icon}></i>
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {/* Search Inputs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end bg-white">
            {/* Origin */}
            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">
                Điểm đi <span className="text-red-500">*</span>
              </label>
              <div className="relative group">
                <i className="pi pi-map-marker absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-teal-500 transition-colors pointer-events-none z-10"></i>
                <InputText
                  placeholder="Thành phố, sân bay"
                  className="w-full pl-10 py-3 rounded-lg border-slate-200 hover:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all font-medium text-slate-700 bg-white!"
                />
              </div>
            </div>

            {/* Destination */}
            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">
                Điểm đến
              </label>
              <div className="relative group">
                <i className="pi pi-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-teal-500 transition-colors pointer-events-none z-10"></i>
                <InputText
                  placeholder="Thành phố, sân bay"
                  className="w-full pl-10 py-3 rounded-lg border-slate-200 hover:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all font-medium text-slate-700 bg-white!"
                />
              </div>
            </div>

            {/* Date */}
            <div className="md:col-span-3">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">
                Ngày đi
              </label>
              <Calendar
                value={date}
                onChange={(e) => setDate(e.value || null)}
                showIcon
                className="w-full border-slate-200"
                inputClassName="py-3 rounded-lg font-medium text-slate-700 border-slate-200 hover:border-teal-400 focus:ring-2 focus:ring-teal-100 !bg-white"
                dateFormat="D, dd/mm/yy"
              />
            </div>

            {/* Passengers & Search Button */}
            <div className="md:col-span-3 flex gap-3">
              <div className="flex-1">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">
                  Số khách
                </label>
                <div className="relative">
                  <Dropdown
                    options={[
                      { label: "1 người", value: 1 },
                      { label: "2 người", value: 2 },
                    ]}
                    value={1}
                    className="w-full rounded-lg border-slate-200 hover:border-teal-400 bg-white!"
                    pt={{
                      root: { className: "w-full !bg-white" },
                      input: { className: "py-3 !bg-white font-medium" },
                    }}
                  />
                </div>
              </div>
              <div className="flex items-end">
                <Button
                  icon="pi pi-search"
                  className="w-[52px] h-[52px] bg-teal-600! border-teal-600! hover:bg-teal-700! rounded-xl! shadow-lg! shadow-teal-200!"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
