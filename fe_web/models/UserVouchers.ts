import { Vouchers } from "./Vouchers";

export interface UserVouchers {
  id: string;
  user_id: string;
  voucher_id: string;
  status: string;
  used_at: string | null;
  voucher: Vouchers;
}
