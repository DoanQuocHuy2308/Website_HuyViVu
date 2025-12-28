import { useState, useCallback } from "react";
import { Banners } from "../models/Banners";
import { bannerService } from "../service/bannerService";

interface UseBannersResult {
  banners: Banners[];
  loading: boolean;
  error: string | null;
  loadBanners: () => Promise<void>;
  addBanner: (data: FormData) => Promise<boolean>;
  editBanner: (id: string, data: FormData) => Promise<boolean>;
  removeBanner: (id: string) => Promise<boolean>;
}

export const useBanners = (): UseBannersResult => {
  const [banners, setBanners] = useState<Banners[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadBanners = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await bannerService.getAllBanners();
      setBanners(data);
    } catch (err: any) {
      setError(
        err.response?.data?.message || err.message || "Failed to load banners"
      );
      setBanners([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const addBanner = useCallback(
    async (data: FormData) => {
      setLoading(true);
      setError(null);
      try {
        await bannerService.createBanner(data);
        await loadBanners();
        return true;
      } catch (err: any) {
        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to create banner"
        );
        return false;
      } finally {
        setLoading(false);
      }
    },
    [loadBanners]
  );

  const editBanner = useCallback(
    async (id: string, data: FormData) => {
      setLoading(true);
      setError(null);
      try {
        await bannerService.updateBanner(id, data);
        await loadBanners();
        return true;
      } catch (err: any) {
        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to update banner"
        );
        return false;
      } finally {
        setLoading(false);
      }
    },
    [loadBanners]
  );

  const removeBanner = useCallback(
    async (id: string) => {
      setLoading(true);
      setError(null);
      try {
        await bannerService.deleteBanner(id);
        await loadBanners();
        return true;
      } catch (err: any) {
        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to delete banner"
        );
        return false;
      } finally {
        setLoading(false);
      }
    },
    [loadBanners]
  );

  return {
    banners,
    loading,
    error,
    loadBanners,
    addBanner,
    editBanner,
    removeBanner,
  };
};
