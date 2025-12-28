"use client";
import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

export default function ManagersLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen bg-gray-50 font-sans">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <div className="flex-1 flex flex-col min-w-0 ml-0 md:ml-72 transition-all duration-300">
                <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
                <main className="flex-1 overflow-auto p-2 md:p-4 mt-0">
                    <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-6 min-h-full shadow-sm border border-gray-100">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}