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
