export interface ServiceBookingDetail {
    id: string;
    service_booking_id: string;
    service_item_id: string;
    description: string | null;
    quantity: number;
    unit_price: number;
    total_price: number;
    status: string;
}
