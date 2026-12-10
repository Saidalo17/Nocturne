"use client";

import { useState, type FormEvent } from "react";
import { contacts } from "@/data/demo";
import { formatPhone, isFullPhone } from "@/lib/format";

export function Booking() {
  const [phone, setPhone] = useState("+998");
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      isFullPhone(phone)
        ? `Отправка заявок ещё не подключена. Позвоните нам: ${formatPhone(contacts.phone)}`
        : "Введите номер полностью: +998 и ещё 9 цифр.",
    );
  }

  return (
    <section id="booking" className="scroll-mt-16 bg-stage py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
        <div>
          <h2 className="text-5xl md:text-6xl">Бронь и отзывы</h2>
          <address className="mt-8 space-y-3 text-lg not-italic">
            <p>{contacts.address}</p>
            <p>{contacts.hours}</p>
            <p>
              <a
                href={`tel:${contacts.phone}`}
                className="text-brass underline"
              >
                {formatPhone(contacts.phone)}
              </a>
            </p>
          </address>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="mb-1 block">Имя</span>
            <input name="name" required maxLength={60} className="field" />
          </label>
          <label className="block">
            <span className="mb-1 block">Телефон</span>
            <input
              name="phone"
              type="tel"
              inputMode="tel"
              required
              value={phone}
              onChange={(e) => setPhone(formatPhone(e.target.value))}
              className="field"
            />
          </label>
          <label className="block">
            <span className="mb-1 block">Сообщение</span>
            <textarea
              name="message"
              required
              rows={4}
              maxLength={1000}
              placeholder="Стол на двоих в пятницу к восьми"
              className="field"
            />
          </label>
          <button
            type="submit"
            className="rounded-full bg-brass px-8 py-3 font-semibold text-night"
          >
            Отправить
          </button>
          <p role="status" className="min-h-6 text-haze">
            {notice}
          </p>
        </form>
      </div>
    </section>
  );
}
