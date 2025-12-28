"use client";
import React from "react";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { useContactForm } from "@/hooks/useContactForm";

export default function Contact() {
  const { toast, loading, formData, handleChange, handleSubmit } =
    useContactForm();

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <Toast ref={toast} />
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
        Liên Hệ Với Chúng Tôi
      </h1>
      <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
        Chúng tôi luôn lắng nghe ý kiến của bạn. Hãy để lại tin nhắn cho chúng
        tôi.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col gap-2">
              <label className="font-medium text-gray-700">
                Họ và Tên <span className="text-red-500">*</span>
              </label>
              <InputText
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full"
                placeholder="Nhập họ tên của bạn"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-medium text-gray-700">
                  Email <span className="text-red-500">*</span>
                </label>
                <InputText
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full"
                  placeholder="email@example.com"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-medium text-gray-700">
                  Số điện thoại
                </label>
                <InputText
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full"
                  placeholder="09xxx..."
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-medium text-gray-700">
                Nội dung <span className="text-red-500">*</span>
              </label>
              <InputTextarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full"
                rows={5}
                placeholder="Nhập nội dung tin nhắn..."
              />
            </div>
            <Button
              label="Gửi Tin Nhắn"
              icon="pi pi-send"
              className="w-full bg-teal-600 border-teal-600 hover:bg-teal-700"
              loading={loading}
              type="submit"
            />
          </form>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              Thông Tin Liên Hệ
            </h3>
            <div className="space-y-4 text-gray-600">
              <div className="flex items-start gap-3">
                <i className="pi pi-map-marker text-teal-600 mt-1 text-xl"></i>
                <span>Xóm 1, Đình Cao, Tiên Tiến, Hưng Yên</span>
              </div>
              <div className="flex items-center gap-3">
                <i className="pi pi-phone text-teal-600 text-xl"></i>
                <a
                  href="tel:0978320093"
                  className="hover:text-teal-600 transition-colors"
                >
                  0978320093
                </a>
              </div>
              <div className="flex items-center gap-3">
                <i className="pi pi-envelope text-teal-600 text-xl"></i>
                <a
                  href="mailto:contact@huyvivu.com"
                  className="hover:text-teal-600 transition-colors"
                >
                  contact@huyvivu.com
                </a>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 rounded-xl h-80 overflow-hidden flex items-center justify-center text-gray-400 shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3416.226377860944!2d106.19198431031447!3d20.706420098692902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x313595911c29e4e3%3A0x9ab5752d9ddc79b4!2zQ-G7rWEgaMOgbmcgeGUgxJFp4buHbiBIb2FuIEhvYQ!5e1!3m2!1svi!2s!4v1766516170154!5m2!1svi!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
