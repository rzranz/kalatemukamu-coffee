import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#FAF7F2] text-[#231C18] font-sans antialiased selection:bg-[#9A4B26] selection:text-white">
        {children}
      </body>
    </html>
  );
}
