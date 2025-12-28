"use client";
import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/auth";
import { userService } from "@/services/userService";
import { bookingService } from "@/services/bookingService";
import { TabView, TabPanel } from "primereact/tabview";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { Tag } from "primereact/tag";
import { Dropdown } from "primereact/dropdown";
import { Dialog } from "primereact/dialog";
import { API_URL } from "@/models/url";
import { ProgressSpinner } from "primereact/progressspinner";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { Badge } from "primereact/badge";

export default function Profile() {
  const router = useRouter();
  const { user, login, logout } = useAuth();
  const toast = useRef<Toast>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);

  // Profile Form State
  const [profileData, setProfileData] = useState({
    name: "",
    phone: "",
    address: "",
    email: "", // Read-only
    avatar: "",
    sex: "",
    country: "",
  });
  const [selectedAvatar, setSelectedAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  // Password Form State
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Booking Detail Modal
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [showBookingDialog, setShowBookingDialog] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/auth/login");
      return;
    }

    if (user) {
      setProfileData({
        name: user.name || "",
        phone: user.phone || "",
        address: user.address || "",
        email: user.email || "",
        avatar: user.avatar || "",
        sex: user.sex || "",
        country: user.country || "",
      });
    }
  }, [user]);

  useEffect(() => {
    if (activeIndex === 2) {
      loadBookings();
    }
  }, [activeIndex]);

  const loadBookings = async () => {
    setLoadingBookings(true);
    try {
      const res = await bookingService.getMyBookings();
      if (res.success) {
        setBookings(res.data);
      }
    } catch (error) {
      console.error("Failed to load bookings", error);
    } finally {
      setLoadingBookings(false);
    }
  };

  // --- Profile Handlers ---
  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const onAvatarSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedAvatar(file);
      const reader = new FileReader();
      reader.onload = (e) => setAvatarPreview(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", profileData.name);
      formData.append("phone", profileData.phone);
      formData.append("address", profileData.address);
      formData.append("sex", profileData.sex);
      formData.append("country", profileData.country);
      if (selectedAvatar) {
        formData.append("avatar", selectedAvatar);
      }

      const res = await userService.updateProfile(user.id, formData);
      if (res.success) {
        toast.current?.show({
          severity: "success",
          summary: "Thành công",
          detail: "Cập nhật hồ sơ thành công",
        });
        localStorage.setItem("user", JSON.stringify(res.data));
        window.location.reload();
      }
    } catch (error: any) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: error.message || "Cập nhật thất bại",
      });
    } finally {
      setLoading(false);
    }
  };

  // --- Password Handlers ---
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Mật khẩu xác nhận không khớp",
      });
      return;
    }

    setLoading(true);
    try {
      const res = await userService.changePassword(user.id, {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });

      if (res.success) {
        toast.current?.show({
          severity: "success",
          summary: "Thành công",
          detail: "Đổi mật khẩu thành công",
        });
        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      }
    } catch (error: any) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: error.message || "Đổi mật khẩu thất bại",
      });
    } finally {
      setLoading(false);
    }
  };

  // --- Deactivate Account ---
  const handleDeactivate = () => {
    confirmDialog({
      message:
        "Bạn có chắc chắn muốn vô hiệu hóa tài khoản? Bạn sẽ bị đăng xuất ngay lập tức.",
      header: "Xác nhận vô hiệu hóa",
      icon: "pi pi-exclamation-triangle",
      acceptClassName: "p-button-danger",
      accept: async () => {
        try {
          if (user?.id) {
            await userService.deactivateAccount(user.id);
            toast.current?.show({
              severity: "success",
              summary: "Thành công",
              detail: "Tài khoản đã được vô hiệu hóa",
            });
            setTimeout(() => {
              logout();
            }, 1000);
          }
        } catch (error: any) {
          toast.current?.show({
            severity: "error",
            summary: "Lỗi",
            detail: error.message || "Không thể vô hiệu hóa tài khoản",
          });
        }
      },
    });
  };

  const handleCancelBooking = (booking: any) => {
    confirmDialog({
      message: (
        <div className="flex flex-col gap-2">
          <p className="font-semibold text-slate-800 text-lg">
            Xác nhận hủy đơn hàng?
          </p>
          <p className="text-slate-500">
            Bạn có chắc chắn muốn hủy đơn hàng{" "}
            <span className="font-bold text-slate-700">
              #{booking.id?.substring(0, 8)}
            </span>{" "}
            không?
          </p>
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100 flex items-start gap-2 mt-1">
            <i className="pi pi-info-circle mt-0.5"></i>
            <div>
              <p className="font-bold">Lưu ý quan trọng:</p>
              <ul className="list-disc list-inside mt-1 space-y-0.5">
                <li>Hành động này không thể hoàn tác.</li>
                <li>Hủy trước 7 ngày: Hoàn 100% phí.</li>
                <li>Hủy từ 3-7 ngày: Hoàn 50% phí.</li>
                <li>Dưới 3 ngày: Không hoàn tiền.</li>
              </ul>
            </div>
          </div>
        </div>
      ),
      header: "Hủy Đơn Hàng",
      icon: "pi pi-exclamation-triangle text-red-500 text-4xl",
      acceptClassName: "p-button-danger",
      acceptLabel: "Xác Nhận Hủy",
      rejectLabel: "Suy Nghĩ Lại",
      accept: async () => {
        setLoading(true);
        try {
          const res = await bookingService.cancelBooking(booking.id);
          if (res.success) {
            toast.current?.show({
              severity: "success",
              summary: "Hủy thành công",
              detail: res.message,
              life: 5000,
            });
            loadBookings();
          }
        } catch (error: any) {
          toast.current?.show({
            severity: "error",
            summary: "Không thể hủy",
            detail: error.message || "Đã có lỗi xảy ra",
            life: 8000,
            content: (props) => (
              <div className="flex flex-col gap-1 w-full bg-red-50 p-3 rounded-md border-l-4 border-red-500 shadow-md">
                <div className="font-bold text-lg text-red-700">
                  {props.message.summary}
                </div>
                <div className="text-base text-red-600">
                  {props.message.detail}
                </div>
                <div className="text-sm text-red-500 mt-1 italic">
                  Vui lòng liên hệ CSKH nếu cần hỗ trợ.
                </div>
              </div>
            ),
          });
        } finally {
          setLoading(false);
        }
      },
      contentClassName: "p-0",
    });
  };

  // Helper for Detail Modal
  const statusTemplate = (rowData: any) => {
    const statusConfig: Record<
      string,
      { severity: "success" | "warning" | "danger" | "info"; label: string }
    > = {
      Pending: { severity: "warning", label: "Chờ xác nhận" },
      Confirmed: { severity: "success", label: "Đã xác nhận" },
      Cancelled: { severity: "danger", label: "Đã hủy" },
      Rejected: { severity: "danger", label: "Từ chối" },
      Completed: { severity: "info", label: "Hoàn thành" },
    };
    const config = statusConfig[rowData.status] || {
      severity: "info",
      label: rowData.status,
      className: "bg-slate-100 text-slate-800",
    };
    return (
      <Tag
        value={config.label}
        severity={config.severity}
        className="px-3 py-1"
      />
    );
  };

  if (!user) {
    return (
      <div className="h-screen flex items-center justify-center">
        <ProgressSpinner />
      </div>
    );
  }

  // --- Render Booking List Item ---
  const renderBookingItem = (booking: any) => {
    const tourImage = booking.tour?.tour_images?.[0]?.image_url
      ? `${API_URL}${booking.tour.tour_images[0].image_url}`
      : "https://via.placeholder.com/150";

    return (
      <div
        key={booking.id}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow p-5 mb-4 flex flex-col md:flex-row gap-5 items-start"
      >
        {/* Image */}
        <div className="w-full md:w-48 h-32 shrink-0 rounded-xl overflow-hidden bg-slate-100 relative">
          <img
            src={tourImage}
            alt={booking.tour?.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-slate-700 shadow-sm">
            {booking.id.substring(0, 8).toUpperCase()}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0 flex flex-col justify-between h-auto gap-3">
          <div>
            <div className="flex justify-between items-start">
              <h3
                className="text-lg font-bold text-slate-800 line-clamp-2 hover:text-teal-600 transition-colors cursor-pointer"
                onClick={() => router.push(`/pages/tours/${booking.tour_id}`)}
              >
                {booking.tour?.name || "Tên tour không có sẵn"}
              </h3>
              {statusTemplate(booking)}
            </div>
            <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <i className="pi pi-calendar"></i>
                {new Date(booking.booking_date).toLocaleDateString("vi-VN")}
              </span>
              <span className="flex items-center gap-1">
                <i className="pi pi-users"></i>
                {booking.adult_quantity +
                  booking.child_quantity +
                  booking.toddler_quantity +
                  booking.infant_quantity}{" "}
                khách
              </span>
            </div>
          </div>

          <div className="flex items-end justify-between mt-auto">
            <div className="flex flex-col">
              <span className="text-xs text-slate-500">Tổng thanh toán</span>
              <span className="text-xl font-bold text-red-600">
                {Number(booking.total_price).toLocaleString("vi-VN")} đ
              </span>
            </div>
            <div className="flex gap-2">
              {(booking.status === "Pending" ||
                booking.status === "Confirmed") && (
                <Button
                  label="Hủy đơn"
                  icon="pi pi-times"
                  className="p-button-danger p-button-text p-button-sm"
                  onClick={() => handleCancelBooking(booking)}
                />
              )}
              <Button
                label="Xem chi tiết"
                icon="pi pi-angle-right"
                iconPos="right"
                className="p-button-text p-button-sm text-teal-600 hover:text-teal-700 hover:bg-teal-50"
                onClick={async () => {
                  setLoading(true);
                  try {
                    const res = await bookingService.getBookingById(booking.id);
                    if (res.success) {
                      setSelectedBooking(res.data);
                      setShowBookingDialog(true);
                    }
                  } catch (error) {
                    console.error("Failed to load booking details");
                  } finally {
                    setLoading(false);
                  }
                }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 pb-20 font-inter">
      <Toast ref={toast} />
      <ConfirmDialog />

      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-3xl font-bold text-slate-800 mb-8 flex items-center gap-3">
          <i className="pi pi-user-edit text-teal-600"></i>
          Quản lý tài khoản
        </h1>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <TabView
            activeIndex={activeIndex}
            onTabChange={(e) => setActiveIndex(e.index)}
            className="p-tabview-custom"
          >
            {/* TAB 1: USER INFO - Redesigned */}
            <TabPanel header="Thông tin cá nhân" leftIcon="pi pi-id-card mr-2">
              <div className="p-6 md:p-10 bg-slate-50/30">
                <form
                  onSubmit={handleUpdateProfile}
                  className="flex flex-col lg:flex-row gap-10"
                >
                  {/* Left Column: Avatar & Summary */}
                  <div className="w-full lg:w-1/3 flex flex-col gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                      <div className="relative w-40 h-40 group mx-auto mb-4">
                        <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-lg ring-4 ring-slate-50">
                          <img
                            src={
                              avatarPreview ||
                              (profileData.avatar
                                ? `${API_URL}${profileData.avatar}`
                                : "/default-avatar.png")
                            }
                            alt="Avatar"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            onError={(e) =>
                              (e.currentTarget.src =
                                "https://via.placeholder.com/150")
                            }
                          />
                        </div>
                        <div
                          className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer backdrop-blur-sm"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <span className="text-white font-medium text-sm flex flex-col items-center gap-1">
                            <i className="pi pi-camera text-2xl"></i>
                            Đổi ảnh
                          </span>
                        </div>
                      </div>

                      <h2 className="text-xl font-bold text-slate-800">
                        {profileData.name || "Chưa cập nhật tên"}
                      </h2>
                      <p className="text-slate-500 text-sm mb-4">
                        {profileData.email}
                      </p>
                      <Tag
                        value={user.role || "Member"}
                        severity="info"
                        className="px-3"
                      />

                      <input
                        type="file"
                        ref={fileInputRef}
                        accept="image/*"
                        onChange={onAvatarSelect}
                        className="hidden"
                      />
                    </div>

                    {/* Danger Zone - Moved to sidebar for better visibility/context */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-100/50 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-1 h-full bg-red-400"></div>
                      <h3 className="text-red-600 font-bold mb-2 flex items-center gap-2">
                        <i className="pi pi-exclamation-triangle"></i>
                        Khu vực nguy hiểm
                      </h3>
                      <p className="text-sm text-slate-500 mb-4 leading-relaxed">
                        Vô hiệu hóa tài khoản sẽ tạm thời đóng băng quyền truy
                        cập của bạn. Dữ liệu sẽ được bảo lưu.
                      </p>
                      <Button
                        label="Vô hiệu hóa tài khoản"
                        severity="danger"
                        size="small"
                        outlined
                        className="w-full"
                        onClick={handleDeactivate}
                        type="button"
                      />
                    </div>
                  </div>

                  {/* Right Column: Form Inputs */}
                  <div className="w-full lg:w-2/3">
                    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 h-full">
                      <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2 pb-4 border-b border-slate-50">
                        <i className="pi pi-user-edit text-teal-600 bg-teal-50 p-2 rounded-lg"></i>
                        Thông tin cơ bản
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name */}
                        <div className="flex flex-col gap-2">
                          <label className="text-sm font-semibold text-slate-700">
                            Họ và tên
                          </label>
                          <div className="relative">
                            <i className="pi pi-user absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg z-10" />
                            <InputText
                              name="name"
                              value={profileData.name}
                              onChange={handleProfileChange}
                              placeholder="Nhập họ và tên"
                              className="w-full pl-12! py-3 border-slate-200 focus:border-teal-500 hover:border-teal-300 transition-colors rounded-xl font-medium text-slate-700"
                            />
                          </div>
                        </div>

                        {/* Gender */}
                        <div className="flex flex-col gap-2">
                          <label className="text-sm font-semibold text-slate-700">
                            Giới tính
                          </label>
                          <div className="relative w-full">
                            <i className="pi pi-users absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg z-10 pointer-events-none" />
                            <Dropdown
                              value={profileData.sex}
                              onChange={(e) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  sex: e.value,
                                }))
                              }
                              options={[
                                { label: "Nam", value: "Nam" },
                                { label: "Nữ", value: "Nữ" },
                                { label: "Khác", value: "Khác" },
                              ]}
                              placeholder="Chọn giới tính"
                              className="w-full border-slate-200 focus:border-teal-500 hover:border-teal-300 rounded-xl"
                              pt={{
                                input: {
                                  className:
                                    "pl-12! py-3 font-medium text-slate-700",
                                },
                                wrapper: { className: "rounded-xl" },
                              }}
                            />
                          </div>
                        </div>

                        {/* Country */}
                        <div className="flex flex-col gap-2">
                          <label className="text-sm font-semibold text-slate-700">
                            Quốc gia
                          </label>
                          <div className="relative">
                            <i className="pi pi-globe absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg z-10" />
                            <InputText
                              name="country"
                              value={profileData.country}
                              onChange={handleProfileChange}
                              placeholder="Nhập quốc gia"
                              className="w-full pl-12! py-3 border-slate-200 focus:border-teal-500 hover:border-teal-300 transition-colors rounded-xl font-medium text-slate-700"
                            />
                          </div>
                        </div>

                        {/* Phone */}
                        <div className="flex flex-col gap-2">
                          <label className="text-sm font-semibold text-slate-700">
                            Số điện thoại
                          </label>
                          <div className="relative">
                            <i className="pi pi-phone absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg z-10" />
                            <InputText
                              name="phone"
                              value={profileData.phone}
                              onChange={handleProfileChange}
                              placeholder="Nhập số điện thoại"
                              className="w-full pl-12! py-3 border-slate-200 focus:border-teal-500 hover:border-teal-300 transition-colors rounded-xl font-medium text-slate-700"
                            />
                          </div>
                        </div>

                        {/* Address */}
                        <div className="flex flex-col gap-2 md:col-span-2">
                          <label className="text-sm font-semibold text-slate-700">
                            Địa chỉ
                          </label>
                          <div className="relative">
                            <i className="pi pi-map-marker absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg z-10" />
                            <InputText
                              name="address"
                              value={profileData.address}
                              onChange={handleProfileChange}
                              placeholder="Nhập địa chỉ chi tiết"
                              className="w-full pl-12! py-3 border-slate-200 focus:border-teal-500 hover:border-teal-300 transition-colors rounded-xl font-medium text-slate-700"
                            />
                          </div>
                        </div>

                        {/* Email (Readonly) */}
                        <div className="flex flex-col gap-2 md:col-span-2">
                          <label className="text-sm font-semibold text-slate-500">
                            Email (Không thể thay đổi)
                          </label>
                          <div className="relative">
                            <i className="pi pi-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg z-10" />
                            <InputText
                              name="email"
                              value={profileData.email}
                              disabled
                              className="w-full pl-12! py-3 border-slate-100 bg-slate-50 text-slate-500 rounded-xl"
                            />
                            <i className="pi pi-lock absolute right-4 top-1/2 -translate-y-1/2 text-slate-300" />
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 flex justify-end">
                        <Button
                          label="Lưu thay đổi"
                          icon="pi pi-check"
                          loading={loading}
                          className="bg-teal-600 border-teal-600 hover:bg-teal-700 px-8 py-3 rounded-xl font-bold shadow-lg shadow-teal-200"
                        />
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </TabPanel>

            {/* TAB 2: PASSWORD - Redesigned */}
            <TabPanel header="Đổi mật khẩu" leftIcon="pi pi-lock mr-2">
              <div className="flex justify-center items-start min-h-[400px] p-8 bg-slate-50/30">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-500">
                      <i className="pi pi-shield text-2xl"></i>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">
                      Bảo mật tài khoản
                    </h2>
                    <p className="text-slate-500 text-sm">
                      Cập nhật mật khẩu thường xuyên để bảo vệ tài khoản của bạn
                    </p>
                  </div>

                  <form onSubmit={handleChangePassword} className="space-y-5">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-slate-700">
                        Mật khẩu hiện tại
                      </label>
                      <div className="relative">
                        <i className="pi pi-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg z-10" />
                        <InputText
                          type="password"
                          name="currentPassword"
                          value={passwordData.currentPassword}
                          onChange={handlePasswordChange}
                          className="w-full pl-12! py-3 border-slate-200 focus:border-teal-500 hover:border-teal-300 transition-colors rounded-xl font-medium text-slate-700"
                          placeholder="••••••••"
                          required
                        />
                      </div>
                    </div>

                    <div className="h-px bg-slate-100 w-full my-2"></div>

                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-slate-700">
                        Mật khẩu mới
                      </label>
                      <div className="relative">
                        <i className="pi pi-key absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg z-10" />
                        <InputText
                          type="password"
                          name="newPassword"
                          value={passwordData.newPassword}
                          onChange={handlePasswordChange}
                          className="w-full pl-12! py-3 border-slate-200 focus:border-teal-500 hover:border-teal-300 transition-colors rounded-xl font-medium text-slate-700"
                          placeholder="••••••••"
                          required
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-semibold text-slate-700">
                        Xác nhận mật khẩu mới
                      </label>
                      <div className="relative">
                        <i className="pi pi-check-circle absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg z-10" />
                        <InputText
                          type="password"
                          name="confirmPassword"
                          value={passwordData.confirmPassword}
                          onChange={handlePasswordChange}
                          className="w-full pl-12! py-3 border-slate-200 focus:border-teal-500 hover:border-teal-300 transition-colors rounded-xl font-medium text-slate-700"
                          placeholder="••••••••"
                          required
                        />
                      </div>
                    </div>

                    <div className="pt-4">
                      <Button
                        label="Đổi mật khẩu"
                        icon="pi pi-save"
                        loading={loading}
                        className="w-full bg-blue-600 border-blue-600 hover:bg-blue-700 py-3 rounded-xl font-bold shadow-lg shadow-blue-200"
                      />
                    </div>
                  </form>
                </div>
              </div>
            </TabPanel>

            {/* TAB 3: BOOKING HISTORY - Already Redesigned */}
            <TabPanel header="Lịch sử đơn hàng" leftIcon="pi pi-history mr-2">
              <div className="p-4 md:p-8 bg-slate-50/50 min-h-[400px]">
                {loadingBookings ? (
                  <div className="flex justify-center items-center h-40">
                    <ProgressSpinner className="w-10 h-10" />
                  </div>
                ) : bookings && bookings.length > 0 ? (
                  <div className="flex flex-col gap-4">
                    {bookings.map((booking) => renderBookingItem(booking))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-10 text-slate-400">
                    <i className="pi pi-inbox text-5xl mb-3"></i>
                    <p>Bạn chưa có đơn hàng nào.</p>
                  </div>
                )}
              </div>
            </TabPanel>
          </TabView>
        </div>
      </div>

      {/* Enhanced Booking Details Dialog Matching Admin UI */}
      <Dialog
        visible={showBookingDialog}
        onHide={() => {
          setShowBookingDialog(false);
          setSelectedBooking(null);
        }}
        header={
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
              <i className="pi pi-file-o text-xl"></i>
            </div>
            <div>
              <span className="font-bold text-gray-800 text-lg block">
                Chi tiết đơn hàng
              </span>
              <span className="text-sm text-gray-500 font-normal">
                Mã đơn: {selectedBooking?.id}
              </span>
            </div>
          </div>
        }
        style={{ width: "950px", maxHeight: "90vh" }}
        className="custom-dialog"
        contentClassName="p-0"
      >
        {selectedBooking && (
          <div className="flex flex-col max-h-[75vh] overflow-y-auto">
            {/* Status Banner */}
            <div className="sticky top-0 z-10 bg-white border-b border-gray-100 p-4 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm font-medium">
                  Trạng thái đơn hàng:
                </span>
                {statusTemplate(selectedBooking)}
              </div>
              <div className="text-sm text-gray-500">
                Ngày đặt:{" "}
                <span className="font-medium text-gray-900">
                  {new Date(selectedBooking.booking_date).toLocaleString(
                    "vi-VN"
                  )}
                </span>
              </div>
            </div>

            <div className="p-6 space-y-6 bg-gray-50/50">
              {/* Main Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Customer Info */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                  <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2 pb-3 border-b border-gray-50">
                    <i className="pi pi-user text-teal-600 bg-teal-50 p-2 rounded-lg"></i>
                    Thông tin khách hàng
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-id-card"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Họ và tên
                        </p>
                        <p className="text-gray-900 font-medium">
                          {selectedBooking.user?.name || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-envelope"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Email
                        </p>
                        <p className="text-gray-900 font-medium">
                          {selectedBooking.user?.email || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-phone"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Số điện thoại
                        </p>
                        <p className="text-gray-900 font-medium">
                          {selectedBooking.user?.phone || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-map-marker"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Địa chỉ
                        </p>
                        <p className="text-gray-900 font-medium">
                          {selectedBooking.user?.address || "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tour Info */}
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                  <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2 pb-3 border-b border-gray-50">
                    <i className="pi pi-map text-blue-600 bg-blue-50 p-2 rounded-lg"></i>
                    Thông tin Tour
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-full h-32 rounded-lg overflow-hidden mb-2">
                        <img
                          src={
                            selectedBooking.tour?.tour_images?.[0]?.image_url
                              ? `${API_URL}${selectedBooking.tour.tour_images[0].image_url}`
                              : "https://via.placeholder.com/300x150"
                          }
                          alt={selectedBooking.tour?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-flag"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Tên Tour
                        </p>
                        <p className="text-gray-900 font-medium line-clamp-2">
                          {selectedBooking.tour?.name || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-calendar"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Ngày khởi hành
                        </p>
                        <p className="text-gray-900 font-medium">
                          {selectedBooking.departure?.departure_date
                            ? new Date(
                                selectedBooking.departure.departure_date
                              ).toLocaleDateString("vi-VN")
                            : "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-8 mt-1 text-gray-400">
                        <i className="pi pi-users"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">
                          Số lượng khách
                        </p>
                        <div className="flex flex-wrap gap-2 mt-1">
                          <Tag
                            value={`Người lớn: ${selectedBooking.adult_quantity}`}
                            severity="info"
                            className="bg-blue-50 text-blue-700 border border-blue-100"
                          />
                          {selectedBooking.child_quantity > 0 && (
                            <Tag
                              value={`Trẻ em: ${selectedBooking.child_quantity}`}
                              severity="success"
                              className="bg-green-50 text-green-700 border border-green-100"
                            />
                          )}
                          {(selectedBooking.toddler_quantity > 0 ||
                            selectedBooking.infant_quantity > 0) && (
                            <Tag
                              value={`Em bé: ${
                                selectedBooking.toddler_quantity +
                                selectedBooking.infant_quantity
                              }`}
                              severity="warning"
                              className="bg-orange-50 text-orange-700 border border-orange-100"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Note Section */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2 pb-3 border-b border-gray-50">
                  <i className="pi pi-align-left text-orange-600 bg-orange-50 p-2 rounded-lg"></i>
                  Ghi chú đơn hàng
                </h3>
                <div className="bg-yellow-50/50 p-4 rounded-xl border border-yellow-100 text-gray-700 leading-relaxed italic">
                  {selectedBooking.note ? (
                    <>
                      <i className="pi pi-info-circle mr-2 text-yellow-600"></i>
                      {selectedBooking.note}
                    </>
                  ) : (
                    <span className="text-gray-400 not-italic">
                      Không có ghi chú nào cho đơn hàng này.
                    </span>
                  )}
                </div>
              </div>

              {/* Travelers List */}
              {selectedBooking.tour_booking_customers &&
                selectedBooking.tour_booking_customers.length > 0 && (
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2 pb-3 border-b border-gray-50">
                      <i className="pi pi-users text-purple-600 bg-purple-50 p-2 rounded-lg"></i>
                      Danh sách người đi (
                      {selectedBooking.tour_booking_customers.length} khách)
                    </h3>
                    <div className="overflow-hidden rounded-xl border border-gray-200">
                      <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-6 py-3 font-semibold">STT</th>
                            <th className="px-6 py-3 font-semibold">
                              Họ và tên
                            </th>
                            <th className="px-6 py-3 font-semibold">
                              Ngày sinh
                            </th>
                            <th className="px-6 py-3 font-semibold">Tuổi</th>
                            <th className="px-6 py-3 font-semibold">
                              Giới tính
                            </th>
                            <th className="px-6 py-3 font-semibold text-right">
                              Giá áp dụng
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {selectedBooking.tour_booking_customers.map(
                            (customer: any, index: number) => (
                              <tr
                                key={customer.id}
                                className="bg-white hover:bg-gray-50 transition-colors"
                              >
                                <td className="px-6 py-4">{index + 1}</td>
                                <td className="px-6 py-4 font-medium text-gray-900">
                                  {customer.full_name}
                                </td>
                                <td className="px-6 py-4">
                                  {new Date(
                                    customer.birthday
                                  ).toLocaleDateString("vi-VN")}
                                </td>
                                <td className="px-6 py-4">
                                  {customer.age} tuổi
                                </td>
                                <td className="px-6 py-4">
                                  <Tag
                                    value={
                                      customer.gender === "Male" ? "Nam" : "Nữ"
                                    }
                                    severity={
                                      customer.gender === "Male"
                                        ? "info"
                                        : "danger"
                                    }
                                    className="px-2"
                                  />
                                </td>
                                <td className="px-6 py-4 text-right font-medium text-emerald-600">
                                  {Number(
                                    customer.price_applied
                                  ).toLocaleString()}{" "}
                                  VNĐ
                                </td>
                              </tr>
                            )
                          )}
                        </tbody>
                        <tfoot className="bg-gray-50 border-t border-gray-200 font-semibold text-gray-900">
                          <tr>
                            <td
                              colSpan={5}
                              className="px-6 py-3 text-right text-gray-600"
                            >
                              Tổng cộng:
                            </td>
                            <td className="px-6 py-3 text-right text-emerald-600">
                              {selectedBooking.tour_booking_customers
                                .reduce(
                                  (sum: any, c: any) =>
                                    sum + Number(c.price_applied),
                                  0
                                )
                                .toLocaleString()}{" "}
                              VNĐ
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </div>
                )}

              {/* Payment Summary */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-gray-800 font-bold mb-4 flex items-center gap-2 pb-3 border-b border-gray-50">
                  <i className="pi pi-wallet text-emerald-600 bg-emerald-50 p-2 rounded-lg"></i>
                  Chi tiết thanh toán
                </h3>
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-gray-50 rounded-xl p-6">
                  <div className="space-y-3 w-full md:w-1/2">
                    <div className="flex justify-between text-gray-600">
                      <span>Phương thức thanh toán:</span>
                      <span className="font-medium text-gray-900">
                        {selectedBooking.payment?.method ||
                          "Thanh toán trực tiếp"}
                      </span>
                    </div>
                    {selectedBooking.voucher && (
                      <div className="flex justify-between text-purple-600">
                        <span>Voucher áp dụng:</span>
                        <span className="font-bold bg-purple-100 px-2 py-0.5 rounded text-xs">
                          {selectedBooking.voucher.code}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-gray-600">
                      <span>Tổng tiền tour:</span>
                      <span>
                        {Number(selectedBooking.total_price).toLocaleString()}{" "}
                        VNĐ
                      </span>
                    </div>
                    <div className="flex justify-between text-red-500">
                      <span>Giảm giá:</span>
                      <span>
                        -
                        {Number(
                          selectedBooking.discount_amount || 0
                        ).toLocaleString()}{" "}
                        VNĐ
                      </span>
                    </div>
                  </div>

                  <div className="hidden md:block w-px h-24 bg-gray-200"></div>

                  <div className="w-full md:w-1/2 flex flex-col items-end justify-center text-right">
                    <span className="text-gray-500 text-sm mb-1 uppercase tracking-wide font-medium">
                      Thành tiền
                    </span>
                    <span className="text-4xl font-extrabold text-emerald-600 tracking-tight">
                      {Number(selectedBooking.final_price).toLocaleString()}
                    </span>
                    <span className="text-emerald-600/70 font-medium">VNĐ</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end pt-4 gap-3">
                <Button
                  label="Đóng"
                  icon="pi pi-times"
                  outlined
                  className="p-button-text"
                  onClick={() => setShowBookingDialog(false)}
                />
                <Button
                  label="Tải hóa đơn / Vé điện tử"
                  icon="pi pi-download"
                  severity="help"
                  onClick={() =>
                    router.push(
                      `/pages/booking/success?id=${selectedBooking.id}`
                    )
                  }
                />
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
