import type { Metadata } from "next";
import { Assistant } from "@/components/Assistant";
import { Header } from "@/components/Header";
import { MenuSection } from "@/components/MenuSection";
import { Motion } from "@/components/Motion";

export const metadata: Metadata = {
  title: "Меню | Nocturne",
  description: "Кухня, коктейли и десерты Nocturne с ценами в сумах.",
};

export default function MenuPage() {
  return (
    <Motion>
      <Header />
      <main className="min-h-svh">
        <MenuSection />
      </main>
      <Assistant />
    </Motion>
  );
}
