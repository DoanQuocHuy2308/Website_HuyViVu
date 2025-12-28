"use client";
import { useEffect, useRef } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function AxiosInterceptorSetup() {
  const router = useRouter();
  const interceptorId = useRef<number | null>(null);

  useEffect(() => {
    // Prevent adding multiple interceptors
    if (interceptorId.current !== null) {
      return;
    }

    // Add response interceptor
    interceptorId.current = axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (
          error.response &&
          (error.response.status === 401 || error.response.status === 403)
        ) {
          // Prevent loop if already on login page
          if (
            typeof window !== "undefined" &&
            !window.location.pathname.includes("/auth/login")
          ) {
            // Clear auth data
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            // Redirect to login
            window.location.href = "/auth/login?expired=true";
          }
        }
        return Promise.reject(error);
      }
    );

    return () => {
      if (interceptorId.current !== null) {
        axios.interceptors.response.eject(interceptorId.current);
        interceptorId.current = null;
      }
    };
  }, [router]);

  return null;
}
