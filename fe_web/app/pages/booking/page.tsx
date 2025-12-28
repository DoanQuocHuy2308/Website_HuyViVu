"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Steps } from "primereact/steps";
import { Button } from "primereact/button";
import { InputNumber } from "primereact/inputnumber";
import { InputText } from "primereact/inputtext";
import { Calendar } from "primereact/calendar";
import { Dropdown } from "primereact/dropdown";
import { InputTextarea } from "primereact/inputtextarea";
import { RadioButton } from "primereact/radiobutton";
import { Checkbox } from "primereact/checkbox";
import { Toast } from "primereact/toast";
import { Divider } from "primereact/divider";
import { Tag } from "primereact/tag";
import { Dialog } from "primereact/dialog";
import { Image } from "primereact/image";
import { tourService } from "@/services/tourService";
import { bookingService, BookingCustomer } from "@/services/bookingService";
import { userVoucherService } from "@/services/userVoucherService";
import { Tour, TourDeparture } from "@/models/Tour";
import { TourPrices } from "@/models/TourPrices";
import { UserVouchers } from "@/models/UserVouchers";
import { useAuth } from "@/hooks/auth";

interface DepartureWithPrices extends TourDeparture {
  tour_prices?: TourPrices[];
}

export default function BookingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = useRef<Toast>(null);
  const { user } = useAuth();

  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [tour, setTour] = useState<Tour | null>(null);
  const [departure, setDeparture] = useState<DepartureWithPrices | null>(null);
  const [createdBookingId, setCreatedBookingId] = useState<string | null>(null);

  const [quantities, setQuantities] = useState({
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

  const steps = [
    { label: "Chọn số lượng", icon: "pi pi-users" },
    { label: "Thông tin khách hàng", icon: "pi pi-id-card" },
    { label: "Thanh toán", icon: "pi pi-wallet" },
  ];

  const paymentMethods = [
    {
      label: "ZaloPay",
      value: "ZaloPay",
      icon: "pi pi-wallet",
      desc: "Thanh toán qua ví ZaloPay",
    },
    {
      label: "QR Code ",
      value: "QR Code",
      icon: "pi pi-qrcode",
      desc: "Quét mã thanh toán nhanh chóng",
    },
    {
      label: "Chuyển khoản Ngân hàng",
      value: "Bank Transfer",
      icon: "pi pi-building",
      desc: "Chuyển khoản thủ công",
    },
    {
      label: "Tiền mặt",
      value: "Cash",
      icon: "pi pi-money-bill",
      desc: "Thanh toán tại văn phòng",
    },
  ];

  const genderOptions = [
    { label: "Nam", value: "Nam" },
    { label: "Nữ", value: "Nữ" },
    { label: "Khác", value: "Khác" },
  ];

  useEffect(() => {
    const tourId = searchParams.get("tour");
    const departureId = searchParams.get("departure");

    if (!tourId || !departureId) {
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Thiếu thông tin tour",
      });
      router.push("/");
      return;
    }

    loadTourData(tourId, departureId);
    loadUserVouchers();
  }, [searchParams]);

  useEffect(() => {
    if (user) {
      setContactEmail(user.email || "");
      setContactPhone(user.phone || "");
      setContactAddress(user.address || "");
    }
  }, [user]);

  useEffect(() => {
    const totalCustomers =
      quantities.adult +
      quantities.child +
      quantities.toddler +
      quantities.infant;
    const newCustomers: BookingCustomer[] = [];

    for (let i = 0; i < totalCustomers; i++) {
      // Try to preserve existing data if resizing up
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
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: "Không thể tải thông tin tour",
      });
    } finally {
      setLoading(false);
    }
  };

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

  // Auto-generate transaction code when payment method changes
  useEffect(() => {
    if (paymentMethod === "Bank Transfer" || paymentMethod === "QR Code" || paymentMethod === "ZaloPay") {
      const randomCode = "HVV" + Math.floor(100000 + Math.random() * 900000);
      setTransactionCode(randomCode);
    } else {
      setTransactionCode("");
    }
  }, [paymentMethod]);

  const calculatePrice = (customerType: string, basePrice: number) => {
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

  const getSubtotal = () => {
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

  const getDiscountAmount = () => {
    if (!selectedVoucher?.voucher) return 0;

    const subtotal = getSubtotal();
    const voucher = selectedVoucher.voucher;

    if (voucher.discount_type === "Percentage") {
      return (subtotal * voucher.discount_value) / 100;
    } else {
      return voucher.discount_value;
    }
  };

  const getTotalPrice = () => {
    const subtotal = getSubtotal();
    const discount = getDiscountAmount();
    return Math.max(0, subtotal - discount);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  const calculateAge = (birthday: string) => {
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

  const handleNext = () => {
    if (activeStep === 0) {
      const total =
        quantities.adult +
        quantities.child +
        quantities.toddler +
        quantities.infant;

      const totalSeats =
        quantities.adult + quantities.child + quantities.toddler;

      if (total === 0) {
        toast.current?.show({
          severity: "warn",
          summary: "Cảnh báo",
          detail: "Vui lòng chọn ít nhất 1 khách hàng",
        });
        return;
      }
      if (departure && totalSeats > departure.available_seats) {
        toast.current?.show({
          severity: "warn",
          summary: "Cảnh báo",
          detail: `Chỉ còn ${departure.available_seats} chỗ trống (không tính em bé)`,
        });
        return;
      }
    }

    if (activeStep === 1) {
      for (let i = 0; i < customers.length; i++) {
        const customer = customers[i];
        if (!customer.full_name || !customer.birthday || !customer.gender) {
          toast.current?.show({
            severity: "warn",
            summary: "Cảnh báo",
            detail: `Vui lòng điền đầy đủ thông tin khách hàng ${i + 1}`,
          });
          return;
        }
      }

      if (!contactEmail || !contactPhone) {
        toast.current?.show({
          severity: "warn",
          summary: "Cảnh báo",
          detail: "Vui lòng điền email và số điện thoại liên hệ",
        });
        return;
      }
    }

    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = async () => {
    if (!agreedToTerms) {
      toast.current?.show({
        severity: "warn",
        summary: "Cảnh báo",
        detail: "Vui lòng đồng ý với điều khoản",
      });
      return;
    }

    if (!tour || !departure) return;

    try {
      setLoading(true);

      const bookingData = {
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

      toast.current?.show({
        severity: "success",
        summary: "Thành công",
        detail: "Đặt tour thành công!",
      });

      // Handle ZaloPay payment
      if (paymentMethod === "ZaloPay" && bookingId) {
        try {
          const totalPrice = getTotalPrice();
          const zalopayResponse = await bookingService.createZaloPayPayment(
            bookingId,
            totalPrice,
            `Thanh toán tour ${tour.name}`
          );

          if (zalopayResponse.success && zalopayResponse.data.orderUrl) {
            // Redirect to ZaloPay payment page
            window.location.href = zalopayResponse.data.orderUrl;
            return;
          } else {
            toast.current?.show({
              severity: "error",
              summary: "Lỗi",
              detail: "Không thể tạo thanh toán ZaloPay",
            });
          }
        } catch (zalopayError: any) {
          console.error("ZaloPay payment error:", zalopayError);
          toast.current?.show({
            severity: "error",
            summary: "Lỗi",
            detail: zalopayError.message || "Lỗi khi tạo thanh toán ZaloPay",
          });
        }
      }

      if (paymentMethod === "QR Code" && response.data?.qrCodeUrl) {
        setQrCodeUrl(response.data.qrCodeUrl);
        setQrDialogVisible(true);
      } else if (paymentMethod !== "ZaloPay") {
        setTimeout(() => {
          if (bookingId) {
            router.push(`/pages/booking/success?id=${bookingId}`);
          } else {
            router.push("/pages/home");
          }
        }, 2000);
      }
    } catch (error: any) {
      console.error("Booking error:", error);
      toast.current?.show({
        severity: "error",
        summary: "Lỗi",
        detail: error.message || "Đặt tour thất bại",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!tour || !departure) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-900/5 z-0"></div>
        <div className="text-center z-10 relative">
          <div className="w-24 h-24 mx-auto mb-6 relative">
            <div className="absolute inset-0 bg-teal-500 rounded-full animate-ping opacity-20"></div>
            <div className="absolute inset-0 bg-linear-to-tr from-teal-500 to-cyan-500 rounded-full flex items-center justify-center shadow-xl">
              <i className="pi pi-compass text-4xl text-white animate-spin"></i>
            </div>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">
            Đang chuẩn bị chuyến đi...
          </h3>
          <p className="text-slate-500">Vui lòng đợi trong giây lát</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      <Toast ref={toast} />

      {/* Hero Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Button
                icon="pi pi-arrow-left"
                text
                rounded
                onClick={() => router.back()}
                className="text-slate-500 hover:text-slate-800 hover:bg-slate-100"
              />
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-slate-800 line-clamp-1">
                  {tour.name}
                </h1>
                <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                  <span className="flex items-center gap-1">
                    <i className="pi pi-calendar text-teal-600"></i>{" "}
                    {new Date(departure.departure_date).toLocaleDateString(
                      "vi-VN"
                    )}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                  <span className="flex items-center gap-1">
                    <i className="pi pi-clock text-teal-600"></i>{" "}
                    {tour.duration_days}N{tour.duration_nights}Đ
                  </span>
                </div>
              </div>
            </div>

            <div className="hidden md:block w-96">
              <Steps
                model={steps}
                activeIndex={activeStep}
                className="custom-steps"
                readOnly={false}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Bar Mobile */}
            <div className="md:hidden mb-6 block">
              <Steps
                model={steps}
                activeIndex={activeStep}
                className="custom-steps-mobile"
                readOnly={false}
              />
            </div>

            {/* Step 1: Quantity Selection */}
            {activeStep === 0 && (
              <div className="animate-fade-in space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <i className="pi pi-users text-teal-600"></i> Chọn số lượng
                    hành khách
                  </h2>

                  <div className="space-y-4">
                    {[
                      {
                        type: "adult",
                        label: "Người lớn",
                        desc: "Từ 12 tuổi trở lên",
                        price: calculatePrice(
                          "Người lớn",
                          departure.adult_price
                        ),
                      },
                      {
                        type: "child",
                        label: "Thiếu nhi",
                        desc: "Từ 5 - 11 tuổi",
                        price: calculatePrice(
                          "Thiếu nhi",
                          departure.adult_price
                        ),
                      },
                      {
                        type: "toddler",
                        label: "Trẻ nhỏ",
                        desc: "Từ 2 - 5 tuổi",
                        price: calculatePrice("Trẻ nhỏ", departure.adult_price),
                      },
                      {
                        type: "infant",
                        label: "Em bé",
                        desc: "Dưới 2 tuổi",
                        price: calculatePrice("Em bé", departure.adult_price),
                      },
                    ].map((item) => (
                      <div
                        key={item.type}
                        className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-teal-200 hover:bg-teal-50/30 transition-all"
                      >
                        <div>
                          <p className="font-bold text-slate-800 text-lg">
                            {item.label}
                          </p>
                          <p className="text-sm text-slate-500">{item.desc}</p>
                          <p className="font-bold text-teal-600 mt-1">
                            {formatCurrency(item.price)}
                          </p>
                        </div>
                        <InputNumber
                          value={
                            quantities[item.type as keyof typeof quantities]
                          }
                          onValueChange={(e) =>
                            setQuantities({
                              ...quantities,
                              [item.type]: e.value || 0,
                            })
                          }
                          showButtons
                          buttonLayout="horizontal"
                          min={0}
                          max={
                            item.type === "adult"
                              ? departure.available_seats
                              : 10
                          }
                          inputClassName="w-16 text-center font-bold text-slate-700 bg-white border-y border-slate-200"
                          decrementButtonClassName="bg-slate-100 text-slate-600 border border-slate-200 rounded-l-lg hover:bg-teal-100 hover:text-teal-700"
                          incrementButtonClassName="bg-slate-100 text-slate-600 border border-slate-200 rounded-r-lg hover:bg-teal-100 hover:text-teal-700"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-4 bg-orange-50 text-orange-700 rounded-xl text-sm flex items-start gap-2">
                    <i className="pi pi-exclamation-circle mt-0.5"></i>
                    <span>
                      Lưu ý: Số lượng chỗ còn nhận:{" "}
                      <strong>{departure.available_seats}</strong> khách. Vui
                      lòng chọn đúng số lượng để đảm bảo giữ chỗ thành công.
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Customer Info */}
            {activeStep === 1 && (
              <div className="animate-fade-in space-y-6">
                {/* Contact Info Card */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <i className="pi pi-id-card text-teal-600"></i> Thông tin
                    liên hệ
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="field">
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Họ tên người đặt
                      </label>
                      <InputText
                        value={user?.name}
                        disabled
                        className="w-full bg-slate-50"
                      />
                    </div>
                    <div className="field">
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <InputText
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="example@mail.com"
                        className="w-full focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                    <div className="field">
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Số điện thoại <span className="text-red-500">*</span>
                      </label>
                      <InputText
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="0912..."
                        keyfilter="int"
                        className="w-full focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                    <div className="field">
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Địa chỉ
                      </label>
                      <InputText
                        value={contactAddress}
                        onChange={(e) => setContactAddress(e.target.value)}
                        placeholder="Nhập địa chỉ liên hệ"
                        className="w-full focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Passenger List */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-800 ml-1">
                    Danh sách hành khách
                  </h3>
                  {customers.map((customer, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-2">
                        <span className="font-bold text-slate-700 flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xs">
                            {index + 1}
                          </span>
                          Hành khách {index + 1}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="md:col-span-1">
                          <label className="block text-xs font-semibold text-slate-500 mb-1">
                            Họ và tên <span className="text-red-500">*</span>
                          </label>
                          <InputText
                            value={customer.full_name}
                            onChange={(e) => {
                              const newCustomers = [...customers];
                              newCustomers[index].full_name = e.target.value;
                              setCustomers(newCustomers);
                            }}
                            placeholder="Nhập họ tên"
                            className="w-full p-inputtext-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-500 mb-1">
                            Ngày sinh <span className="text-red-500">*</span>
                          </label>
                          <Calendar
                            value={
                              customer.birthday
                                ? new Date(customer.birthday)
                                : null
                            }
                            onChange={(e) => {
                              const newCustomers = [...customers];
                              if (e.value) {
                                const date = e.value as Date;
                                // Add timezone offset to fix date shift
                                const offset = date.getTimezoneOffset();
                                const localDate = new Date(
                                  date.getTime() - offset * 60 * 1000
                                );
                                newCustomers[index].birthday = localDate
                                  .toISOString()
                                  .split("T")[0];
                                newCustomers[index].age = calculateAge(
                                  newCustomers[index].birthday
                                );
                                setCustomers(newCustomers);
                              }
                            }}
                            dateFormat="dd/mm/yy"
                            showIcon
                            placeholder="dd/mm/yyyy"
                            className="w-full p-inputtext-sm"
                            maxDate={new Date()}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-500 mb-1">
                            Tuổi
                          </label>
                          <InputText
                            value={customer.age?.toString() || "0"}
                            readOnly
                            className="w-full p-inputtext-sm bg-slate-100 text-slate-600 font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-500 mb-1">
                            Giới tính <span className="text-red-500">*</span>
                          </label>
                          <Dropdown
                            value={customer.gender}
                            options={genderOptions}
                            onChange={(e) => {
                              const newCustomers = [...customers];
                              newCustomers[index].gender = e.value;
                              setCustomers(newCustomers);
                            }}
                            className="w-full p-inputtext-sm"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {activeStep === 2 && (
              <div className="animate-fade-in space-y-6">
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <i className="pi pi-wallet text-teal-600"></i> Phương thức
                    thanh toán
                  </h2>

                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <div
                        key={method.value}
                        onClick={() => setPaymentMethod(method.value)}
                        className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-4 ${
                          paymentMethod === method.value
                            ? "border-teal-500 bg-teal-50/20"
                            : "border-slate-100 hover:border-slate-300"
                        }`}
                      >
                        <RadioButton
                          inputId={method.value}
                          name="payment"
                          value={method.value}
                          onChange={(e) => setPaymentMethod(e.value)}
                          checked={paymentMethod === method.value}
                        />
                        <div className="flex-1">
                          <label
                            htmlFor={method.value}
                            className="font-bold text-slate-800 block cursor-pointer"
                          >
                            {method.label}
                          </label>
                          <p className="text-sm text-slate-500 mt-1">
                            {method.desc}
                          </p>
                        </div>
                        <i
                          className={`${method.icon} text-2xl text-slate-400`}
                        ></i>
                      </div>
                    ))}
                  </div>

                  {paymentMethod === "Bank Transfer" && (
                    <div className="mt-6 bg-linear-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6 animate-fade-in">
                      <h4 className="font-bold text-blue-900 mb-4 flex items-center gap-2 text-lg">
                        <i className="pi pi-building text-blue-600"></i>
                        Thông tin tài khoản ngân hàng
                      </h4>

                      {/* Bank Account Details */}
                      <div className="bg-white rounded-lg p-5 mb-4 border border-blue-100 shadow-sm">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                            <span className="text-sm text-gray-600 font-medium">
                              Chủ tài khoản:
                            </span>
                            <span className="font-bold text-gray-900">
                              DOAN QUOC HUY
                            </span>
                          </div>
                          <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                            <span className="text-sm text-gray-600 font-medium">
                              Ngân hàng:
                            </span>
                            <span className="font-bold text-gray-900">
                              Vietinbank - Ngân hàng TMCP Đầu tư và Phát triển
                              Việt Nam
                            </span>
                          </div>
                          <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                            <span className="text-sm text-gray-600 font-medium">
                              Số tài khoản:
                            </span>
                            <div className="flex items-center gap-2">
                              <code className="font-bold text-lg text-blue-700 bg-blue-50 px-3 py-1 rounded">
                                102873813822
                              </code>
                              <Button
                                icon="pi pi-copy"
                                className="p-button-rounded p-button-text p-button-sm text-blue-600"
                                onClick={() => {
                                  navigator.clipboard.writeText("102873813822");
                                  toast.current?.show({
                                    severity: "success",
                                    summary: "Đã sao chép",
                                    detail: "Số tài khoản đã được sao chép",
                                    life: 2000,
                                  });
                                }}
                              />
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600 font-medium">
                              Số tiền:
                            </span>
                            <span className="font-bold text-xl text-red-600">
                              {formatCurrency(getTotalPrice())}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Instructions */}
                      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                        <h5 className="font-bold text-amber-900 mb-2 flex items-center gap-2">
                          <i className="pi pi-info-circle"></i>
                          Nội dung chuyển khoản
                        </h5>
                        <div className="flex items-center gap-2">
                          <code className="flex-1 bg-white px-3 py-2 rounded border border-amber-200 font-semibold text-gray-800">
                            {transactionCode} {user?.name || ""}
                          </code>
                          <Button
                            icon="pi pi-copy"
                            className="p-button-rounded p-button-text p-button-sm text-amber-700"
                            onClick={() => {
                              navigator.clipboard.writeText(
                                `${transactionCode} ${user?.name || ""}`
                              );
                              toast.current?.show({
                                severity: "success",
                                summary: "Đã sao chép",
                                detail:
                                  "Nội dung chuyển khoản đã được sao chép",
                                life: 2000,
                              });
                            }}
                          />
                        </div>
                        <p className="text-xs text-amber-700 mt-2">
                          * Vui lòng ghi chính xác nội dung trên khi chuyển
                          khoản
                        </p>
                      </div>

                      {/* Transaction Code Input */}
                      <div className="field">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Mã giao dịch ngân hàng (sau khi chuyển khoản)
                        </label>
                        <InputText
                          value={transactionCode}
                          onChange={(e) => setTransactionCode(e.target.value)}
                          placeholder="VD: FT123456..."
                          className="w-full"
                        />
                        <small className="text-gray-500 mt-1 block">
                          Nhập mã giao dịch từ ngân hàng sau khi chuyển khoản
                          thành công
                        </small>
                      </div>
                    </div>
                  )}

                  {paymentMethod === "ZaloPay" && (
                    <div className="mt-6 bg-linear-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6 animate-fade-in">
                      <h4 className="font-bold text-blue-900 mb-4 flex items-center gap-2 text-lg">
                        <i className="pi pi-wallet text-blue-600"></i>
                        Thanh toán ZaloPay
                      </h4>

                      <div className="bg-white rounded-lg p-5 mb-4 border border-blue-100 shadow-sm">
                        <div className="space-y-3">
                          <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                            <span className="text-sm text-gray-600 font-medium">
                              Số tiền thanh toán:
                            </span>
                            <span className="font-bold text-xl text-red-600">
                              {formatCurrency(getTotalPrice())}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600 font-medium">
                              Mã giao dịch:
                            </span>
                            <div className="flex items-center gap-2">
                              <InputText
                                value={transactionCode}
                                onChange={(e) =>
                                  setTransactionCode(e.target.value)
                                }
                                placeholder="VD: FT123456..."
                                readOnly
                                className="w-full"
                              />
                              <Button
                                icon="pi pi-copy"
                                className="p-button-rounded p-button-text p-button-sm text-blue-600"
                                onClick={() => {
                                  navigator.clipboard.writeText(
                                    transactionCode
                                  );
                                  toast.current?.show({
                                    severity: "success",
                                    summary: "Đã sao chép",
                                    detail: "Mã giao dịch đã được sao chép",
                                    life: 2000,
                                  });
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-blue-100 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-start gap-2">
                          <i className="pi pi-info-circle text-blue-700 mt-0.5"></i>
                          <div className="text-sm text-blue-800">
                            <p className="font-semibold mb-1">
                              Hướng dẫn thanh toán:
                            </p>
                            <ol className="list-decimal ml-4 space-y-1">
                              <li>
                                Nhấn "Đặt tour" để chuyển đến trang thanh toán
                                ZaloPay
                              </li>
                              <li>Đăng nhập ZaloPay và xác nhận thanh toán</li>
                              <li>
                                Hoàn tất giao dịch để nhận xác nhận đơn hàng
                              </li>
                            </ol>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === "QR Code" && (
                    <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-5 animate-fade-in">
                      <h4 className="font-bold text-blue-800 mb-2">
                        Thông tin thanh toán QR Code
                      </h4>
                      <p className="text-sm text-blue-700 mb-4">
                        Mã QR sẽ được hiển thị sau khi đặt tour thành công.
                      </p>
                      <div className="field">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Mã giao dịch (tự động tạo)
                        </label>
                        <InputText
                          value={transactionCode}
                          readOnly
                          className="w-full bg-gray-50"
                        />
                      </div>
                    </div>
                  )}

                  <Divider />

                  <div className="field">
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      <i className="pi pi-ticket text-teal-600 mr-2"></i>Mã giảm
                      giá
                    </label>
                    <Dropdown
                      value={selectedVoucher}
                      options={availableVouchers}
                      onChange={(e) => setSelectedVoucher(e.value)}
                      optionLabel="voucher.name"
                      placeholder={
                        loadingVouchers
                          ? "Đang tải voucher..."
                          : "Chọn mã giảm giá"
                      }
                      disabled={
                        loadingVouchers || availableVouchers.length === 0
                      }
                      className="w-full"
                      emptyMessage="Bạn chưa có mã giảm giá nào"
                      itemTemplate={(option) => (
                        <div className="flex justify-between items-center w-full">
                          <div>
                            <div className="font-bold">
                              {option.voucher?.name}
                            </div>
                            <div className="text-xs text-slate-500">
                              {option.voucher?.code}
                            </div>
                          </div>
                          <Tag
                            value={
                              option.voucher?.discount_type === "Percent"
                                ? `-${option.voucher?.discount_value}%`
                                : `-${formatCurrency(
                                    option.voucher?.discount_value || 0
                                  )}`
                            }
                            severity="success"
                          />
                        </div>
                      )}
                    />
                  </div>

                  <div className="field mt-4">
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      <i className="pi pi-comment text-teal-600 mr-2"></i>Ghi
                      chú
                    </label>
                    <InputTextarea
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      rows={3}
                      className="w-full"
                      placeholder="Ghi chú thêm về chuyến đi (ăn chay, dị ứng, v.v.)"
                    />
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      inputId="terms"
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.checked || false)}
                    />
                    <label
                      htmlFor="terms"
                      className="text-sm text-slate-600 cursor-pointer"
                    >
                      Tôi đã đọc và đồng ý với{" "}
                      <a
                        href="#"
                        className="text-teal-600 font-bold hover:underline"
                      >
                        Điều khoản dịch vụ
                      </a>{" "}
                      và{" "}
                      <a
                        href="#"
                        className="text-teal-600 font-bold hover:underline"
                      >
                        Chính sách bảo mật
                      </a>{" "}
                      của HuyViVu Travel.
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-slate-200">
              <Button
                label="Quay lại"
                icon="pi pi-arrow-left"
                onClick={handleBack}
                disabled={activeStep === 0}
                className="p-button-text text-slate-500 hover:text-slate-800"
              />

              {activeStep < steps.length - 1 ? (
                <Button
                  label="Tiếp tục"
                  icon="pi pi-arrow-right"
                  iconPos="right"
                  onClick={handleNext}
                  className="bg-teal-600 border-teal-600 hover:bg-teal-700 px-8 rounded-xl shadow-lg shadow-teal-200"
                />
              ) : (
                <Button
                  label="Xác nhận & Thanh toán"
                  icon="pi pi-check"
                  onClick={handleSubmit}
                  loading={loading}
                  disabled={!agreedToTerms}
                  className="bg-teal-600 border-teal-600 hover:bg-teal-700 px-8 rounded-xl shadow-lg shadow-teal-200"
                />
              )}
            </div>
          </div>

          {/* Sidebar: Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden sticky top-24">
              <div className="bg-slate-50 p-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-800 text-lg">
                  Tóm tắt đơn hàng
                </h3>
              </div>
              <div className="p-4 space-y-4">
                {/* Price Breakdown */}
                <div className="space-y-3 pb-4 border-b border-dashed border-slate-200">
                  {quantities.adult > 0 && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-600">
                        Người lớn x{quantities.adult}
                      </span>
                      <span className="font-medium text-slate-800">
                        {formatCurrency(
                          calculatePrice("Người lớn", departure.adult_price) *
                            quantities.adult
                        )}
                      </span>
                    </div>
                  )}
                  {quantities.child > 0 && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-600">
                        Trẻ em x{quantities.child}
                      </span>
                      <span className="font-medium text-slate-800">
                        {formatCurrency(
                          calculatePrice("Thiếu nhi", departure.adult_price) *
                            quantities.child
                        )}
                      </span>
                    </div>
                  )}
                  {quantities.toddler > 0 && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-600">
                        Trẻ nhỏ x{quantities.toddler}
                      </span>
                      <span className="font-medium text-slate-800">
                        {formatCurrency(
                          calculatePrice("Trẻ nhỏ", departure.adult_price) *
                            quantities.toddler
                        )}
                      </span>
                    </div>
                  )}
                  {quantities.infant > 0 && (
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-600">
                        Em bé x{quantities.infant}
                      </span>
                      <span className="font-medium text-slate-800">
                        {formatCurrency(
                          calculatePrice("Em bé", departure.adult_price) *
                            quantities.infant
                        )}
                      </span>
                    </div>
                  )}

                  {quantities.adult +
                    quantities.child +
                    quantities.toddler +
                    quantities.infant ===
                    0 && (
                    <p className="text-xs text-slate-400 italic text-center py-2">
                      Chưa chọn hành khách
                    </p>
                  )}
                </div>

                {/* Discount */}
                {selectedVoucher && (
                  <div className="flex justify-between items-center text-sm text-green-600 bg-green-50 p-2 rounded-lg">
                    <span>
                      <i className="pi pi-ticket mr-1"></i>Giảm giá
                    </span>
                    <span className="font-bold">
                      -{formatCurrency(getDiscountAmount())}
                    </span>
                  </div>
                )}

                {/* Total */}
                <div className="pt-2">
                  <div className="flex justify-between items-end">
                    <span className="font-bold text-slate-600">Tổng cộng</span>
                    <span className="text-2xl font-bold text-teal-600">
                      {formatCurrency(getTotalPrice())}
                    </span>
                  </div>
                  <p className="text-right text-xs text-slate-400 mt-1">
                    Đã bao gồm thuế & phí
                  </p>
                </div>
              </div>
            </div>

            {/* Support Box */}
            <div className="bg-blue-50 fixed bottom-0 rounded-2xl p-4 mt-6 border border-blue-100 flex items-start gap-3">
              <i className="pi pi-phone text-blue-500 text-xl mt-1"></i>
              <div>
                <h4 className="font-bold text-blue-800 text-sm">Cần hỗ trợ?</h4>
                <p className="text-xs text-blue-600 mt-1">
                  Liên hệ ngay với chúng tôi nếu bạn gặp khó khăn khi đặt tour.
                </p>
                <p className="font-bold text-blue-700 text-lg mt-1">
                  0978 320 093
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* QR Dialog */}
      <Dialog
        header="Quét mã QR để thanh toán"
        visible={qrDialogVisible}
        style={{ width: "90vw", maxWidth: "550px" }}
        onHide={() => {
          setQrDialogVisible(false);
          router.push("/pages/home");
        }}
        footer={
          <div className="flex justify-end gap-3 flex-wrap">
            <Button
              label="Để sau"
              icon="pi pi-times"
              onClick={() => {
                setQrDialogVisible(false);
                if (createdBookingId) {
                  router.push(`/pages/booking/success?id=${createdBookingId}`);
                } else {
                  router.push("/pages/home");
                }
              }}
              className="p-button-text text-slate-500"
            />
            <Button
              label="Tải QR"
              icon="pi pi-download"
              onClick={() => qrCodeUrl && window.open(qrCodeUrl, "_blank")}
              outlined
              className="border-teal-600 text-teal-600"
            />
            <Button
              label="Đã chuyển tiền"
              icon="pi pi-check"
              onClick={() => {
                if (createdBookingId) {
                  router.push(`/pages/booking/success?id=${createdBookingId}`);
                }
              }}
              className="bg-teal-600 border-teal-600 shadow-lg shadow-teal-200"
            />
          </div>
        }
      >
        <div className="text-center py-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="pi pi-check text-2xl text-green-600"></i>
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            Đặt tour thành công!
          </h3>
          <p className="text-slate-600 mb-6">
            Vui lòng quét mã QR bên dưới để hoàn tất thanh toán.
          </p>

          {qrCodeUrl && (
            <div className="p-4 bg-white border rounded-xl shadow-sm inline-block">
              <Image src={qrCodeUrl} alt="QR Code" width="250" preview />
            </div>
          )}

          <div className="mt-6 bg-slate-50 p-4 rounded-xl text-left text-sm">
            <p>
              <strong>Ngân hàng:</strong> VietinBank
            </p>
            <p>
              <strong>Số tài khoản:</strong> 102873813822
            </p>
            <p>
              <strong>Chủ tài khoản:</strong> CONG TY DU LICH HUY VI VU
            </p>
            <p>
              <strong>Số tiền:</strong>{" "}
              <span className="text-teal-600 font-bold">
                {formatCurrency(getTotalPrice())}
              </span>
            </p>
          </div>
        </div>
      </Dialog>

      <style jsx global>{`
        .p-steps .p-steps-item.p-highlight .p-steps-number {
          background: #0d9488 !important;
          color: white !important;
          border-color: #0d9488 !important;
        }
        .p-steps .p-steps-item.p-highlight .p-steps-title {
          color: #0d9488 !important;
          font-weight: 700 !important;
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        /* Custom scrollbar for dropdown items if needed */
        .p-dropdown-items-wrapper::-webkit-scrollbar {
          width: 6px;
        }
        .p-dropdown-items-wrapper::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
}
