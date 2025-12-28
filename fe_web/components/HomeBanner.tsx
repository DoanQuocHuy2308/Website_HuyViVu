"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Button } from "primereact/button";
import { Banner } from "../models/Banner";
import { bannerService } from "../services/bannerService";
import { API_URL } from "../models/url";
import Link from "next/link";

import { useHomeBanner } from "@/hooks/useHomeBanner";

export default function HomeBanner() {
  const {
    banners,
    currentIndex,
    setCurrentIndex,
    loading,
    nextSlide,
    prevSlide,
  } = useHomeBanner();

  if (loading) {
    return (
      <div className="h-[600px] w-full bg-gray-200 animate-pulse flex items-center justify-center">
        <i className="pi pi-image text-4xl text-gray-400"></i>
      </div>
    );
  }

  if (banners.length === 0) {
    return (
      <div
        className="relative h-[600px] bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: "url('/travel_bg.png')" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center px-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg">
            Khám Phá Việt Nam
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto drop-shadow-md">
            Trải nghiệm những hành trình tuyệt vời và kỷ niệm khó quên cùng Huy
            Vi Vu Travel.
          </p>
          <Button
            label="Đặt Tour Ngay"
            className="p-button-lg bg-teal-500 border-none hover:bg-teal-600 shadow-lg px-8 py-3 text-lg rounded-full transition-transform hover:scale-105"
            icon="pi pi-arrow-right"
            iconPos="right"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[600px] w-full overflow-hidden group">
      {banners.map((banner, index) => {
        const position = index % 3;
        const containerClasses =
          position === 0
            ? "justify-start"
            : position === 1
            ? "justify-center"
            : "justify-end";

        const textWrapperClasses =
          position === 0
            ? "items-start text-left ml-12 md:ml-0"
            : position === 1
            ? "items-center text-center mx-auto"
            : "items-end text-right mr-12 md:mr-0 ml-auto";
        const gradientClass =
          position === 0
            ? "bg-linear-to-r from-black/80 via-black/40 to-transparent"
            : position === 1
            ? "bg-linear-to-t from-black/80 via-black/20 to-transparent"
            : "bg-linear-to-l from-black/80 via-black/40 to-transparent";

        return (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <div className="absolute inset-0 bg-black">
              <img
                src={
                  banner.image_url.startsWith("http")
                    ? banner.image_url
                    : `${API_URL}${banner.image_url}`
                }
                alt={banner.title}
                onError={(e) => (e.currentTarget.src = "/travel_bg.png")}
                className={`w-full h-full object-cover transition-transform duration-10000 ease-linear ${
                  index === currentIndex ? "scale-105" : "scale-100"
                }`}
              />
            </div>

            <div className={`absolute inset-0 ${gradientClass}`}></div>

            <div
              className={`absolute inset-0 flex items-center ${containerClasses}`}
            >
              <div className="container mx-auto px-6 md:px-12 flex flex-col h-full justify-center">
                <div
                  className={`max-w-3xl space-y-6 flex flex-col ${textWrapperClasses}`}
                >
                  <h2
                    className={`text-5xl md:text-7xl font-bold text-white leading-tight drop-shadow-xl transition-all duration-700 delay-300 transform ${
                      index === currentIndex
                        ? "translate-y-0 opacity-100"
                        : "translate-y-10 opacity-0"
                    }`}
                  >
                    {banner.title}
                  </h2>
                  {banner.description && (
                    <p
                      className={`text-lg md:text-2xl text-gray-200 drop-shadow-md transition-all duration-700 delay-500 transform ${
                        index === currentIndex
                          ? "translate-y-0 opacity-100"
                          : "translate-y-10 opacity-0"
                      }`}
                    >
                      {banner.description}
                    </p>
                  )}
                  <div
                    className={`transition-all duration-700 delay-700 transform ${
                      index === currentIndex
                        ? "translate-y-0 opacity-100"
                        : "translate-y-10 opacity-0"
                    }`}
                  >
                    <Link href="/tours">
                      <Button
                        label="Khám Phá Ngay"
                        icon="pi pi-arrow-right"
                        className="p-button-lg bg-teal-500 border-none hover:bg-teal-600 shadow-lg shadow-teal-500/30 px-8 py-4 text-lg rounded-full font-bold transition-all hover:scale-105"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:scale-110 transition-all opacity-0 group-hover:opacity-100"
      >
        <i className="pi pi-chevron-left text-xl"></i>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:scale-110 transition-all opacity-0 group-hover:opacity-100"
      >
        <i className="pi pi-chevron-right text-xl"></i>
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "w-8 bg-teal-500"
                : "w-2 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
