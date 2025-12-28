"use client";
import React, { useState, useRef, useEffect } from 'react';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { Toast } from 'primereact/toast';
import Link from 'next/link';
import { useAuth } from '@/hooks/auth';
import { useRouter } from 'next/navigation';
import "@/styles/password.css"

export default function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        address: '',
        sex: '',
        country: 'Việt Nam',
        role: 'staff' 
    });
    
    const [mounted, setMounted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    
    const { register } = useAuth();
    const router = useRouter();
    const toast = useRef<Toast>(null);

    const sexOptions = [
        { label: 'Nam', value: 'Nam' },
        { label: 'Nữ', value: 'Nữ' },
        { label: 'Khác', value: 'Khác' }
    ];

    const roleOptions = [
        { label: 'Nhân viên (Staff)', value: 'Staff' },
        { label: 'Hướng dẫn viên (Guide)', value: 'Guide' }
    ];

    useEffect(() => {
        const timer = setTimeout(() => setMounted(true), 50);
        return () => clearTimeout(timer);
    }, []);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleChange = (e: React.ChangeEvent<HTMLInputElement> | { target: { name: string, value: any } }) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!formData.name || !formData.email || !formData.password || !formData.phone) {
            toast.current?.show({ severity: 'warn', summary: 'Cảnh báo', detail: 'Vui lòng điền đầy đủ thông tin bắt buộc!' });
            return;
        }

        setIsLoading(true);

        try {
            await register(formData);
            toast.current?.show({ severity: 'success', summary: 'Thành công', detail: 'Đăng ký tài khoản thành công!' });
            
            setTimeout(() => {
                router.push('/auth/login');
            }, 1000);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.error("Register error:", error);
            const errorMessage = error.response?.data?.message || 'Đăng ký thất bại. Vui lòng thử lại!';
            toast.current?.show({ severity: 'error', summary: 'Lỗi', detail: errorMessage });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden font-sans">
            <Toast ref={toast} />
            
                <div 
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] ease-linear hover:scale-105"
                style={{ 
                    backgroundImage: "url('/nhatrang2.jpg')",
                    filter: "brightness(0.6)" 
                }}
            >
                <div className="absolute inset-0 bg-linear-to-br from-teal-500/35 to-blue-500/35 -z-10 h-full w-full"></div>
            </div>

            <div className={`relative z-10 w-full max-w-4xl p-6 md:p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl text-white transform transition-all duration-700 ease-out ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                
                <div className="mb-4 text-center">
                    <h1 className="text-3xl md:text-4xl font-extrabold mb-1 tracking-tight text-transparent bg-clip-text bg-linear-to-r from-teal-200 to-white drop-shadow-sm">
                        Đăng Ký Tài Khoản
                    </h1>
                    <p className="text-white/80 text-base font-light tracking-wide">Dành cho Nhân viên & Hướng dẫn viên</p>
                </div>

                <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                    <div className="space-y-3">
                        <div className="flex flex-col gap-1 group">
                            <label className="font-semibold text-white/90 ml-1 text-xs uppercase tracking-wider">Họ và Tên *</label>
                            <InputText 
                                name="name"
                                value={formData.name} 
                                onChange={handleChange}
                                className="w-full bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 hover:border-white/40 transition-all rounded-lg py-2.5 pl-4 shadow-inner backdrop-blur-md"
                                placeholder="Nguyễn Văn A" 
                            />
                        </div>

                        <div className="flex flex-col gap-1 group">
                            <label className="font-semibold text-white/90 ml-1 text-xs uppercase tracking-wider">Email *</label>
                            <InputText 
                                name="email"
                                value={formData.email} 
                                onChange={handleChange}
                                className="w-full bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 hover:border-white/40 transition-all rounded-lg py-2.5 pl-4 shadow-inner backdrop-blur-md"
                                placeholder="email@example.com" 
                            />
                        </div>

                        <div className="flex flex-col gap-1 group">
                            <label className="font-semibold text-white/90 ml-1 text-xs uppercase tracking-wider">Mật khẩu *</label>
                            <Password 
                                name="password"
                                value={formData.password} 
                                onChange={handleChange}
                                toggleMask
                                feedback={true}
                                className="w-full [&>input]:w-full [&>input]:bg-white/10 [&>input]:border-white/20 [&>input]:text-white [&>input]:placeholder-white/50 [&>input]:focus:bg-white/20 [&>input]:focus:border-teal-400 [&>input]:focus:ring-2 [&>input]:focus:ring-teal-400/30 [&>input]:hover:border-white/40 [&>input]:transition-all [&>input]:rounded-lg [&>input]:py-2.5 [&>input]:pl-4"
                                placeholder="Nhập mật khẩu"
                            />
                        </div>

                         <div className="flex flex-col gap-1 group">
                            <label className="font-semibold text-white/90 ml-1 text-xs uppercase tracking-wider">Vai trò *</label>
                            <Dropdown 
                                name="role"
                                value={formData.role} 
                                options={roleOptions} 
                                onChange={handleChange} 
                                className="w-full bg-white/10 border-white/20 text-white focus:border-teal-400 [&_.p-dropdown-label]:text-white [&_.p-dropdown-trigger]:text-white/70 hover:border-white/40 rounded-lg py-1"
                            />
                        </div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex flex-col gap-1 group">
                            <label className="font-semibold text-white/90 ml-1 text-xs uppercase tracking-wider">Số điện thoại *</label>
                            <InputText 
                                name="phone"
                                value={formData.phone} 
                                onChange={handleChange}
                                className="w-full bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 hover:border-white/40 transition-all rounded-lg py-2.5 pl-4 shadow-inner backdrop-blur-md"
                                placeholder="0912345678" 
                            />
                        </div>

                        <div className="flex flex-col gap-1 group">
                            <label className="font-semibold text-white/90 ml-1 text-xs uppercase tracking-wider">Địa chỉ</label>
                            <InputText 
                                name="address"
                                value={formData.address} 
                                onChange={handleChange}
                                className="w-full bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 hover:border-white/40 transition-all rounded-lg py-2.5 pl-4 shadow-inner backdrop-blur-md"
                                placeholder="Số nhà, đường, quận/huyện" 
                            />
                        </div>

                        <div className="flex gap-4">
                            <div className="flex flex-col gap-1 group flex-1">
                                <label className="font-semibold text-white/90 ml-1 text-xs uppercase tracking-wider">Giới tính</label>
                                <Dropdown 
                                    name="sex"
                                    value={formData.sex} 
                                    options={sexOptions} 
                                    onChange={handleChange} 
                                    className="w-full bg-white/10 border-white/20 text-white focus:border-teal-400 [&_.p-dropdown-label]:text-white [&_.p-dropdown-trigger]:text-white/70 hover:border-white/40 rounded-lg py-1"
                                    placeholder="Chọn"
                                />
                            </div>
                            <div className="flex flex-col gap-1 group flex-1">
                                <label className="font-semibold text-white/90 ml-1 text-xs uppercase tracking-wider">Quốc gia</label>
                                <InputText 
                                    name="country"
                                    value={formData.country} 
                                    onChange={handleChange}
                                    className="w-full bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:border-teal-400 focus:ring-2 focus:ring-teal-400/30 hover:border-white/40 transition-all rounded-lg py-2.5 pl-4 shadow-inner backdrop-blur-md"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-2 pt-2">
                        <Button 
                            label={isLoading ? "ĐANG TẠO..." : "ĐĂNG KÝ NGAY"} 
                            icon={isLoading ? "pi pi-spin pi-spinner" : "pi pi-user-plus"}
                            disabled={isLoading}
                            className="w-full bg-linear-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 border-none text-white font-bold py-3.5 rounded-xl shadow-lg shadow-teal-500/30 transform active:scale-[0.99] hover:-translate-y-1 transition-all duration-300 text-lg tracking-widest" 
                            type="submit"
                        />
                         <div className="text-center mt-3">
                            <span className="text-white/70 text-sm">Đã có tài khoản? </span>
                            <Link href="/auth/login" className="text-teal-200 hover:text-white font-bold transition-colors text-sm hover:underline ml-1 uppercase tracking-wide">
                                Đăng nhập
                            </Link>
                        </div>
                    </div>
                </form>
            </div>

            <style jsx global>{`
                .p-dropdown-panel {
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(10px);
                    border-radius: 12px;
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                .p-dropdown-item.p-highlight {
                    background: #f0f9ff;
                    color: #0f766e;
                }
                .p-password input {
                    width: 100%;
                }
            `}</style>
        </div>
    );
}