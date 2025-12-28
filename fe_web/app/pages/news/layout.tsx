import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tin tức",
};

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
