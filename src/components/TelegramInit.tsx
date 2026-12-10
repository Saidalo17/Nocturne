"use client";

import Script from "next/script";

/** Подключает Telegram и разворачивает мини-приложение на весь экран. */
export function TelegramInit() {
  return (
    <Script
      src="https://telegram.org/js/telegram-web-app.js"
      onReady={() => {
        window.Telegram?.WebApp.ready();
        window.Telegram?.WebApp.expand();
        // Кнопка бота «Забронировать» открывает сразу нужный раздел. Якорь в
        // адресе не годится: после # Telegram передаёт свои данные.
        const to = new URLSearchParams(window.location.search).get("to");
        if (to) document.getElementById(to)?.scrollIntoView();
      }}
    />
  );
}
