import axios from "axios";
import { API_URL } from "../models/url";
import { dataRegister } from "../models/Users";

export const login = async (email: string, password: string) => {
  const response = await axios.post(`${API_URL}/auth/login`, {
    email,
    password,
  });
  return response.data;
};

export const register = async (data: dataRegister) => {
  const response = await axios.post(`${API_URL}/auth/register-employee`, data);
  return response.data;
};

export const logout = async () => {
  const response = await axios.post(`${API_URL}/auth/logout`);
  return response.data;
};

export const forgotPassword = async (email: string) => {
  const response = await axios.post(`${API_URL}/auth/forgot-password`, {
    email,
  });
  return response.data;
};

export const verifyOtp = async (email: string, otp: string) => {
  const response = await axios.post(`${API_URL}/auth/verify-otp`, {
    email,
    otp,
  });
  return response.data;
};

export const resetPassword = async (
  email: string,
  otp: string,
  newPassword: string
) => {
  const response = await axios.post(`${API_URL}/auth/reset-password`, {
    email,
    otp,
    newPassword,
  });
  return response.data;
};
