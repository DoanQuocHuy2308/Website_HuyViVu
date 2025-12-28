import { TourType } from "./TourTypes";
import { Destinations } from "./Destinations";
import { TourImages } from "./TourImages";

export interface Tour {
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
  type?: TourType;
  destination_id_start_destination?: Destinations;
  destination_id_end_destination?: Destinations;
  tour_images?: TourImages[];
}
