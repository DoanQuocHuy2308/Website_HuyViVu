import { useState, useRef, useCallback } from "react";
import TourImageService from "../service/tourImageService";
import { TourImages } from "../models/TourImages";
import { Toast } from "primereact/toast";

export const useTourImages = () => {
  const [images, setImages] = useState<TourImages[]>([]);
  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);

  const loadImages = useCallback(async (tourId: string) => {
    try {
      setLoading(true);
      const data = await TourImageService.getImagesByTourId(tourId);
      if (data) {
        setImages(data);
      } else {
        setImages([]);
      }
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải danh sách ảnh",
      });
      setImages([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const addImages = async (tourId: string, formData: FormData) => {
    try {
      setLoading(true);
      await TourImageService.addImages(tourId, formData);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã tải ảnh lên thành công",
      });
      await loadImages(tourId);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Tải ảnh thất bại",
      });
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteImage = async (id: string, tourId: string) => {
    try {
      await TourImageService.deleteImage(id);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa ảnh",
      });
      await loadImages(tourId);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa ảnh thất bại",
      });
      return false;
    }
  };

  const updateImage = async (
    id: string,
    tourId: string,
    formData: FormData
  ) => {
    try {
      setLoading(true);
      await TourImageService.updateImage(id, formData);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Cập nhật ảnh thành công",
      });
      await loadImages(tourId);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Cập nhật ảnh thất bại",
      });
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteAllImages = async (tourId: string) => {
    try {
      await TourImageService.deleteAllImages(tourId);
      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đã xóa tất cả ảnh",
      });
      setImages([]);
      return true;
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Xóa tất cả ảnh thất bại",
      });
      return false;
    }
  };

  return {
    images,
    loading,
    toast,
    loadImages,
    addImages,
    updateImage,
    deleteImage,
    deleteAllImages,
  };
};
