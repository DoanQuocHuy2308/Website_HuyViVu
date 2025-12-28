import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kho ưu đãi",
};

export default function VouchersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
