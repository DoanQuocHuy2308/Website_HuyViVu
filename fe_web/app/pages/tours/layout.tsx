import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tour du lịch",
};

export default function ToursLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
