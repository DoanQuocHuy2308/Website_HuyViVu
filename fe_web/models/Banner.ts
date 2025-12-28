export interface Banner {
  id: string;
  title: string;
  description?: string;
  image_url: string;
  display_order: number;
  is_active: boolean;
  start_date?: Date;
  end_date?: Date;
}
