import type { Metadata } from "next";
import { Golos_Text, Yeseva_One } from "next/font/google";
import type { ReactNode } from "react";
import { Backdrop } from "@/components/Backdrop";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import "./backdrop.css";

const display = Yeseva_One({
  weight: "400",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-yeseva",
});

const body = Golos_Text({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-golos",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Nocturne, джаз-бар и ресторан в Ташкенте",
  description:
    "Живой джаз по вечерам, кухня и коктейли. Меню, афиша и бронирование столов.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ru"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable}`}
    >
      <body className="antialiased">
        <Backdrop />
        {children}
      </body>
    </html>
  );
}
