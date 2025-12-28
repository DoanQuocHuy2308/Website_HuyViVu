import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voucher của tôi",
};

export default function MyVouchersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
