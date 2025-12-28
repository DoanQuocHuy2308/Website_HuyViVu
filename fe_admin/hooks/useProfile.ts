import { useState, useEffect, useRef } from "react";
import { Toast } from "primereact/toast";
import { profileService } from "@/service/profileService";
import { Users } from "@/models/Users";
import { API_URL } from "@/models/url";

export const useProfile = () => {
  const toast = useRef<Toast>(null);
  const [user, setUser] = useState<Users | null>(null);
  const [loading, setLoading] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  // Profile form state
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    country: "",
    sex: "",
  });

  // Password form state
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Load user from localStorage on mount
  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      setProfileData({
        name: parsedUser.name || "",
        email: parsedUser.email || "",
        phone: parsedUser.phone || "",
        address: parsedUser.address || "",
        country: parsedUser.country || "",
        sex: parsedUser.sex || "",
      });
      if (parsedUser.avatar) {
        setAvatarPreview(API_URL + parsedUser.avatar);
      }
    }
  }, []);

  // Update profile
  const updateProfile = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const result = await profileService.updateProfile(user.id, profileData);

      if (result.success) {
        const updatedUser = { ...user, ...profileData };
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setUser(updatedUser);

        toast.current?.show({
          severity: "success",
          summary: "Thành công",
          detail: "Cập nhật thông tin thành công",
          life: 3000,
        });
        window.location.reload();
        return true;
      }
      return false;
    } catch (error: any) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: error.message || "Cập nhật thất bại",
        life: 3000,
      });
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Change password
  const changePassword = async () => {
    if (!user) return false;

    // Validation
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.current?.show({
        severity: "warn",
        summary: "Cảnh báo",
        detail: "Mật khẩu xác nhận không khớp",
        life: 3000,
      });
      return false;
    }

    if (passwordData.newPassword.length < 6) {
      toast.current?.show({
        severity: "warn",
        summary: "Cảnh báo",
        detail: "Mật khẩu mới phải có ít nhất 6 ký tự",
        life: 3000,
      });
      return false;
    }

    setLoading(true);
    try {
      const result = await profileService.changePassword(
        user.id,
        passwordData.currentPassword,
        passwordData.newPassword
      );

      if (result.success) {
        toast.current?.show({
          severity: "success",
          summary: "Thành công",
          detail: "Đổi mật khẩu thành công",
          life: 3000,
        });
        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
        return true;
      }
      return false;
    } catch (error: any) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: error.message || "Đổi mật khẩu thất bại",
        life: 3000,
      });
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Update avatar
  const updateAvatar = async (file: File) => {
    if (!user) return false;

    setLoading(true);
    try {
      const result = await profileService.updateAvatar(user.id, file);

      if (result.success && result.data.avatar) {
        const updatedUser = { ...user, avatar: result.data.avatar };
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setUser(updatedUser);
        setAvatarPreview(API_URL + result.data.avatar);

        toast.current?.show({
          severity: "success",
          summary: "Thành công",
          detail: "Cập nhật ảnh đại diện thành công",
          life: 3000,
        });
        return true;
      }
      return false;
    } catch (error: any) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: error.message || "Cập nhật ảnh đại diện thất bại",
        life: 3000,
      });
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Reset profile form to original user data
  const resetProfileForm = () => {
    if (user) {
      setProfileData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        country: user.country || "",
        sex: user.sex || "",
      });
    }
  };

  // Reset password form
  const resetPasswordForm = () => {
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  return {
    // State
    user,
    loading,
    avatarPreview,
    profileData,
    passwordData,
    toast,

    // Setters
    setProfileData,
    setPasswordData,

    // Actions
    updateProfile,
    changePassword,
    updateAvatar,
    resetProfileForm,
    resetPasswordForm,
  };
};
