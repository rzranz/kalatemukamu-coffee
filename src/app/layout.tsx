import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kalatemu Coffee & Villa | Pasirbiru, Cibiru, Bandung",
  description:
    "Kedai kopi berhalaman hijau dan villa privat di Jl. Manisi Kp. Jati No.1, Pasirbiru, Cibiru, Bandung. Buka setiap hari 08.00 - 00.00 WIB. Bagian dari Kita Pulang Bahagia Group.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`scroll-smooth ${cormorant.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F7F3EC] text-[#1C1613] font-sans antialiased selection:bg-[#8A3F1A] selection:text-white">
        {children}
      </body>
    </html>
  );
}
