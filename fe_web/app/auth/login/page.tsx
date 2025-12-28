"use client";
import React, { useState, useEffect, useRef } from "react";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Checkbox } from "primereact/checkbox";
import { Toast } from "primereact/toast";
import Link from "next/link";
import { useAuth } from "../../../hooks/auth";
import "primereact/resources/themes/lara-light-teal/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [checked, setChecked] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const toast = useRef<Toast>(null);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 50);
    const rememberedEmail = localStorage.getItem("remembered_email");
    if (rememberedEmail) {
      setEmail(rememberedEmail);
      setChecked(true);
    }

    // Check for expired session
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("expired") === "true") {
        setTimeout(() => {
          toast.current?.show({
            severity: "warn",
            summary: "Phiên đăng nhập hết hạn",
            detail: "Vui lòng đăng nhập lại để tiếp tục.",
            life: 5000,
          });
        }, 300);
        window.history.replaceState({}, "", "/auth/login");
      }
    }

    return () => clearTimeout(timer);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.current?.show({
        severity: "warn",
        summary: "Cảnh báo",
        detail: "Vui lòng nhập đầy đủ thông tin!",
      });
      return;
    }

    setIsLoading(true);

    try {
      await login(email, password);
      if (checked) {
        localStorage.setItem("remembered_email", email);
      } else {
        localStorage.removeItem("remembered_email");
      }

      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đăng nhập thành công!",
      });
    } catch (error) {
      console.error("Login error:", error);
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Email hoặc mật khẩu không chính xác!",
      });
    } finally {
      setIsLoading(false);
    }
  };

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
        <div className="mb-8 text-center">
          <h1 className="text-5xl font-extrabold mb-3 tracking-tight text-transparent bg-clip-text bg-linear-to-r from-teal-200 to-white drop-shadow-sm">
            Huy Vi Vu
          </h1>
          <p className="text-white/80 text-lg font-light tracking-wide">
            Chào mừng bạn trở lại!
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="flex flex-col gap-2 group">
            <label
              htmlFor="email"
              className="font-semibold text-white/90 ml-1 text-sm uppercase tracking-wider group-focus-within:text-teal-300 transition-colors"
            >
              Email
            </label>
            <span className="p-input-icon-left w-full transition-all duration-300 transform group-focus-within:scale-[1.02]">
              <i className="pi pi-envelope z-10 text-white/70 group-focus-within:text-teal-300 transition-colors" />
              <InputText
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 hover:border-white/40 transition-all rounded-xl py-3.5 pl-10 shadow-inner backdrop-blur-md"
                placeholder="name@example.com"
              />
            </span>
          </div>

          <div className="flex flex-col gap-2 group">
            <label
              htmlFor="password"
              className="font-semibold text-white/90 ml-1 text-sm uppercase tracking-wider group-focus-within:text-teal-300 transition-colors"
            >
              Mật khẩu
            </label>
            <span className="p-input-icon-left w-full relative transition-all duration-300 transform group-focus-within:scale-[1.02]">
              <i className="pi pi-lock z-10 text-white/70 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-teal-300 transition-colors" />
              <Password
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                feedback={false}
                toggleMask
                className="w-full [&>input]:w-full [&>input]:bg-white/10 [&>input]:border-white/20 [&>input]:text-white [&>input]:placeholder-white/50 [&>input]:focus:bg-white/20 [&>input]:focus:border-teal-400 [&>input]:focus:ring-2 [&>input]:focus:ring-teal-400/30 [&>input]:hover:border-white/40 [&>input]:transition-all [&>input]:rounded-xl [&>input]:py-3.5 [&>input]:pl-10 [&>input]:shadow-inner [&>input]:backdrop-blur-md"
                placeholder="••••••••"
              />
            </span>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div
              className="flex items-center gap-2 group cursor-pointer"
              onClick={() => setChecked(!checked)}
            >
              <Checkbox
                inputId="remember"
                checked={checked}
                onChange={(e) => setChecked(e.checked || false)}
                className="[&_.p-checkbox-box]:bg-white/10 [&_.p-checkbox-box]:border-white/40 [&_.p-checkbox-box.p-highlight]:bg-teal-500 [&_.p-checkbox-box.p-highlight]:border-teal-500 [&_.p-checkbox-box]:transition-all"
              />
              <label
                htmlFor="remember"
                className="text-white/90 cursor-pointer select-none text-sm group-hover:text-white transition-colors"
              >
                Ghi nhớ đăng nhập
              </label>
            </div>
            <Link
              href="/auth/forgot"
              className="text-teal-200 hover:text-white transition-all text-sm font-medium hover:underline hover:scale-105 transform inline-block"
            >
              Quên mật khẩu?
            </Link>
          </div>

          <Button
            label={isLoading ? "ĐANG XỬ LÝ..." : "ĐĂNG NHẬP"}
            icon={isLoading ? "pi pi-spin pi-spinner" : ""}
            disabled={isLoading}
            className="w-full bg-linear-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 border-none text-white font-bold py-4 rounded-xl shadow-lg shadow-teal-500/30 transform active:scale-95 hover:-translate-y-1 transition-all duration-300 text-lg tracking-widest mt-4"
            type="submit"
          />

          <div className="text-center mt-8 pt-6 border-t border-white/10">
            <span className="text-white/70 text-sm">Chưa có tài khoản? </span>
            <Link
              href="/auth/register"
              className="text-teal-200 hover:text-white font-bold transition-colors text-sm hover:underline ml-1 uppercase tracking-wide"
            >
              Đăng ký ngay
            </Link>
          </div>
        </form>
      </div>

      <style jsx global>{`
        .p-password input {
          width: 100%;
        }
        .p-input-icon-left > i:first-of-type {
          left: 0.75rem;
          color: rgba(255, 255, 255, 0.7);
        }
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
