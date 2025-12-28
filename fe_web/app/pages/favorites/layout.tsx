import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Đã lưu",
};

export default function FavoritesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
