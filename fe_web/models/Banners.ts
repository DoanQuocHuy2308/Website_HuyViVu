export interface Banners {
    id: string;
    title: string;
    image_url: string;
    description: string | null;
    display_order: number;
    is_active: boolean;
    start_date: string | null;
    end_date: string | null;
}
