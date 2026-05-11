import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Font Inter dari Google Fonts untuk tampilan yang modern
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TodoList App – Fullstack Next.js + Express",
  description:
    "Aplikasi To-Do List fullstack menggunakan Next.js sebagai Frontend dan Express.js sebagai Backend REST API.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
