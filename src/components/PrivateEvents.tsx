import { privateEvents } from "@/data/demo";
import { formatSum } from "@/lib/format";
import { BookButton } from "./BookButton";
import { SectionTitle } from "./SectionTitle";

export function PrivateEvents() {
  return (
    <section id="private" className="deco scroll-mt-16 bg-velvet/85 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          title="Частные вечера"
          lead="Отдадим вам столик у окна, половину зала или весь Nocturne вместе со сценой."
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-xl bg-brass/40 sm:grid-cols-2">
          {privateEvents.map((item) => (
            <li key={item.title} className="flex flex-col bg-stage p-8">
              <h3 className="text-3xl">{item.title}</h3>
              <p className="mt-3 text-haze">{item.text}</p>
              <p className="mt-4 mb-6 font-semibold text-brass">
                {item.guests} · от {formatSum(item.fromSum)}
              </p>
              <BookButton
                note={`Частное мероприятие: ${item.title.toLowerCase()}`}
                label="Обсудить вечер"
                className="mt-auto self-start"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
