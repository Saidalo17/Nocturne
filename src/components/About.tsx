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

export function About() {
  return (
    <section
      id="about"
      className="deco mx-auto grid max-w-6xl scroll-mt-20 items-center gap-12 px-5 py-24 md:grid-cols-2"
    >
      <div>
        <SectionTitle
          title="О нас"
          lead="Nocturne начался с простой мысли: в Ташкенте должно быть место, где джаз слушают за ужином, вполголоса и до самой ночи. Небольшой зал, сцена в двух шагах от столиков и бармены, которые знают, когда говорить тише."
        />
        <ul className="mt-8 space-y-5">
          {principles.map((item) => (
            <li key={item.title} className="border-l-2 border-brass pl-4">
              <h3 className="text-2xl">{item.title}</h3>
              <p className="mt-1 text-haze">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <Piano />
    </section>
  );
}
