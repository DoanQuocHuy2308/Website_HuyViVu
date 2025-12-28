"use client";
import React, { useEffect, useState } from "react";
import { Carousel } from "primereact/carousel";
import { Banner } from "@/models/Banner";
import { bannerService } from "@/services/bannerService";
import { API_URL } from "@/models/url";

export default function PromotionalBanners() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const data = await bannerService.getActiveBanners();
      setBanners(data);
    } catch (error) {
      console.error("Failed to fetch banners:", error);
    } finally {
      setLoading(false);
    }
  };

  const responsiveOptions = [
    {
      breakpoint: "1199px",
      numVisible: 3,
      numScroll: 1,
    },
    {
      breakpoint: "991px",
      numVisible: 2,
      numScroll: 1,
    },
    {
      breakpoint: "767px",
      numVisible: 1,
      numScroll: 1,
    },
  ];

  const bannerTemplate = (banner: Banner) => {
    return (
      <div className="px-2 py-4">
        <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group">
          <img
            src={
              banner.image_url
                ? `${API_URL}${banner.image_url}`
                : "/travel_bg.png"
            }
            alt={banner.title}
            className="w-full h-48 md:h-56 object-cover transform group-hover:scale-105 transition-transform duration-500"
            onError={(e) => (e.currentTarget.src = "/travel_bg.png")}
          />
        </div>
      </div>
    );
  };

  if (loading) {
    return null; // Or a skeleton
  }

  if (banners.length === 0) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Carousel
          value={banners}
          numVisible={3}
          numScroll={1}
          responsiveOptions={responsiveOptions}
          itemTemplate={bannerTemplate}
          autoplayInterval={3000}
          circular
          showIndicators={false}
          showNavigators={false}
          className="custom-carousel"
        />
      </div>
    </div>
  );
}
