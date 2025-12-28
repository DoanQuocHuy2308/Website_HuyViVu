"use client";
import React from "react";

export default function News() {
  return (
    <div className="container mx-auto px-4 py-8 min-h-screen text-center flex flex-col items-center justify-center">
      <i className="pi pi-megaphone text-5xl text-teal-500 mb-4"></i>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Tin Tức & Sự Kiện
      </h1>
      <p className="text-gray-500">
        Tin tức mới nhất đang được cập nhật. Vui lòng quay lại sau!
      </p>
    </div>
  );
}
