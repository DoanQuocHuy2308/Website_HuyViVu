"use client";
import React, { useRef, useState, useEffect } from 'react';
import { useAuth } from '@/hooks/auth';
import { Menu } from 'primereact/menu';
import { Avatar } from 'primereact/avatar';
import { Toast } from 'primereact/toast';
import { API_URL } from "../models/url"
import { Users } from '@/models/Users';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
interface HeaderProps {
    onToggleSidebar?: () => void;
}

export default function Header({ onToggleSidebar }: HeaderProps) {
    const { logout } = useAuth();
    const menu = useRef<Menu>(null);
    const router = useRouter();
    const [user, setUser] = useState<Users | null>(null);
    const toast = useRef<Toast>(null);
    const pathname = usePathname();

    const userItems = [
        {
            label: 'Hồ sơ cá nhân',
            icon: 'pi pi-user',
            command: () => {
                router.push('/managers/profile');
            }
        },
        {
            separator: true
        },
        {
            label: 'Đăng xuất',
            icon: 'pi pi-sign-out',
            command: () => {
                logout();
            },
            className: 'text-red-500' 
        }
    ];

    useEffect(() => {
        const userStr = localStorage.getItem("user");
        if (userStr) {
            try {
                const storedUser = JSON.parse(userStr);
                setUser(storedUser);
            } catch (e) {
                console.error("Failed to parse user from local storage", e);
            }
        }
    },[]);

    // Simple breadcrumb logic
    const getPageTitle = () => {
        if (pathname.includes('/managers/dashboard')) return 'Tổng quan';
        if (pathname.includes('/managers/tours')) return 'Quản lý Tour';
        if (pathname.includes('/managers/bookings')) return 'Quản lý Đặt chỗ';
        if (pathname.includes('/managers/customers')) return 'Quản lý Khách hàng';
        if (pathname.includes('/managers/settings')) return 'Cài đặt hệ thống';
        return 'Trang quản trị';
    };

    return (
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-40 w-full transition-all duration-300">
            <Toast ref={toast} />
            
            <div className="flex items-center gap-4">
                <button 
                    onClick={onToggleSidebar}
                    className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
                >
                    <i className="pi pi-bars text-xl" />
                </button>
                <div className="flex flex-col">
                <h2 className="text-xl font-bold text-gray-800 tracking-tight">{getPageTitle()}</h2>
                <div className="flex items-center gap-2 text-sm text-gray-400 mt-0.5">
                    <i className="pi pi-home text-xs"></i>
                    <span>/</span>
                    <span>Admin</span>
                    <span>/</span>
                    <span className="text-teal-600 font-medium">{getPageTitle()}</span>
                </div>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <button className="p-2 text-gray-400 hover:text-teal-600 hover:bg-gray-50 rounded-xl transition-all relative">
                    <i className="pi pi-bell text-xl"></i>
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>

                <div className="h-8 w-px bg-gray-100"></div>

                <div 
                    className="flex items-center gap-3 cursor-pointer p-1.5 pl-2 pr-4 rounded-full hover:bg-gray-50 transition-all border border-gray-100 hover:border-gray-200 hover:shadow-sm group" 
                    onClick={(e) => menu.current?.toggle(e)}
                >
                    <Avatar 
                        image={user?.avatar ? API_URL + user.avatar : undefined} 
                        icon={!user?.avatar ? "pi pi-user" : undefined}
                        shape="circle" 
                        className="bg-teal-100 text-teal-700 w-9 h-9 border-2 border-white shadow-sm"
                    />
                    <div className="hidden md:block text-right">
                        <p className="text-sm font-bold text-gray-700 leading-none group-hover:text-teal-700 transition-colors">{user?.name || 'Admin User'}</p>
                        <p className="text-[11px] text-gray-400 mt-1 capitalize font-medium">{user?.role || 'Quản trị viên'}</p>
                    </div>
                    <i className="pi pi-angle-down text-gray-400 text-xs ml-1 group-hover:text-teal-500 transition-colors" />
                </div>
                <Menu model={userItems} popup ref={menu} id="popup_menu" className="w-56 mt-2 rounded-xl shadow-xl border-gray-100 [&_.p-menuitem-link]:rounded-lg [&_.p-menuitem-link]:mx-1 [&_.p-menuitem-link:hover]:bg-gray-50" />
            </div>
        </header>
    );
}
