import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("nocturne:entered", "1");
  });
});

test("поиск и фильтры сужают меню", async ({ page }) => {
  await page.goto("/menu");
  const search = page.getByRole("searchbox", { name: "Поиск по меню" });
  // Ждём, пока страница оживёт: появится подсветка раздела.
  await expect(page.locator("nav [aria-current]").first()).toBeVisible();
  await search.fill("маскарпоне");

  await expect(page.getByRole("heading", { name: "Тирамису" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Стейк рибай" })).toBeHidden();

  await search.fill("такого нет");
  await expect(page.getByText("Ничего не нашлось")).toBeVisible();

  await search.fill("");
  await page.getByRole("button", { name: "Vegetarian" }).click();
  await expect(
    page.getByRole("heading", { name: "Салат с бурратой" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Стейк рибай" })).toBeHidden();
});

test("блюдо открывается в большом окне с напитком от шефа", async ({
  page,
}) => {
  await page.goto("/menu");
  await page.getByRole("button", { name: "Подробнее: Крем-брюле" }).click();
  const dialog = page.getByRole("dialog", { name: "Крем-брюле" });

  await expect(dialog.getByText("130 г")).toBeVisible();
  await expect(
    dialog.getByRole("link", { name: "Забронировать стол" }),
  ).toBeVisible();

  await dialog.getByRole("button", { name: /French Bloom Le Blanc/ }).click();
  const wine = page.getByRole("dialog", { name: "French Bloom Le Blanc" });
  await expect(wine.getByText("125 мл")).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(wine).toBeHidden();
});

test("на странице есть безалкогольные вина, QR-код и PDF", async ({ page }) => {
  await page.goto("/menu");

  for (const name of ["French Bloom Le Blanc", "Lautus Rosé"]) {
    await expect(page.getByRole("heading", { name })).toBeAttached();
  }
  await expect(page.getByRole("img", { name: "QR-код меню" })).toBeAttached();
  await expect(
    page.getByRole("button", { name: "Скачать меню в PDF" }),
  ).toBeAttached();

  await page.emulateMedia({ media: "print" });
  await expect(page.getByText("Nocturne · Меню")).toBeVisible();
  await expect(page.getByRole("searchbox")).toBeHidden();
});

test("нуарный плейлист включается и выключается", async ({ page }) => {
  // Сам YouTube в тесте не нужен.
  await page.route("**/*youtube*/**", (route) => route.abort());
  await page.goto("/menu");
  await expect(page.locator("nav [aria-current]").first()).toBeVisible();
  const player = page.locator('iframe[title="1940\'s Noir Jazz"]');
  await expect(player).toHaveCount(0);

  await page.getByRole("button", { name: "Включить плейлист" }).click();
  await expect(player).toHaveAttribute("src", /youtube-nocookie/);

  await page.getByRole("button", { name: "Выключить плейлист" }).click();
  await expect(player).toHaveCount(0);
});

test("снимки меню", async ({ page }) => {
  test.skip(!process.env.SHOTS, "нужны только для просмотра глазами");
  const dir = process.env.SHOTS!;
  for (const [name, width] of [
    ["desk", 1366],
    ["phone", 375],
  ] as const) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/menu");
    await page.screenshot({ path: `${dir}/${name}-top.png` });
    await page.locator("#sparkling-zero").scrollIntoViewIfNeeded();
    await page.evaluate(() =>
      document.getElementById("sparkling-zero")!.scrollIntoView({
        behavior: "instant",
      }),
    );
    await page.waitForTimeout(2000);
    await page.screenshot({ path: `${dir}/${name}-wine.png` });
    await page
      .getByRole("button", { name: "Подробнее: French Bloom Le Blanc" })
      .click();
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${dir}/${name}-view.png` });
  }
});
