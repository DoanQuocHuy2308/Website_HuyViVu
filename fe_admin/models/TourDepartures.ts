import { Tour } from "./Tour";
export interface TourDepartures {
    id: string;
    tour_id: string;
    departure_date: string;
    total_seats: number;
    available_seats: number;
    adult_price: number;
    status: string;
    notes: string | null;
    created_at: string;
    updated_at: string;
    tour: Tour;
}
