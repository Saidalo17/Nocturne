"use client";

import { useState, type FormEvent } from "react";
import { formatPhone } from "@/lib/format";
import { sendRequest } from "@/lib/send-request";
import { SectionTitle } from "./SectionTitle";

export function Feedback() {
  const [phone, setPhone] = useState("+998");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setSending(true);
    const problem = await sendRequest({ ...data, kind: "FEEDBACK" });
    setSending(false);
    setError(problem);
    setSent(!problem);
  }

  return (
    <section id="feedback" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-2xl px-5">
        <SectionTitle
          title="Напишите нам"
          lead="Отзыв, вопрос или пожелание к программе."
        />
        {sent ? (
          <p role="status" className="mt-10 text-center text-xl text-brass">
            Спасибо! Сообщение получено.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 grid gap-4">
            <label className="block">
              <span className="mb-1 block">Ваше имя</span>
              <input name="name" required maxLength={60} className="field" />
            </label>
            <label className="block">
              <span className="mb-1 block">Телефон для ответа</span>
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
                name="text"
                rows={4}
                required
                maxLength={1000}
                className="field"
              />
            </label>
            <button
              type="submit"
              disabled={sending}
              className="rounded-full bg-brass px-8 py-3 font-semibold text-night disabled:opacity-60"
            >
              {sending ? "Отправляем…" : "Отправить"}
            </button>
            <p role="alert" className="min-h-6 text-brass">
              {error}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
