"use client";

import { useI18n } from "@/i18n/client";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";

type Message = { id: number; from: "guest" | "bot"; text: string };

const greeting = "Здравствуйте! Подскажу по меню, афише, адресу и брони.";

async function requestReply(message: string): Promise<string> {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message }),
    });
    const data = await response.json();
    return data.reply ?? data.error;
  } catch {
    return "Нет связи с сервером. Проверьте интернет и повторите.";
  }
}

type Question = { question: string; answer: string };

export function Assistant({ faq }: { faq: Question[] }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: "bot", text: greeting },
  ]);
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, open, waiting]);

  // Пока чат открыт, страница под ним не прокручивается: колесо и палец
  // двигают только переписку.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [open]);

  /** Готовый ответ на частый вопрос показывается сразу, без сервера. */
  function askCommon(item: Question) {
    setMessages((list) => [
      ...list,
      { id: list.length, from: "guest", text: t(item.question) },
      { id: list.length + 1, from: "bot", text: t(item.answer) },
    ]);
  }

  const started = messages.length > 1;
  const questions = (
    <div
      role="group"
      aria-label={t("Частые вопросы")}
      className={
        started
          ? "flex shrink-0 gap-2 overflow-x-auto overscroll-contain px-3 pt-2"
          : "flex flex-col items-start gap-2 pt-2"
      }
    >
      {faq.map((item) => (
        <button
          key={item.question}
          type="button"
          disabled={waiting}
          onClick={() => askCommon(item)}
          className={`rounded-2xl border border-velvet/50 px-3 py-1.5 text-left text-sm text-velvet transition-colors hover:bg-velvet hover:text-paper ${
            started ? "shrink-0 whitespace-nowrap" : ""
          }`}
        >
          {t(item.question)}
        </button>
      ))}
    </div>
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || waiting) return;
    const add = (from: Message["from"], value: string) =>
      setMessages((list) => [...list, { id: list.length, from, text: value }]);
    add("guest", text);
    setDraft("");
    setWaiting(true);
    add("bot", await requestReply(text));
    setWaiting(false);
  }

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={t("Ассистент Nocturne")}
            onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
            className="flex h-[min(28rem,70svh)] w-[min(22rem,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl bg-paper text-night shadow-2xl"
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 20 }}
          >
            <p className="bg-velvet px-4 py-3 font-display text-lg text-paper">
              {t("Ассистент Nocturne")}
            </p>
            <div
              ref={listRef}
              aria-live="polite"
              className="flex-1 space-y-2 overflow-y-auto overscroll-contain p-4"
            >
              {messages.map((message) => (
                <p
                  key={message.id}
                  className={
                    message.from === "bot"
                      ? "mr-8 rounded-2xl rounded-bl-sm bg-night/10 px-3 py-2"
                      : "ml-8 rounded-2xl rounded-br-sm bg-night px-3 py-2 text-paper"
                  }
                >
                  {message.from === "bot" ? t(message.text) : message.text}
                </p>
              ))}
              {waiting && (
                <p className="mr-8 animate-pulse rounded-2xl rounded-bl-sm bg-night/10 px-3 py-2">
                  {t("Печатает…")}
                </p>
              )}
              {!started && questions}
            </div>
            {started && questions}
            <form onSubmit={handleSubmit} className="flex gap-2 p-3">
              <input
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                maxLength={500}
                aria-label={t("Ваш вопрос")}
                placeholder={t("Ваш вопрос")}
                className="min-w-0 flex-1 rounded-full border border-night/30 bg-white px-4 py-2"
              />
              <button
                type="submit"
                disabled={waiting}
                className="rounded-full bg-night px-4 py-2 font-semibold text-paper"
              >
                {t("Спросить")}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={t(open ? "Закрыть чат" : "Задать вопрос")}
        title={t(open ? "Закрыть чат" : "Задать вопрос")}
        className="relative size-20 overflow-hidden rounded-full border-2 border-brass shadow-xl"
        whileHover={{ scale: 1.08, rotate: -6 }}
        whileTap={{ scale: 0.94 }}
      >
        <Image
          src="/saxophone.jpg"
          alt=""
          fill
          sizes="80px"
          className="object-cover"
        />
        {open && (
          <span
            aria-hidden="true"
            className="absolute inset-0 grid place-items-center bg-night/70 text-4xl text-paper"
          >
            ×
          </span>
        )}
      </motion.button>
    </div>
  );
}
