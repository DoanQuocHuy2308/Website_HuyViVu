import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { dataRegister } from "../models/Users";
import {
  login as loginService,
  register as registerService,
  forgotPassword as forgotPasswordService,
  verifyOtp as verifyOtpService,
  resetPassword as resetPasswordService,
} from "../services/auth";

export function useAuth() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    // Load user from localStorage on mount
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Error parsing user from localStorage:", error);
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await loginService(email, password);

      if (response.data.user && response.data.user.status === "Blocked") {
        throw new Error("Tài khoản của bạn đã bị khóa.");
      }

      setLoading(false);
      if (response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user));
        localStorage.setItem("token", response.data.token);
        setUser(response.data.user);
        router.push("/pages/home");
      }
      return response;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const register = async (dataRegister: dataRegister) => {
    try {
      const response = await registerService(dataRegister);
      setLoading(false);
      if (response) {
        router.push("/auth/login");
      }
      return response;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    router.push("/auth/login");
  };

  const forgotPassword = async (email: string) => {
    try {
      const response = await forgotPasswordService(email);
      setLoading(false);
      return response;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const verifyOtp = async (email: string, otp: string) => {
    try {
      const response = await verifyOtpService(email, otp);
      setLoading(false);
      return response;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const resetPassword = async (
    email: string,
    otp: string,
    newPassword: string
  ) => {
    try {
      const response = await resetPasswordService(email, otp, newPassword);
      setLoading(false);
      return response;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  return {
    user,
    loading,
    login,
    logout,
    register,
    forgotPassword,
    verifyOtp,
    resetPassword,
  };
}
