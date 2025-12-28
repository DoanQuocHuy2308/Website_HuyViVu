import { useState, useCallback } from "react";
import { serviceImagesService } from "../service/serviceImagesService";
import { ServiceImages } from "../models/ServiceImages";

export const useServiceImages = () => {
  const [images, setImages] = useState<ServiceImages[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadImagesByServiceId = useCallback(async (serviceId: string) => {
    setLoading(true);
    try {
      const data = await serviceImagesService.getImagesByServiceId(serviceId);
      if (data.success) {
        setImages(data.data);
      }
    } catch (err: any) {
      setError(err.message || "Lỗi khi tải hình ảnh");
    } finally {
      setLoading(false);
    }
  }, []);

  const addImages = async (formData: FormData) => {
    setLoading(true);
    try {
      const response = await serviceImagesService.addServiceImages(formData);
      return response;
    } catch (err: any) {
      setError(err.message || "Lỗi khi thêm hình ảnh");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateImage = async (id: string, formData: FormData) => {
    setLoading(true);
    try {
      const response = await serviceImagesService.updateServiceImage(
        id,
        formData
      );
      return response;
    } catch (err: any) {
      setError(err.message || "Lỗi khi cập nhật hình ảnh");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeImage = async (id: string) => {
    setLoading(true);
    try {
      await serviceImagesService.deleteServiceImage(id);
      setImages((prev) => prev.filter((item) => item.id !== id));
    } catch (err: any) {
      setError(err.message || "Lỗi khi xóa hình ảnh");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeImagesByServiceId = async (serviceId: string) => {
    setLoading(true);
    try {
      await serviceImagesService.deleteImagesByServiceId(serviceId);
      setImages([]);
    } catch (err: any) {
      setError(err.message || "Lỗi khi xóa tất cả hình ảnh");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    images,
    loading,
    error,
    loadImagesByServiceId,
    addImages,
    updateImage,
    removeImage,
    removeImagesByServiceId,
  };
};
