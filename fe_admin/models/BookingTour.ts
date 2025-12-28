import { Payments } from "./Payments";
import { Tour } from "./Tour";
import { TourDepartures } from "./TourDepartures";
import { Users } from "./Users";
import { Vouchers } from "./Vouchers";
import { TourBookingCustomers } from "./TourBookingCustomers";

export interface BookingTour {
  id: string;
  user_id: string;
  tour_id: string;
  departure_id: string;
  booking_date: string;
  adult_quantity: number;
  child_quantity: number;
  toddler_quantity: number;
  infant_quantity: number;
  total_price: number;
  discount_amount: number | null;
  final_price: number;
  voucher_id: string | null;
  payment_id: string;
  status: string;
  note: string | null;
  user?: Users;
  tour?: Tour;
  departure?: TourDepartures;
  payment?: Payments;
  voucher?: Vouchers;
  tour_booking_customers?: TourBookingCustomers[];
}
