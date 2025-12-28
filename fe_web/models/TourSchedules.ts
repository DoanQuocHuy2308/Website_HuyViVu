import { Tour } from './Tour';
export interface TourSchedules {
    id: string;
    tour_id: string;
    day_number: number;
    title: string;
    description: string;
    tour: Tour;
}
