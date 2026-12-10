import { Piano } from "./Piano";

export function About() {
  return (
    <section
      id="about"
      className="deco mx-auto grid max-w-6xl scroll-mt-20 items-center gap-12 px-5 py-24 md:grid-cols-2"
    >
      <div>
        <h2 className="text-5xl md:text-6xl">О нас</h2>
        <p className="mt-6 max-w-prose text-lg leading-relaxed text-haze">
          Небольшой зал, сцена в двух шагах от столиков и бармены, которые
          знают, когда говорить тише. Музыканты начинают в восемь вечера, а
          после полуночи сцена открыта для джема.
        </p>
      </div>
      <Piano />
    </section>
  );
}
