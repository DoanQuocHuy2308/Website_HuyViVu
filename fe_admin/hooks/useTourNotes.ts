import { useState, useRef, useCallback } from "react";
import TourNoteService from "../service/tourNoteService";
import { TourNotes } from "../models/TourNotes";
import { Toast } from "primereact/toast";

export const useTourNotes = () => {
  const [notes, setNotes] = useState<TourNotes[]>([]);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadNotes = useCallback(async (tourId: string) => {
    try {
      setLoading(true);
      const data = await TourNoteService.getNotesByTourId(tourId);
      if (data) {
        setNotes(data);
      } else {
        setNotes([]);
      }
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải danh sách ghi chú",
      });
      setNotes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const createNote = async (tourId: string, data: Partial<TourNotes>) => {
    try {
      await TourNoteService.createNote(tourId, data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã thêm ghi chú mới",
      });
      await loadNotes(tourId);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Thêm ghi chú thất bại",
      });
      return false;
    }
  };

  const updateNote = async (
    id: string,
    tourId: string,
    data: Partial<TourNotes>
  ) => {
    try {
      await TourNoteService.updateNote(id, data);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Cập nhật ghi chú thành công",
      });
      await loadNotes(tourId);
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

  const deleteNote = async (id: string, tourId: string) => {
    try {
      await TourNoteService.deleteNote(id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa ghi chú",
      });
      await loadNotes(tourId);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa ghi chú thất bại",
      });
      return false;
    }
  };

  const deleteAllNotes = async (tourId: string) => {
    try {
      await TourNoteService.deleteAllNotes(tourId);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa tất cả ghi chú",
      });
      setNotes([]);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa tất cả thất bại",
      });
      return false;
    }
  };

  return {
    notes,
    loading,
    toast,
    loadNotes,
    createNote,
    updateNote,
    deleteNote,
    deleteAllNotes,
  };
};
