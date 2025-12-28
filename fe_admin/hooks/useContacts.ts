import { useState, useEffect, useRef } from "react";
import ContactService, { Contact } from "../service/contactService";
import { Toast } from "primereact/toast";

export const useContacts = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadContacts = async () => {
    try {
      setLoading(true);
      const data = await ContactService.getAllContacts();
      setContacts(data);
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải danh sách liên hệ",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    try {
      await ContactService.updateContactStatus(id, status);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Cập nhật trạng thái thành công",
      });
      await loadContacts();
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Cập nhật thất bại",
      });
      return false;
    }
  };

  const deleteContact = async (id: string) => {
    try {
      await ContactService.deleteContact(id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa liên hệ",
      });
      await loadContacts();
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa thất bại",
      });
      return false;
    }
  };

  return {
    contacts,
    loading,
    toast,
    loadContacts,
    updateStatus,
    deleteContact,
  };
};
