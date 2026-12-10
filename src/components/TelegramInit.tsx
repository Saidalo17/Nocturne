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
      }}
    />
  );
}
