import { Tour } from "./Tour";
import { Users } from "./Users";

export interface TourReviews {
  id: string;
  tour_id: string;
  user_id: string;
  rating: number;
  comment: string;
  images: string | null;
  tour: Tour;
  user: Users;
}
