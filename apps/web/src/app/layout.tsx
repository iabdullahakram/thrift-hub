import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const notoUrdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--font-noto-urdu",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Thrift Hub — Verified Pre-Loved Marketplace in Lahore",
    template: "%s | Thrift Hub",
  },
  description:
    "Buy and sell verified second-hand fashion, electronics, and essentials in Lahore with AI condition scoring and 48-hour escrow protection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${plusJakarta.variable} ${inter.variable} ${notoUrdu.variable}`}
    >
      <body className="min-h-screen bg-linen text-ink font-body">
        {children}
      </body>
    </html>
  );
}