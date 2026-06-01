import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
// Memperbaiki nama import dari 'Clinet' menjadi 'ClientLayoutWrapper'
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";

// Inisialisasi font Playfair_Display dengan benar
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

// Inisialisasi font Inter dengan benar
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAISON LUXE — Luxury Fashion",
  description:
    "Discover our curated collection of luxury fashion. Timeless elegance, crafted for the discerning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${inter.variable} h-full `}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        {/* Mengubah pembungkus menjadi <ClientLayoutWrapper> */}
        <ClientLayoutWrapper>
          {children} 
        </ClientLayoutWrapper>
      </body>
    </html>
  );
}