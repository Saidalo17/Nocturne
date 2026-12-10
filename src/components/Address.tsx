import { contacts } from "@/data/demo";
import { formatPhone } from "@/lib/format";

const mapUrl = `https://yandex.uz/maps/?text=${encodeURIComponent(contacts.address)}`;

export function Address() {
  return (
    <section id="address" className="scroll-mt-16 bg-brass py-24 text-stage">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-5xl md:text-6xl">Адрес</h2>
        <address className="mt-8 not-italic">
          <p className="max-w-3xl font-display text-3xl md:text-5xl">
            {contacts.address}
          </p>
          <p className="mt-6 text-lg font-semibold">{contacts.hours}</p>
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
          Открыть на карте
        </a>
      </div>
    </section>
  );
}
