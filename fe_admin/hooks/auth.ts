import { useState } from "react";
import { useRouter } from "next/navigation";
import { dataRegister } from "../models/Users";
import {
  login as loginService,
  register as registerService,
  forgotPassword as forgotPasswordService,
  verifyOtp as verifyOtpService,
  resetPassword as resetPasswordService,
} from "../service/auth";
export function useAuth() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const login = async (email: string, password: string) => {
    try {
      const response = await loginService(email, password);
      setLoading(false);
      if (response.data.user) {
        const role = response.data.user.role?.toLowerCase();
        if (
          role === "Admin" ||
          role === "Staff" ||
          role === "Guide" ||
          role === "admin" ||
          role === "staff" ||
          role === "guide"
        ) {
          localStorage.setItem("user", JSON.stringify(response.data.user));
          localStorage.setItem("token", response.data.token);
          router.push("/managers/dashboard");
        }
      }
      return response;
    } catch (error) {
      setLoading(false);
      console.error(error);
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
      console.error(error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    router.push("/auth/login");
  };

  const forgotPassword = async (email: string) => {
    try {
      const response = await forgotPasswordService(email);
      setLoading(false);
      return response;
    } catch (error) {
      setLoading(false);
      console.error(error);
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
      console.error(error);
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
      console.error(error);
      throw error;
    }
  };

  return {
    loading,
    login,
    logout,
    register,
    forgotPassword,
    verifyOtp,
    resetPassword,
  };
}
