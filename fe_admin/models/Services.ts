import { ServiceType } from "./ServiceType";
import { Supplier } from "./Suppliers";

export interface ServiceImage {
  id: string;
  service_id: string;
  image_url: string;
}

export interface Services {
  id: string;
  service_type_id: string;
  supplier_id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  status: string; // 'active' | 'inactive'
  service_type?: ServiceType;
  supplier?: Supplier;
  service_images?: ServiceImage[];
}
