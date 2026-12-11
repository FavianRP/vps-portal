import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "vps-nopal | Cloud VPS & Managed Hosting",
  description:
    "Layanan Cloud VPS (Full Root Access) dan Managed Hosting performa tinggi dengan SSD Storage, jaringan terisolasi, dan auto backup.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
