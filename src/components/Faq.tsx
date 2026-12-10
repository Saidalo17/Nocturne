import { getI18n } from "@/i18n/server";
import { getFaq } from "@/lib/content";

export async function Faq() {
  const { t } = getI18n();
  const faq = await getFaq();

  return (
    <section
      id="faq"
      className="deco mx-auto max-w-4xl scroll-mt-20 px-5 py-24"
    >
      <h2 className="text-5xl md:text-6xl">{t("Частые вопросы")}</h2>
      <div className="mt-10">
        {faq.map((item) => (
          <details
            key={item.question}
            className="group border-b border-brass/50"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-xl font-semibold [&::-webkit-details-marker]:hidden">
              {t(item.question)}
              <span
                aria-hidden="true"
                className="text-3xl text-brass transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="max-w-prose pb-6 text-lg text-haze">
              {t(item.answer)}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
