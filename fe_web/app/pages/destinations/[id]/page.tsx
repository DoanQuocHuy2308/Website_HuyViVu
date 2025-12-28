"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { destinationService } from "@/services/destinationService";
import { tourService } from "@/services/tourService";
import { Destination } from "@/models/Destination";
import { Tour } from "@/models/Tour";
import TourCard from "@/components/TourCard";
import { API_URL } from "@/models/url";
import { Button } from "primereact/button";
import { ProgressSpinner } from "primereact/progressspinner";

export default function DestinationDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [destination, setDestination] = useState<Destination | null>(null);
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadData();
    }
  }, [id]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [destData, allTours] = await Promise.all([
        destinationService.getDestinationById(id),
        tourService.getAllTours(),
      ]);

      setDestination(destData);

      // Filter tours for this destination
      // Assuming destination_id is a string match.
      // If Tour model has destination_id, we use that.
      // Need to verify Tour model, but typical relation is destination_id.
      // If filter fails, we might need to check if Tour has regions or locations match.
      // For now, assume simple filtering if backend doesn't support it directly.
      const filtered = allTours.filter(
        (t: Tour) =>
          t.destination_id_end === id ||
          String(t.destination_id_end) === String(id)
      );
      setTours(filtered);
    } catch (error) {
      console.error("Failed to load destination data", error);
    } finally {
      setLoading(false);
    }
  };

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

  if (!destination) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-4">
        <i className="pi pi-exclamation-triangle text-4xl text-orange-500"></i>
        <h2 className="text-2xl font-bold text-slate-700">
          Điểm đến không tồn tại
        </h2>
        <Button
          label="Quay lại danh sách"
          icon="pi pi-arrow-left"
          onClick={() => router.push("/pages/destinations")}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Banner */}
      <div className="relative h-[50vh] w-full mt-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img
          src={`${API_URL}${destination.image}`}
          alt={destination.name}
          className="w-full h-full object-cover"
          onError={(e) =>
            (e.currentTarget.src =
              "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop")
          }
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-end pb-12 container mx-auto px-4">
          <div className="max-w-3xl animate-fade-in-up">
            <span className="bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
              Điểm đến nổi bật
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
              {destination.name}
            </h1>
            <p className="text-white/90 text-lg md:text-xl line-clamp-3 drop-shadow-md">
              {destination.description ||
                `Khám phá vẻ đẹp tuyệt vời của ${destination.name} cùng HuyViVu Travel.`}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row gap-8 items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-2">
              Các Tour Du Lịch Tại {destination.name}
            </h2>
            <p className="text-slate-500">
              Tìm thấy {tours.length} tour phù hợp với bạn
            </p>
          </div>
          <Button
            label="Xem tất cả điểm đến"
            icon="pi pi-arrow-left"
            className="p-button-outlined"
            onClick={() => router.push("/pages/destinations")}
          />
        </div>

        {tours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
              <i className="pi pi-compass text-3xl"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">
              Chưa có tour nào
            </h3>
            <p className="text-slate-500 max-w-md mx-auto">
              Hiện tại chưa có tour du lịch nào cho điểm đến này. Vui lòng quay
              lại sau hoặc tham khảo các điểm đến khác.
            </p>
            <Button
              label="Khám phá nơi khác"
              className="mt-6"
              onClick={() => router.push("/pages/destinations")}
            />
          </div>
        )}
      </div>
    </div>
  );
}
