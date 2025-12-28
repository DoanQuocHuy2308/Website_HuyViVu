export interface ServiceTransport {
    id: string;
    service_id: string;
    transport_type: string;
    supplier_id: string;
    departure_location: string | null;
    arrival_location: string | null;
    departure_time: string;
    arrival_time: string;
    total_seats: number;
    available_seats: number;
    seatType: string | null;
}
