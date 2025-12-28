import { Destinations } from "./Destinations";

// ... (keep existing imports)

export interface TourImage {
  id: string;
  tour_id: string;
  image_url: string;
}

export interface TourType {
  id: string;
  name: string;
  description: string;
}

export interface TourDeparture {
  id: string;
  tour_id: string;
  departure_date: string;
  total_seats: number;
  available_seats: number;
  adult_price: number;
  status: string;
  notes?: string;
}

export interface Tour {
  tour_reviews(tour_reviews: any): unknown;
  id: string;
  name: string;
  type_id: string;
  destination_id_start: string;
  destination_id_end: string;
  description: string;
  duration_days: number;
  duration_nights: number;
  highlights: string;
  status: number;
  tour_images?: TourImage[];
  type?: TourType;
  // destinations are loaded as 'destination_id_start_destination' alias from backend
  destination_id_start_destination?: Destinations;
  destination_id_end_destination?: Destinations;
  tour_departures?: TourDeparture[];
}
