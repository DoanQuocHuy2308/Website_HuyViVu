export interface Combo {
  id: string;
  name: string;
  description: string;
  discount_type: string; // 'percent' | 'fixed'
  discount_value: number;
  start_date: string;
  end_date: string;
  status: string;
  image?: string; // Add image field if model supports it later, currently using placeholder logic
}
