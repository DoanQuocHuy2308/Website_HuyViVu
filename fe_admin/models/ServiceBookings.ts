export interface ServiceBookings {
    id: string;
    user_id: string;
    service_type_id: string;
    booking_date: string;
    start_date: string;
    end_date: string;
    quantity: number;
    total_price: number;
    discount_amount: number | null;
    final_price: number;
    voucher_id: string | null;
    payment_id: string;
    status: string;
    notes: string | null;
    serviceid: string | null;
}
