import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Điểm đến",
};

export default function DestinationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
