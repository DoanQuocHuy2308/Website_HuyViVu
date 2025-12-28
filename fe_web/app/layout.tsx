import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import "primereact/resources/primereact.css";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primeicons/primeicons.css";
import "@/styles/password.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  variable: "--font-be-vietnam-pro",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | HuyViVu Travel",
    default: "HuyViVu Travel",
  },
  description: "Trải nghiệm du lịch tuyệt vời cùng HuyViVu",
};

import AxiosInterceptorSetup from "../components/AxiosInterceptorSetup";
import { PrimeReactProvider } from "primereact/api";
import Chatbot from "../components/Chatbot";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${beVietnamPro.variable} font-sans antialiased text-slate-700`}
      >
        <PrimeReactProvider>
          <AxiosInterceptorSetup />
          {children}
          <Chatbot />
        </PrimeReactProvider>
      </body>
    </html>
  );
}
