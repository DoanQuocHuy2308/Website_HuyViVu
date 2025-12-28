export interface ComboBookings {
    id: string;
    combo_id: string;
    user_id: string;
    booking_date: string;
    total_price: number;
    discount_amount: number | null;
    final_price: number;
    voucher_id: string | null;
    payment_id: string;
    status: string;
    notes: string | null;
}
