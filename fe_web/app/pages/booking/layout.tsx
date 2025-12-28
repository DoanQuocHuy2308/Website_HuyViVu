import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đặt Tour",
};

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
