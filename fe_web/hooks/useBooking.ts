import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { tourService } from "@/services/tourService";
import {
  bookingService,
  BookingCustomer,
  CreateBookingData,
} from "@/services/bookingService";
import { userVoucherService } from "@/services/userVoucherService";
import { Tour, TourDeparture } from "@/models/Tour";
import { TourPrices } from "@/models/TourPrices";
import { UserVouchers } from "@/models/UserVouchers";

interface DepartureWithPrices extends TourDeparture {
  tour_prices?: TourPrices[];
}

interface BookingQuantities {
  adult: number;
  child: number;
  toddler: number;
  infant: number;
}

export const useBooking = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [loading, setLoading] = useState(false);
  const [tour, setTour] = useState<Tour | null>(null);
  const [departure, setDeparture] = useState<DepartureWithPrices | null>(null);
  const [createdBookingId, setCreatedBookingId] = useState<string | null>(null);

  const [quantities, setQuantities] = useState<BookingQuantities>({
    adult: 1,
    child: 0,
    toddler: 0,
    infant: 0,
  });

  const [customers, setCustomers] = useState<BookingCustomer[]>([]);
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactAddress, setContactAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("QR Code");
  const [transactionCode, setTransactionCode] = useState("");
  const [note, setNote] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const [availableVouchers, setAvailableVouchers] = useState<UserVouchers[]>(
    []
  );
  const [selectedVoucher, setSelectedVoucher] = useState<UserVouchers | null>(
    null
  );
  const [loadingVouchers, setLoadingVouchers] = useState(false);

  const [qrDialogVisible, setQrDialogVisible] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);

  // Load tour data
  const loadTourData = async (tourId: string, departureId: string) => {
    try {
      setLoading(true);
      const response = await tourService.getTourById(tourId);
      if (response) {
        setTour(response);
        const selectedDeparture = response.tour_departures?.find(
          (d) => d.id === departureId
        );
        if (selectedDeparture) {
          setDeparture(selectedDeparture);
        }
      }
    } catch (error) {
      console.error("Error loading tour:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Load user vouchers
  const loadUserVouchers = async () => {
    try {
      setLoadingVouchers(true);
      const vouchers = await userVoucherService.getMyVouchers();
      const validVouchers = vouchers.filter(
        (v) =>
          v.status === "Active" &&
          v.voucher?.status === "Active" &&
          !v.used_at &&
          v.voucher &&
          v.voucher.used_count < v.voucher.total_count
      );
      setAvailableVouchers(validVouchers);
    } catch (error) {
      console.error("Error loading vouchers:", error);
    } finally {
      setLoadingVouchers(false);
    }
  };

  // Calculate price for customer type
  const calculatePrice = (customerType: string, basePrice: number): number => {
    if (!departure) return 0;

    const priceConfig = departure.tour_prices?.find(
      (p: TourPrices) =>
        p.customer_type.toLowerCase() === customerType.toLowerCase()
    );

    if (!priceConfig) return basePrice;

    const value = Number(priceConfig.value);

    if (priceConfig.price_type === "Percent") {
      return (basePrice * value) / 100;
    } else {
      return value;
    }
  };

  // Get subtotal
  const getSubtotal = (): number => {
    if (!departure) return 0;

    const basePrice = departure.adult_price;
    const adultPrice = calculatePrice("Người lớn", basePrice);
    const childPrice = calculatePrice("Thiếu nhi", basePrice);
    const toddlerPrice = calculatePrice("Trẻ nhỏ", basePrice);
    const infantPrice = calculatePrice("Em bé", basePrice);

    return (
      adultPrice * quantities.adult +
      childPrice * quantities.child +
      toddlerPrice * quantities.toddler +
      infantPrice * quantities.infant
    );
  };

  // Get discount amount
  const getDiscountAmount = (): number => {
    if (!selectedVoucher?.voucher) return 0;

    const subtotal = getSubtotal();
    const voucher = selectedVoucher.voucher;

    if (voucher.discount_type === "Percentage") {
      return (subtotal * Number(voucher.discount_value)) / 100;
    } else {
      return Number(voucher.discount_value);
    }
  };

  // Get total price
  const getTotalPrice = (): number => {
    const subtotal = getSubtotal();
    const discount = getDiscountAmount();
    return Math.max(0, subtotal - discount);
  };

  // Calculate age from birthday
  const calculateAge = (birthday: string): number => {
    if (!birthday) return 0;
    const today = new Date();
    const birthDate = new Date(birthday);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  };

  // Create booking
  const createBooking = async (): Promise<any> => {
    if (!tour || !departure) throw new Error("Missing tour or departure data");

    setLoading(true);
    try {
      const bookingData: CreateBookingData = {
        tour_id: tour.id,
        departure_id: departure.id,
        payment_method: paymentMethod,
        voucher_code: selectedVoucher?.voucher?.code || undefined,
        transaction_code: transactionCode || undefined,
        note: note || undefined,
        adult_quantity: quantities.adult,
        child_quantity: quantities.child,
        toddler_quantity: quantities.toddler,
        infant_quantity: quantities.infant,
        customers: customers,
      };

      const response = await bookingService.createBooking(bookingData);
      const bookingId = response.data?.booking?.id;
      setCreatedBookingId(bookingId);

      return response;
    } finally {
      setLoading(false);
    }
  };

  // Auto-generate transaction code when payment method changes
  useEffect(() => {
    if (
      paymentMethod === "Bank Transfer" ||
      paymentMethod === "QR Code" ||
      paymentMethod === "ZaloPay"
    ) {
      const randomCode = "HVV" + Math.floor(100000 + Math.random() * 900000);
      setTransactionCode(randomCode);
    } else {
      setTransactionCode("");
    }
  }, [paymentMethod]);

  // Update customers array when quantities change
  useEffect(() => {
    const totalCustomers =
      quantities.adult +
      quantities.child +
      quantities.toddler +
      quantities.infant;
    const newCustomers: BookingCustomer[] = [];

    for (let i = 0; i < totalCustomers; i++) {
      newCustomers.push(
        customers[i] || {
          full_name: "",
          birthday: "",
          age: 0,
          gender: "Nam",
        }
      );
    }

    setCustomers(newCustomers);
  }, [quantities]);

  return {
    // State
    loading,
    tour,
    departure,
    createdBookingId,
    quantities,
    customers,
    contactEmail,
    contactPhone,
    contactAddress,
    paymentMethod,
    transactionCode,
    note,
    agreedToTerms,
    availableVouchers,
    selectedVoucher,
    loadingVouchers,
    qrDialogVisible,
    qrCodeUrl,

    // Setters
    setQuantities,
    setCustomers,
    setContactEmail,
    setContactPhone,
    setContactAddress,
    setPaymentMethod,
    setTransactionCode,
    setNote,
    setAgreedToTerms,
    setSelectedVoucher,
    setQrDialogVisible,
    setQrCodeUrl,

    // Methods
    loadTourData,
    loadUserVouchers,
    calculatePrice,
    getSubtotal,
    getDiscountAmount,
    getTotalPrice,
    calculateAge,
    createBooking,
  };
};
