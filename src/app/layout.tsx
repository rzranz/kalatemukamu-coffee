import type { Metadata } from "next";
import {
  Fraunces,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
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
      className={`scroll-smooth ${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#FAF7F2] text-[#231C18] font-sans antialiased selection:bg-[#9A4B26] selection:text-white">
        {children}
      </body>
    </html>
  );
}
