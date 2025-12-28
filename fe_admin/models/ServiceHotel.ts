export interface ServiceHotel {
    id: string;
    service_id: string;
    stars: number;
    address: string | null;
    city: string | null;
    checkInTime: string;
    checkOutTime: string;
    amenities: string | null;
}
