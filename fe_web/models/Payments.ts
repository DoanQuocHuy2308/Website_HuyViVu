import { Users } from "./Users";

export interface Payments {
  id: string;
  user_id: string;
  amount: number;
  method: string;
  status: string;
  transaction_code: string | null;
  createdAt?: Date;
  updatedAt?: Date;
  user?: Users;
}
