import { getI18n } from "@/i18n/server";
import { getContacts } from "@/lib/content";
import { formatPhone } from "@/lib/format";

export async function Address() {
  const { t } = getI18n();
  const contacts = await getContacts();
  const query = encodeURIComponent(contacts.address);
  const mapUrl = `https://yandex.uz/maps/?text=${query}`;
  const widgetUrl = `https://yandex.uz/map-widget/v1/?text=${query}&z=16`;

  return (
    <section id="address" className="scroll-mt-16 bg-brass py-24 text-stage">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2">
        <div>
          <h2 className="text-5xl md:text-6xl">{t("Адрес и контакты")}</h2>
          <address className="mt-8 not-italic">
            <p className="font-display text-3xl md:text-4xl">
              {t(contacts.address)}
            </p>
            <p className="mt-6 text-lg font-semibold">{t(contacts.hours)}</p>
            <p className="mt-2 text-lg font-semibold">
              <a href={`tel:${contacts.phone}`} className="underline">
                {formatPhone(contacts.phone)}
              </a>
            </p>
          </address>
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block rounded-full bg-stage px-7 py-3 font-semibold text-paper"
          >
            {t("Открыть на карте")}
          </a>
        </div>
        <iframe
          src={widgetUrl}
          title={t("Nocturne на карте")}
          loading="lazy"
          className="aspect-4/3 w-full rounded-xl border-4 border-stage"
        />
      </div>
    </section>
  );
}
