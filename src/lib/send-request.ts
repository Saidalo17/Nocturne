// Отправка заявки из браузера.

declare global {
  interface Window {
    Telegram?: {
      WebApp: { initData: string; ready(): void; expand(): void };
    };
  }
}

/** Пустая строка при успехе, иначе текст ошибки для гостя. */
export async function sendRequest(data: object): Promise<string> {
  try {
    const initData = window.Telegram?.WebApp.initData;
    const response = await fetch("/api/requests", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(initData && { "x-telegram-init-data": initData }),
      },
      body: JSON.stringify(data),
    });
    if (response.ok) return "";
    return (await response.json()).error ?? "Не получилось отправить.";
  } catch {
    return "Нет связи с сервером. Проверьте интернет и повторите.";
  }
}
