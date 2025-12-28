import { Regions } from "./Regions";

export interface Destinations {
  id: string;
  name: string;
  region_id: string;
  description: string;
  image: string;
  region?: Regions;
}
