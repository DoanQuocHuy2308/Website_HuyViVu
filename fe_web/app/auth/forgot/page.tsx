"use client";
import React, { useState, useEffect, useRef } from "react";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../hooks/auth";
import "@/styles/password.css";
import "primereact/resources/themes/lara-light-blue/theme.css";

type Step = "email" | "otp" | "password";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [currentStep, setCurrentStep] = useState<Step>("email");
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { forgotPassword, verifyOtp, resetPassword } = useAuth();
  const toast = useRef<Toast>(null);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.current?.show({
        severity: "warn",
        summary: "Cảnh báo",
        detail: "Vui lòng nhập email của bạn!",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.current?.show({
        severity: "warn",
        summary: "Cảnh báo",
        detail: "Email không hợp lệ!",
      });
      return;
    }

    setIsLoading(true);

    try {
      await forgotPassword(email);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Mã OTP đã được gửi đến email của bạn!",
      });
      setCurrentStep("otp");
    } catch (error: any) {
      console.error("Forgot password error:", error);
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: error.response?.data?.message || "Gửi OTP thất bại!",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!otp || otp.length !== 6) {
      toast.current?.show({
        severity: "warn",
        summary: "Cảnh báo",
        detail: "Vui lòng nhập mã OTP 6 số!",
      });
      return;
    }

    setIsLoading(true);

    try {
      await verifyOtp(email, otp);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Xác thực OTP thành công!",
      });
      setCurrentStep("password");
    } catch (error: any) {
      console.error("Verify OTP error:", error);
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: error.response?.data?.message || "Mã OTP không chính xác!",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      toast.current?.show({
        severity: "warn",
        summary: "Cảnh báo",
        detail: "Vui lòng nhập đầy đủ thông tin!",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.current?.show({
        severity: "warn",
        summary: "Cảnh báo",
        detail: "Mật khẩu xác nhận không khớp!",
      });
      return;
    }

    if (newPassword.length < 6) {
      toast.current?.show({
        severity: "warn",
        summary: "Cảnh báo",
        detail: "Mật khẩu phải có ít nhất 6 ký tự!",
      });
      return;
    }

    setIsLoading(true);

    try {
      await resetPassword(email, otp, newPassword);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đặt lại mật khẩu thành công!",
      });

      setTimeout(() => {
        router.push("/auth/login");
      }, 1500);
    } catch (error: any) {
      console.error("Reset password error:", error);
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: error.response?.data?.message || "Đặt lại mật khẩu thất bại!",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8 gap-2">
      {/* Step 1: Email */}
      <div
        className={`relative flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-500 ${
          currentStep === "email"
            ? "bg-linear-to-br from-teal-400 to-cyan-500 border-teal-300 text-white shadow-lg shadow-teal-500/50 scale-110"
            : currentStep === "otp" || currentStep === "password"
            ? "bg-linear-to-br from-teal-500/30 to-cyan-500/30 border-teal-400 text-teal-200 shadow-md shadow-teal-500/30"
            : "bg-white/10 border-white/30 text-white/50"
        }`}
      >
        <i className="pi pi-envelope text-lg"></i>
        {currentStep === "email" && (
          <div className="absolute inset-0 rounded-full bg-linear-to-br from-teal-400 to-cyan-500 animate-ping opacity-20"></div>
        )}
      </div>

      {/* Connector 1 */}
      <div
        className={`relative w-16 h-1 rounded-full transition-all duration-500 overflow-hidden ${
          currentStep === "otp" || currentStep === "password"
            ? "bg-linear-to-r from-teal-400 to-emerald-500 shadow-md shadow-teal-500/30"
            : "bg-white/20"
        }`}
      >
        {(currentStep === "otp" || currentStep === "password") && (
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent animate-shimmer"></div>
        )}
      </div>

      {/* Step 2: OTP */}
      <div
        className={`relative flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-500 ${
          currentStep === "otp"
            ? "bg-linear-to-br from-emerald-400 to-teal-500 border-emerald-300 text-white shadow-lg shadow-emerald-500/50 scale-110"
            : currentStep === "password"
            ? "bg-linear-to-br from-emerald-500/30 to-teal-500/30 border-emerald-400 text-emerald-200 shadow-md shadow-emerald-500/30"
            : "bg-white/10 border-white/30 text-white/50"
        }`}
      >
        <i className="pi pi-shield text-lg"></i>
        {currentStep === "otp" && (
          <div className="absolute inset-0 rounded-full bg-linear-to-br from-emerald-400 to-teal-500 animate-ping opacity-20"></div>
        )}
      </div>

      {/* Connector 2 */}
      <div
        className={`relative w-16 h-1 rounded-full transition-all duration-500 overflow-hidden ${
          currentStep === "password"
            ? "bg-linear-to-r from-emerald-400 to-purple-500 shadow-md shadow-purple-500/30"
            : "bg-white/20"
        }`}
      >
        {currentStep === "password" && (
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent animate-shimmer"></div>
        )}
      </div>

      {/* Step 3: Password */}
      <div
        className={`relative flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-500 ${
          currentStep === "password"
            ? "bg-linear-to-br from-purple-400 to-pink-500 border-purple-300 text-white shadow-lg shadow-purple-500/50 scale-110"
            : "bg-white/10 border-white/30 text-white/50"
        }`}
      >
        <i className="pi pi-lock text-lg"></i>
        {currentStep === "password" && (
          <div className="absolute inset-0 rounded-full bg-linear-to-br from-purple-400 to-pink-500 animate-ping opacity-20"></div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden font-sans">
      <Toast ref={toast} />

      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] ease-linear hover:scale-105"
        style={{
          backgroundImage: "url('/travel_bg.png')",
          filter: "brightness(0.6)",
        }}
      >
        <div className="absolute inset-0 bg-linear-to-br from-teal-500/20 to-blue-600/20 -z-10 h-full w-full"></div>
      </div>

      <div
        className={`relative z-10 w-full max-w-md p-8 md:p-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl text-white transform transition-all duration-700 ease-out ${
          mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        <div className="mb-6 text-center">
          <h1 className="text-4xl font-extrabold mb-3 tracking-tight text-transparent bg-clip-text bg-linear-to-r from-teal-200 to-white drop-shadow-sm">
            Quên Mật Khẩu
          </h1>
          <p className="text-white/80 text-sm font-light tracking-wide">
            {currentStep === "email" && "Nhập email để nhận mã OTP"}
            {currentStep === "otp" && "Nhập mã OTP từ email"}
            {currentStep === "password" && "Tạo mật khẩu mới"}
          </p>
        </div>

        {renderStepIndicator()}

        {/* Step 1: Email */}
        {currentStep === "email" && (
          <form onSubmit={handleSendOtp} className="space-y-6">
            <div className="flex flex-col gap-2 group">
              <label
                htmlFor="email"
                className="font-semibold text-white/90 ml-1 text-sm uppercase tracking-wider"
              >
                Email
              </label>
              <span className="p-input-icon-left w-full">
                <i className="pi pi-envelope z-10 text-white/70" />
                <InputText
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 hover:border-white/40 transition-all rounded-xl py-3.5 pl-10"
                  placeholder="Nhập email của bạn"
                  type="email"
                />
              </span>
            </div>

            <Button
              label={isLoading ? "ĐANG GỬI..." : "GỬI MÃ OTP"}
              icon={isLoading ? "pi pi-spin pi-spinner" : "pi pi-send"}
              disabled={isLoading}
              className="w-full bg-linear-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 border-none text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-500/40 transform active:scale-95 hover:-translate-y-1 transition-all duration-300 text-lg tracking-widest"
              type="submit"
            />
          </form>
        )}

        {/* Step 2: OTP */}
        {currentStep === "otp" && (
          <form onSubmit={handleVerifyOtp} className="space-y-6">
            <div className="flex flex-col gap-2 group">
              <label
                htmlFor="otp"
                className="font-semibold text-white/90 ml-1 text-sm uppercase tracking-wider"
              >
                Mã OTP (6 số)
              </label>
              <span className="p-input-icon-left w-full">
                <i className="pi pi-shield z-10 text-white/70" />
                <InputText
                  id="otp"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  className="w-full bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 hover:border-white/40 transition-all rounded-xl py-3.5 pl-10 text-center text-2xl tracking-widest font-bold"
                  placeholder="000000"
                  maxLength={6}
                />
              </span>
              <p className="text-white/60 text-xs text-center mt-2">
                Mã OTP đã được gửi đến:{" "}
                <span className="font-bold text-teal-200">{email}</span>
              </p>
            </div>

            <div className="flex gap-3">
              <Button
                label="Quay lại"
                icon="pi pi-arrow-left"
                onClick={() => setCurrentStep("email")}
                className="flex-1 bg-linear-to-r from-cyan-500/20 to-teal-500/20 hover:from-cyan-400/30 hover:to-teal-400/30 border-2 border-cyan-400/50 hover:border-cyan-300 text-white font-bold py-3 rounded-xl shadow-md shadow-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/40 transition-all duration-300 hover:-translate-y-0.5"
              />
              <Button
                label={isLoading ? "ĐANG XÁC THỰC..." : "XÁC THỰC"}
                icon={isLoading ? "pi pi-spin pi-spinner" : "pi pi-check"}
                disabled={isLoading}
                className="flex-1 bg-linear-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 border-none text-white font-bold py-3 rounded-xl shadow-lg shadow-purple-500/40 transition-all duration-300"
                type="submit"
              />
            </div>

            <Button
              label="Gửi lại mã OTP"
              icon="pi pi-refresh"
              onClick={handleSendOtp}
              className="w-full mt-2 bg-linear-to-r from-orange-500/20 to-pink-500/20 hover:from-orange-400/30 hover:to-pink-400/30 border-2 border-orange-400/50 hover:border-orange-300 text-orange-200 hover:text-white font-bold py-2.5 rounded-xl shadow-md shadow-orange-500/30 hover:shadow-lg hover:shadow-orange-500/40 transition-all duration-300 hover:-translate-y-0.5"
            />
          </form>
        )}

        {currentStep === "password" && (
          <form onSubmit={handleResetPassword} className="space-y-6">
            <div className="flex flex-col gap-2 group">
              <label
                htmlFor="newPassword"
                className="font-semibold text-white/90 ml-1 text-sm uppercase tracking-wider"
              >
                Mật khẩu mới
              </label>
              <Password
                id="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                toggleMask
                feedback={true}
                className="w-full [&>input]:w-full [&>input]:bg-white/10 [&>input]:border-white/20 [&>input]:text-white [&>input]:placeholder-white/50 [&>input]:focus:bg-white/20 [&>input]:focus:border-teal-400 [&>input]:focus:ring-2 [&>input]:focus:ring-teal-400/30 [&>input]:hover:border-white/40 [&>input]:transition-all [&>input]:rounded-xl [&>input]:py-3.5 [&>input]:pl-4"
                placeholder="Nhập mật khẩu mới"
              />
            </div>

            <div className="flex flex-col gap-2 group">
              <label
                htmlFor="confirmPassword"
                className="font-semibold text-white/90 ml-1 text-sm uppercase tracking-wider"
              >
                Xác nhận mật khẩu
              </label>
              <Password
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                toggleMask
                feedback={false}
                className="w-full [&>input]:w-full [&>input]:bg-white/10 [&>input]:border-white/20 [&>input]:text-white [&>input]:placeholder-white/50 [&>input]:focus:bg-white/20 [&>input]:focus:border-teal-400 [&>input]:focus:ring-2 [&>input]:focus:ring-teal-400/30 [&>input]:hover:border-white/40 [&>input]:transition-all [&>input]:rounded-xl [&>input]:py-3.5 [&>input]:pl-4"
                placeholder="Nhập lại mật khẩu mới"
              />
            </div>

            <div className="flex gap-3">
              <Button
                label="Quay lại"
                icon="pi pi-arrow-left"
                onClick={() => setCurrentStep("otp")}
                className="flex-1 bg-linear-to-r from-cyan-500/20 to-teal-500/20 hover:from-cyan-400/30 hover:to-teal-400/30 border-2 border-cyan-400/50 hover:border-cyan-300 text-white font-bold py-3 rounded-xl shadow-md shadow-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/40 transition-all duration-300 hover:-translate-y-0.5"
              />
              <Button
                label={isLoading ? "ĐANG XỬ LÝ..." : "ĐỔI MẬT KHẨU"}
                icon={
                  isLoading ? "pi pi-spin pi-spinner" : "pi pi-check-circle"
                }
                disabled={isLoading}
                className="flex-1 bg-linear-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 border-none text-white font-bold py-3 rounded-xl shadow-lg shadow-purple-500/40 transition-all duration-300"
                type="submit"
              />
            </div>
          </form>
        )}

        <div className="text-center mt-8 pt-6 border-t border-white/10">
          <span className="text-white/70 text-sm">Nhớ mật khẩu? </span>
          <Link
            href="/auth/login"
            className="text-pink-300 hover:text-white font-bold transition-colors text-sm hover:underline ml-1 uppercase tracking-wide"
          >
            Đăng nhập
          </Link>
        </div>
      </div>

      <style jsx global>{`
        .p-input-icon-left > i:first-of-type {
          left: 0.75rem;
          color: rgba(255, 255, 255, 0.7);
        }
        .p-password input {
          width: 100%;
        }
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}
