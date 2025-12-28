export interface Users {
    id: string;
    name: string;
    email: string;
    password: string | null;
    phone: string;
    sex: string | null;
    address: string;
    country: string;
    avatar: string | null;
    role: string;
    status: string;
}


export type dataRegister = Pick<Users, "name" | "email" | "password" | "phone" | "address" | "sex" | "country" | "role">;
