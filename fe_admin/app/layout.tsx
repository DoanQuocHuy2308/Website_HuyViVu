import type { Metadata } from "next";
import "./globals.css";
import "primereact/resources/primereact.css";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primeicons/primeicons.css";
export const metadata: Metadata = {
  title: "Huy Vi Vu",
  description: "Cổng quản lý du lịch HuyViVu",
};

import AxiosInterceptorSetup from "../components/AxiosInterceptorSetup";
import { PrimeReactProvider } from "primereact/api";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="antialiased font-sans">
        <PrimeReactProvider>
          <AxiosInterceptorSetup />
          {children}
        </PrimeReactProvider>
      </body>
    </html>
  );
}
