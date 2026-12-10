import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("nocturne:entered", "1");
  });
});

test("переключатель меняет язык сайта и запоминает его", async ({ page }) => {
  await page.goto("/");
  const header = page.getByRole("banner");

  await header.getByRole("button", { name: "en" }).click();
  await expect(
    page.getByRole("heading", { name: "Table booking" }),
  ).toBeAttached();

  await page.goto("/menu");
  await expect(
    page.getByRole("heading", { level: 1, name: "Menu" }),
  ).toBeVisible();

  await header.getByRole("button", { name: "uz" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Menyu" }),
  ).toBeVisible();
});

test("ссылка с ?lang= открывает нужный язык", async ({ page }) => {
  await page.goto("/tg?lang=uz");
  await expect(
    page.getByRole("heading", { name: "Stol band qilish" }),
  ).toBeAttached();
});

test("мини-приложение показывает весь сайт и открывает бронь", async ({
  page,
}) => {
  await page.goto("/tg?to=booking");
  for (const id of ["about", "events", "menu", "atmosphere", "address"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  await expect(page.locator("#booking")).toBeInViewport();
});

test("в футере есть переход в Telegram-бота", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("contentinfo").getByRole("link", { name: "Открыть бота" }),
  ).toHaveAttribute("href", "https://t.me/NocturneJazzBar_bot");
});

for (const lang of ["uz", "en"]) {
  test(`на языке ${lang} телефон не прокручивается вбок`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    for (const path of ["/", "/menu", "/tg"]) {
      await page.goto(`${path}?lang=${lang}`);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
}
