import { Piano } from "./Piano";
import { SectionTitle } from "./SectionTitle";

export function About() {
  return (
    <section
      id="about"
      className="deco mx-auto grid max-w-6xl scroll-mt-20 items-center gap-12 px-5 py-24 md:grid-cols-2"
    >
      <div>
        <SectionTitle title="О нас" />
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
