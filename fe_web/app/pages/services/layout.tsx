import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dịch vụ",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
