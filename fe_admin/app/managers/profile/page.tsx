"use client";

import React, { useRef } from "react";
import { Card } from "primereact/card";
import { TabView, TabPanel } from "primereact/tabview";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Avatar } from "primereact/avatar";
import { FileUpload } from "primereact/fileupload";
import { Dropdown } from "primereact/dropdown";
import { Password } from "primereact/password";
import { Toast } from "primereact/toast";
import { Divider } from "primereact/divider";
import { Tag } from "primereact/tag";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";
import { useProfile } from "../../../hooks/useProfile";

export default function ProfilePage() {
  useDocumentTitle("Hồ sơ cá nhân");

  const fileUploadRef = useRef<FileUpload>(null);

  const {
    user,
    loading,
    avatarPreview,
    profileData,
    passwordData,
    toast,
    setProfileData,
    setPasswordData,
    updateProfile,
    changePassword,
    updateAvatar,
    resetProfileForm,
    resetPasswordForm,
  } = useProfile();

  const sexOptions = [
    { label: "Nam", value: "Nam" },
    { label: "Nữ", value: "Nữ" },
    { label: "Khác", value: "Khác" },
  ];

  const handleAvatarUpload = async (event: { files: File[] }) => {
    const file = event.files[0];
    await updateAvatar(file);
    fileUploadRef.current?.clear();
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <i className="pi pi-spin pi-spinner text-4xl text-blue-500"></i>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-6">
      <Toast ref={toast} />

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Hồ sơ cá nhân</h1>
        <p className="text-gray-600">
          Quản lý thông tin tài khoản và bảo mật của bạn
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Sidebar - Avatar & Info */}
        <div className="lg:col-span-1">
          <Card className="bg-white shadow-lg border-0">
            <div className="flex flex-col items-center text-center">
              {/* Avatar */}
              <div className="relative mb-4">
                <Avatar
                  image={avatarPreview || undefined}
                  icon={!avatarPreview ? "pi pi-user" : undefined}
                  size="xlarge"
                  shape="circle"
                  className="w-32 h-32 text-4xl border-4 border-blue-100"
                  style={{
                    backgroundColor: !avatarPreview ? "#3B82F6" : undefined,
                    color: !avatarPreview ? "white" : undefined,
                  }}
                />
                <div className="absolute bottom-0 right-0">
                  <FileUpload
                    ref={fileUploadRef}
                    mode="basic"
                    name="avatar"
                    accept="image/*"
                    maxFileSize={5000000}
                    customUpload
                    uploadHandler={handleAvatarUpload}
                    auto
                    chooseOptions={{
                      icon: "pi pi-camera",
                      className:
                        "p-button-rounded p-button-sm bg-blue-500 border-none w-10 h-10",
                      label: "",
                    }}
                  />
                </div>
              </div>

              {/* User Info */}
              <h2 className="text-2xl font-bold text-gray-800 mb-1">
                {user.name}
              </h2>
              <p className="text-gray-500 mb-3">{user.email}</p>

              <Tag
                value={user.role === "Admin" ? "Quản trị viên" : user.role}
                severity={user.role === "Admin" ? "danger" : "info"}
                className="mb-4"
              />

              <Divider />

              {/* Stats */}
              <div className="w-full space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <i className="pi pi-phone text-blue-500"></i>
                    <span className="text-sm text-gray-600">Điện thoại</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">
                    {user.phone || "Chưa cập nhật"}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <i className="pi pi-map-marker text-red-500"></i>
                    <span className="text-sm text-gray-600">Quốc gia</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">
                    {user.country || "Chưa cập nhật"}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <i className="pi pi-check-circle text-green-500"></i>
                    <span className="text-sm text-gray-600">Trạng thái</span>
                  </div>
                  <Tag
                    value={user.status === "Active" ? "Hoạt động" : "Khóa"}
                    severity={user.status === "Active" ? "success" : "danger"}
                    className="text-xs"
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Content - Tabs */}
        <div className="lg:col-span-2">
          <Card className="bg-white shadow-lg border-0">
            <TabView>
              {/* Profile Tab */}
              <TabPanel header="Thông tin cá nhân" leftIcon="pi pi-user mr-2">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="field">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Họ và tên <span className="text-red-500">*</span>
                      </label>
                      <InputText
                        value={profileData.name}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            name: e.target.value,
                          })
                        }
                        className="w-full rounded-lg"
                        placeholder="Nhập họ và tên"
                      />
                    </div>

                    <div className="field">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <InputText
                        value={profileData.email}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            email: e.target.value,
                          })
                        }
                        className="w-full rounded-lg"
                        placeholder="Nhập email"
                        type="email"
                      />
                    </div>

                    <div className="field">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Số điện thoại
                      </label>
                      <InputText
                        value={profileData.phone}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            phone: e.target.value,
                          })
                        }
                        className="w-full rounded-lg"
                        placeholder="Nhập số điện thoại"
                      />
                    </div>

                    <div className="field">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Giới tính
                      </label>
                      <Dropdown
                        value={profileData.sex}
                        options={sexOptions}
                        onChange={(e) =>
                          setProfileData({ ...profileData, sex: e.value })
                        }
                        placeholder="Chọn giới tính"
                        className="w-full rounded-lg"
                      />
                    </div>

                    <div className="field md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Địa chỉ
                      </label>
                      <InputText
                        value={profileData.address}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            address: e.target.value,
                          })
                        }
                        className="w-full rounded-lg"
                        placeholder="Nhập địa chỉ"
                      />
                    </div>

                    <div className="field">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Quốc gia
                      </label>
                      <InputText
                        value={profileData.country}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            country: e.target.value,
                          })
                        }
                        className="w-full rounded-lg"
                        placeholder="Nhập quốc gia"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t">
                    <Button
                      label="Hủy"
                      icon="pi pi-times"
                      outlined
                      className="rounded-lg"
                      onClick={resetProfileForm}
                    />
                    <Button
                      label="Lưu thay đổi"
                      icon="pi pi-check"
                      className="bg-blue-600 border-none rounded-lg"
                      onClick={updateProfile}
                      loading={loading}
                    />
                  </div>
                </div>
              </TabPanel>

              {/* Security Tab */}
              <TabPanel header="Bảo mật" leftIcon="pi pi-lock mr-2">
                <div className="space-y-4">
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded">
                    <div className="flex items-start">
                      <i className="pi pi-info-circle text-blue-500 mt-1 mr-3"></i>
                      <div>
                        <p className="font-semibold text-blue-800 mb-1">
                          Bảo mật tài khoản
                        </p>
                        <p className="text-sm text-blue-700">
                          Mật khẩu mới phải có ít nhất 6 ký tự và khác với mật
                          khẩu cũ
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="field">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Mật khẩu hiện tại <span className="text-red-500">*</span>
                    </label>
                    <Password
                      value={passwordData.currentPassword}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          currentPassword: e.target.value,
                        })
                      }
                      toggleMask
                      feedback={false}
                      className="w-full"
                      inputClassName="w-full rounded-lg"
                      placeholder="Nhập mật khẩu hiện tại"
                    />
                  </div>

                  <div className="field">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Mật khẩu mới <span className="text-red-500">*</span>
                    </label>
                    <Password
                      value={passwordData.newPassword}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          newPassword: e.target.value,
                        })
                      }
                      toggleMask
                      className="w-full"
                      inputClassName="w-full rounded-lg"
                      placeholder="Nhập mật khẩu mới"
                    />
                  </div>

                  <div className="field">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Xác nhận mật khẩu mới{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <Password
                      value={passwordData.confirmPassword}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          confirmPassword: e.target.value,
                        })
                      }
                      toggleMask
                      feedback={false}
                      className="w-full"
                      inputClassName="w-full rounded-lg"
                      placeholder="Nhập lại mật khẩu mới"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t">
                    <Button
                      label="Hủy"
                      icon="pi pi-times"
                      outlined
                      className="rounded-lg"
                      onClick={resetPasswordForm}
                    />
                    <Button
                      label="Đổi mật khẩu"
                      icon="pi pi-key"
                      className="bg-blue-600 border-none rounded-lg"
                      onClick={changePassword}
                      loading={loading}
                    />
                  </div>
                </div>
              </TabPanel>

              {/* Activity Tab */}
              <TabPanel header="Hoạt động" leftIcon="pi pi-history mr-2">
                <div className="space-y-4">
                  <div className="text-center py-12">
                    <i className="pi pi-clock text-6xl text-gray-300 mb-4"></i>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">
                      Lịch sử hoạt động
                    </h3>
                    <p className="text-gray-500">
                      Tính năng đang được phát triển
                    </p>
                  </div>
                </div>
              </TabPanel>
            </TabView>
          </Card>
        </div>
      </div>
    </div>
  );
}
