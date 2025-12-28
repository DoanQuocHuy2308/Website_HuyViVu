import { Tour } from "./Tour";

export interface TourNotes {
    id: string;
    tour_id: string;
    note: string;
    tour: Tour;
}
