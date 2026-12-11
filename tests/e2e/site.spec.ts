import { expect, test, type Page } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  // Пропускаем заставку при входе.
  await page.addInitScript(() => {
    sessionStorage.setItem("nocturne:entered", "1");
  });
});

test("главная показывает разделы без ошибок", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  for (const id of ["about", "events", "menu", "booking", "feedback"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  expect(errors).toEqual([]);
});

for (const path of ["/", "/menu", "/tg"]) {
  test(`${path} на телефоне не прокручивается вбок`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("ассистент отвечает на приветствие", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Задать вопрос" }).click();
  const chat = page.getByRole("dialog", { name: "Ассистент Nocturne" });
  await chat.getByLabel("Ваш вопрос").fill("Привет");
  await chat.getByRole("button", { name: "Спросить" }).click();

  await expect(chat.locator("[aria-live] p").nth(2)).toHaveText(
    /Рады видеть вас|Добро пожаловать|Музыканты настраиваются/,
  );
});

test("в чате есть частые вопросы с ответами", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Задать вопрос" }).click();
  const chat = page.getByRole("dialog", { name: "Ассистент Nocturne" });
  await chat.getByRole("button", { name: "Сколько стоит вход?" }).click();

  await expect(chat.getByText(/Цена зависит от вечера/)).toBeVisible();
});

test("переписка сохраняется после перезагрузки", async ({ page }) => {
  await page.goto("/");
  const open = () =>
    page.getByRole("button", { name: "Задать вопрос" }).click();
  const chat = page.getByRole("dialog", { name: "Ассистент Nocturne" });
  await open();
  await chat.getByLabel("Ваш вопрос").fill("Сколько стоит тирамису?");
  await chat.getByRole("button", { name: "Спросить" }).click();
  await expect(chat.getByText(/Тирамису: 60\s000\sсум/)).toBeVisible();

  await page.goto("/menu");
  await open();
  await expect(chat.getByText(/Тирамису: 60\s000\sсум/)).toBeVisible();

  await chat.getByRole("button", { name: "Очистить" }).click();
  await expect(chat.getByText(/Тирамису: 60\s000\sсум/)).toBeHidden();
});

test("прокрутка в открытом чате не двигает сайт", async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 600 });
  await page.goto("/");
  await page.getByRole("button", { name: "Задать вопрос" }).click();
  const chat = page.getByRole("dialog", { name: "Ассистент Nocturne" });
  const messages = chat.locator("[aria-live]");
  await messages.hover();
  await page.mouse.wheel(0, 800);
  await page.waitForTimeout(700);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);

  // После закрытия чата сайт снова прокручивается.
  await page.getByRole("button", { name: "Закрыть чат" }).click();
  await page.mouse.move(300, 300);
  await page.mouse.wheel(0, 800);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(0);
});

test("у концерта есть своя страница с заполненной бронью", async ({ page }) => {
  await page.goto("/");
  const first = page.locator("#events h3 a").first();
  const title = await first.innerText();
  await first.click();

  await expect(page).toHaveURL(/\/events\/\d+$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
  await expect(page.locator("#booking").getByLabel("Комментарий")).toHaveValue(
    new RegExp(title),
  );
});

test("поисковики получают описание ресторана и карту сайта", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const data = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  expect(JSON.parse(data ?? "{}").name).toBe("Nocturne");
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  await expect(page.getByText(/демонстрационный проект/)).toBeVisible();

  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
  expect(await (await request.get("/sitemap.xml")).text()).toContain("/menu");
});

test("на первом экране играет видео", async ({ page }) => {
  await page.goto("/");
  const video = page.locator("main video").first();

  await expect
    .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(0);
});

test("несуществующий концерт отдаёт 404", async ({ page }) => {
  const response = await page.goto("/events/999999");
  expect(response?.status()).toBe(404);
});

// База между запусками не очищается, поэтому дата каждый раз новая.
const bookingDate = new Date(
  Date.UTC(2030, 0, 1) + Math.floor(Math.random() * 20_000) * 86_400_000,
)
  .toISOString()
  .slice(0, 10);

async function fillBooking(page: Page) {
  await page.goto("/");
  const booking = page.locator("#booking");
  // Ждём, пока страница оживёт: до этого введённое в форму пропадает.
  const probe = booking.getByRole("button", { name: /^Стол 4,/ });
  await expect(async () => {
    await probe.click();
    await expect(probe).toHaveAttribute("aria-pressed", "true", {
      timeout: 500,
    });
  }).toPass();
  await booking.getByLabel("Дата").fill(bookingDate);
  await booking.getByLabel("Имя").fill("E2E бронь");
  await booking.getByLabel("Телефон").fill("+998901112233");
  return booking;
}

test("бронь столика отправляется, и стол становится занят", async ({
  page,
}) => {
  const booking = await fillBooking(page);
  await booking.getByRole("button", { name: /^Стол 3,/ }).click();
  await booking.getByRole("button", { name: "Забронировать" }).click();
  await expect(booking.getByRole("status")).toContainText("заявка принята");

  const again = await fillBooking(page);
  await expect(again.getByRole("button", { name: /^Стол 3,/ })).toBeDisabled();
  // Через час стол всё ещё занят, а соседний свободен.
  await again.getByLabel("Время").selectOption("21:00");
  await expect(again.getByRole("button", { name: /^Стол 3,/ })).toBeDisabled();
  await expect(again.getByRole("button", { name: /^Стол 4,/ })).toBeEnabled();
});

test("сервер не даёт забронировать один стол дважды", async ({ request }) => {
  const data = {
    kind: "BOOKING",
    name: "E2E гонка",
    phone: "+998901112233",
    date: bookingDate,
    time: "18:00",
    guests: 2,
    table: 1,
  };
  const send = () =>
    request.post("/api/requests", {
      data,
      headers: { "x-forwarded-for": "e2e-race" },
    });
  const statuses = (await Promise.all([send(), send()])).map((r) => r.status());

  expect(statuses.sort()).toEqual([200, 409]);
});

test("кнопка включает и выключает песню", async ({ page }) => {
  await page.goto("/");
  const song = page.waitForResponse(/spill-your-time\.mp3/);
  await page.getByRole("button", { name: "Включить музыку" }).click();
  expect((await song).ok()).toBe(true);

  // Надпись меняется, только когда звук действительно пошёл.
  const stop = page.getByRole("button", { name: "Выключить музыку" });
  await expect(stop).toBeVisible();
  await stop.click();
  await expect(
    page.getByRole("button", { name: "Включить музыку" }),
  ).toBeVisible();
  await expect(page.locator('iframe[src*="spotify"]')).toHaveCount(0);
});
