// Overview Statistics
export interface OverviewStats {
  users: {
    total: number;
    active: number;
  };
  tours: {
    total: number;
  };
  services: {
    total: number;
  };
  bookings: {
    totalTourBookings: number;
    totalServiceBookings: number;
    pendingBookings: number;
  };
  revenue: {
    totalTourRevenue: number;
    totalServiceRevenue: number;
    totalRevenue: number;
  };
}

// Revenue Statistics
export interface RevenueDataPoint {
  date: string;
  revenue: number;
  count: number;
}

export interface RevenueStats {
  tourRevenue: RevenueDataPoint[];
  serviceRevenue: RevenueDataPoint[];
}

// Booking Statistics
export interface BookingStatusData {
  status: string;
  count: number;
}

export interface BookingStats {
  tourBookings: BookingStatusData[];
  serviceBookings: BookingStatusData[];
}

// Top Tours
export interface TourDetails {
  id: string;
  name: string;
  description: string;
  durationDays: number;
  durationNights: number;
  highlights: string;
  status: number;
  startDestination: string;
  endDestination: string;
  tourType: string;
}

export interface TopTour {
  tourId: string;
  tourName: string;
  bookingCount: number;
  totalRevenue: number;
  tourDetails: TourDetails | null;
}

// User Statistics
export interface UserRoleData {
  role: string;
  count: number;
}

export interface UserStatusData {
  status: string;
  count: number;
}

export interface UserStats {
  byRole: UserRoleData[];
  byStatus: UserStatusData[];
}

// Voucher Statistics
export interface VoucherUsageData {
  id: string;
  code: string;
  discount_type: string;
  discount_value: number;
  usage_count: number;
  usage_limit: number;
}

export interface VoucherStats {
  total: number;
  active: number;
  topUsed: VoucherUsageData[];
}

// Monthly Revenue
export interface MonthlyRevenueData {
  month: number;
  tourRevenue: number;
  tourBookings: number;
  serviceRevenue: number;
  serviceBookings: number;
  totalRevenue: number;
}

// Payment Statistics
export interface PaymentMethodData {
  method: string;
  count: number;
  totalAmount: number;
}

export interface PaymentStatusData {
  status: string;
  count: number;
}

export interface PaymentStats {
  byMethod: PaymentMethodData[];
  byStatus: PaymentStatusData[];
}

// Review Statistics
export interface RatingDistribution {
  rating: number;
  count: number;
}

export interface ReviewStats {
  averageRating: string;
  totalReviews: number;
  distribution: RatingDistribution[];
}

// Top Customers
export interface TourBookingDetail {
  id: string;
  bookingDate: string;
  finalPrice: number;
  status: string;
  tourName: string;
  tourId: string;
}

export interface ServiceBookingDetail {
  id: string;
  bookingDate: string;
  finalPrice: number;
  status: string;
  serviceName: string;
  serviceId: string;
}

export interface BookingHistory {
  tours: TourBookingDetail[];
  services: ServiceBookingDetail[];
}

export interface TopCustomer {
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  tourBookings: number;
  tourSpent: number;
  serviceBookings: number;
  serviceSpent: number;
  totalBookings: number;
  totalSpent: number;
  bookingHistory: BookingHistory;
}

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
