"use client";
import React, { useEffect, useState } from "react";
import { comboService } from "@/services/comboService";
import { Combo } from "@/models/Combo";
import { Button } from "primereact/button";
import Link from "next/link";

export default function GoodPriceCombos() {
  const [combos, setCombos] = useState<Combo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCombos = async () => {
      try {
        const data = await comboService.getAllCombos();
        setCombos(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchCombos();
  }, []);

  // Mock data if no combos exist for UI demonstration
  const displayCombos =
    combos.length > 0
      ? combos
      : [
          {
            id: "1",
            name: "Combo Đà Nẵng - Hội An 4N3Đ",
            description: "Trọn gói vé máy bay & Khách sạn 4 sao",
            discount_type: "percent",
            discount_value: 15,
            start_date: new Date().toISOString(),
            end_date: new Date().toISOString(),
            status: "active",
          },
          {
            id: "2",
            name: "Combo Phú Quốc Nghỉ Dưỡng",
            description: "Vé máy bay khứ hồi + Resort 5 sao view biển",
            discount_type: "fixed",
            discount_value: 500000,
            start_date: new Date().toISOString(),
            end_date: new Date().toISOString(),
            status: "active",
          },
          {
            id: "3",
            name: "Combo Sapa Săn Mây",
            description: "Xe Limousine đưa đón + Homestay cực chill",
            discount_type: "percent",
            discount_value: 10,
            start_date: new Date().toISOString(),
            end_date: new Date().toISOString(),
            status: "active",
          },
        ];

  if (loading) return null;

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <span className="text-teal-600 font-bold tracking-widest uppercase text-sm bg-teal-50 px-3 py-1 rounded-full">
          Siêu Tiết Kiệm
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-3 mb-4">
          Combo Giá Tốt
        </h2>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Tiết kiệm chi phí tối đa với các gói Combo du lịch trọn gói gồm vé máy
          bay, xe đưa đón và khách sạn.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {displayCombos.map((combo, index) => (
          <div
            key={index}
            className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-[0_5px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-2"
          >
            <div className="h-48 relative overflow-hidden">
              {/* Image Placeholder - dynamic images logic to be added */}
              <img
                src={`/travel_bg.png`}
                alt={combo.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 right-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                -
                {combo.discount_type === "percent"
                  ? `${combo.discount_value}%`
                  : `${(combo.discount_value / 1000).toLocaleString()}k`}
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-bold text-xl text-slate-800 mb-2 truncate group-hover:text-teal-600 transition-colors">
                {combo.name}
              </h3>
              <p className="text-slate-500 text-sm mb-4 line-clamp-2">
                {combo.description}
              </p>

              <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                <div>
                  <p className="text-xs text-slate-400">Chỉ từ</p>
                  <p className="text-lg font-bold text-teal-600">Liên hệ</p>
                </div>
                <Button
                  label="Xem chi tiết"
                  className="p-button-outlined p-button-rounded p-button-secondary text-xs h-9"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link href="/combos">
          <Button
            label="Xem tất cả Combo"
            icon="pi pi-arrow-right"
            iconPos="right"
            className="p-button-raised p-button-rounded bg-teal-600 border-teal-600 hover:bg-teal-700 font-bold px-6"
          />
        </Link>
      </div>
    </div>
  );
}
