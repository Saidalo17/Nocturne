import { getI18n } from "@/i18n/server";
import { Piano } from "./Piano";
import { SectionTitle } from "./SectionTitle";

const principles = [
  {
    title: "Музыка живая",
    text: "Каждый вечер на сцене музыканты, а не плейлист.",
  },
  {
    title: "Сцена рядом",
    text: "От дальнего столика до рояля всего несколько шагов.",
  },
  {
    title: "Ночь без спешки",
    text: "Стол ваш на весь вечер, торопить вас никто не будет.",
  },
];

export function About({ text }: { text: string }) {
  const { t } = getI18n();
  return (
    <section
      id="about"
      className="deco mx-auto grid max-w-6xl scroll-mt-20 items-center gap-12 px-5 py-24 md:grid-cols-2"
    >
      <div>
        <SectionTitle title={t("О нас")} lead={t(text)} />
        <ul className="mt-8 space-y-5">
          {principles.map((item) => (
            <li key={item.title} className="border-l-2 border-brass pl-4">
              <h3 className="text-2xl">{t(item.title)}</h3>
              <p className="mt-1 text-haze">{t(item.text)}</p>
            </li>
          ))}
        </ul>
      </div>
      <Piano />
    </section>
  );
}
