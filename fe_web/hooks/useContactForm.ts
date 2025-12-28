import { useState, useRef } from "react";
import { Toast } from "primereact/toast";
import { contactService } from "@/services/contactService";

export const useContactForm = () => {
  const toast = useRef<Toast>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.current?.show({
        severity: "warn",
        summary: "Cảnh báo",
        detail: "Vui lòng điền đầy đủ thông tin bắt buộc.",
      });
      return;
    }

    setLoading(true);
    try {
      await contactService.createContact(formData);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Gửi liên hệ thành công! Chúng tôi sẽ phản hồi sớm nhất.",
      });
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Có lỗi xảy ra khi gửi liên hệ. Vui lòng thử lại.",
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    toast,
    loading,
    formData,
    handleChange,
    handleSubmit,
  };
};
