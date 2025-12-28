export interface Vouchers {
    id: string;
    code: string;
    name: string;
    description: string;
    discount_type: string;
    discount_value: number;
    start_date: Date;
    end_date: Date;
    total_count: number;
    used_count: number;
    status: string;
}
