import { TourDepartures } from "./TourDepartures";

export interface TourPrices {
  id: string;
  departure_id: string;
  customer_type: string;
  age_from: number;
  age_to: number;
  price_type: string;
  value: number;
  description: string | null;
  departure: TourDepartures;
}
