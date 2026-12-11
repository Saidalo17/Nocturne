import { getI18n } from "@/i18n/server";
import { getSection } from "@/lib/content";
import { formatSum } from "@/lib/format";
import { BookButton } from "./BookButton";
import { SectionTitle } from "./SectionTitle";

export async function PrivateEvents() {
  const { locale, t } = getI18n();
  const privateEvents = await getSection("private");
  return (
    <section id="private" className="deco scroll-mt-16 bg-velvet/55 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          title={t("Частные вечера")}
          lead={t(
            "Отдадим вам столик у окна, половину зала или весь Nocturne вместе со сценой.",
          )}
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-xl bg-brass/40 sm:grid-cols-2">
          {privateEvents.map((item) => (
            <li key={item.title} className="flex flex-col bg-stage p-8">
              <h3 className="text-3xl">{t(item.title)}</h3>
              <p className="mt-3 text-haze">{t(item.text)}</p>
              <p className="mt-4 mb-6 font-semibold text-brass">
                {t(item.guests)} ·{" "}
                {t("от {price}", { price: formatSum(item.fromSum, locale) })}
              </p>
              <BookButton
                note={t("Частное мероприятие: {name}", {
                  name: t(item.title).toLowerCase(),
                })}
                label={t("Обсудить вечер")}
                className="mt-auto self-start"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
