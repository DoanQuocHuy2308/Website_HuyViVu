import { Regions } from "./Regions";
export interface Destination {
  id: string;
  name: string;
  description?: string;
  image?: string;
  region_id?: string;
  region?: Regions;
  // Add other fields as per backend (e.g. status, created_at)
}
