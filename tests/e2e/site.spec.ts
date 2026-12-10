import { expect, test } from "@playwright/test";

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

test("бронь столика отправляется", async ({ page }) => {
  await page.goto("/");
  const booking = page.locator("#booking");
  await booking.getByLabel("Дата").fill("2030-01-15");
  await booking.getByLabel("Имя").fill("E2E бронь");
  await booking.getByLabel("Телефон").fill("+998901112233");
  await booking.getByRole("button", { name: /^Стол 3/ }).click();
  await booking.getByRole("button", { name: "Забронировать" }).click();

  await expect(booking.getByRole("status")).toContainText("заявка принята");
});
