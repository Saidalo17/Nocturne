import { expect, test, type Page } from "@playwright/test";
import { testPassword } from "../../playwright.config";

async function login(page: Page) {
  // Каждый тест входит «со своего адреса», иначе сработает защита от подбора.
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `e2e-${Math.random()}` });
  await page.goto("/admin/login");
  await page.getByLabel("Пароль").fill(testPassword);
  await page.getByRole("button", { name: "Войти" }).click();
  await expect(page).toHaveURL(/\/admin$/);
}

test("без входа админка закрыта", async ({ page }) => {
  for (const path of ["/admin", "/admin/knowledge-base", "/admin/feedback"]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/admin\/login$/);
  }
  await page.getByLabel("Пароль").fill("wrong-password");
  await page.getByRole("button", { name: "Войти" }).click();
  await expect(page.getByText("Неверный пароль.")).toBeVisible();
});

test("запись в базе знаний: создать, найти, изменить, удалить", async ({
  page,
}) => {
  const question = `Проверочный вопрос ${Date.now()}`;
  await login(page);

  await page.goto("/admin/knowledge-base/new");
  await page.getByLabel("Основной вопрос").fill(question);
  await page.getByLabel(/^Ответ \(/).fill("Проверочный ответ");
  await page.getByRole("button", { name: "Добавить" }).click();
  await expect(page).toHaveURL(/\/admin\/knowledge-base$/);

  await page.getByLabel("Проверка поиска").fill(question);
  await page.getByRole("button", { name: "Проверить" }).click();
  const result = page.getByRole("status");
  await expect(result).toContainText("Совпал основной вопрос.");
  await expect(result).toContainText("Проверочный ответ");

  await result.getByRole("link", { name: question }).click();
  await page.getByLabel(/^Ответ \(/).fill("Новый ответ");
  await page.getByRole("button", { name: "Сохранить" }).click();
  await expect(page.getByText("Сохранено.")).toBeVisible();

  await page.getByText("Удалить", { exact: true }).click();
  await page.getByRole("button", { name: /Да, удалить/ }).click();
  await expect(page).toHaveURL(/\/admin\/knowledge-base$/);
  await expect(page.getByRole("link", { name: question })).toHaveCount(0);
});

test("сообщение с сайта появляется в админке", async ({ page }) => {
  const name = `E2E ${Date.now()}`;
  await page.addInitScript(() => {
    sessionStorage.setItem("nocturne:entered", "1");
  });
  await page.goto("/");
  const form = page.locator("#feedback");
  await form.getByLabel("Ваше имя").fill(name);
  await form.getByLabel("Телефон для ответа").fill("+998901112233");
  await form.getByLabel("Сообщение").fill("Отличный вечер");
  await form.getByRole("button", { name: "Отправить" }).click();
  await expect(form.getByRole("status")).toContainText("Сообщение получено");

  await login(page);
  await page.goto("/admin/feedback");
  const item = page.getByRole("listitem").filter({ hasText: name });
  await expect(item).toContainText("Отличный вечер");
  await expect(item).toContainText("+998 90 111-22-33");

  await item.getByText("Удалить", { exact: true }).click();
  await item.getByRole("button", { name: /Да, удалить/ }).click();
  await expect(item).toHaveCount(0);
});

test("отмена брони освобождает стол", async ({ page, request }) => {
  const name = `E2E отмена ${Date.now()}`;
  const date = new Date(
    Date.UTC(2090, 0, 1) + Math.floor(Math.random() * 3000) * 86_400_000,
  )
    .toISOString()
    .slice(0, 10);
  const busy = async () => {
    const response = await request.get(
      `/api/availability?date=${date}&time=20:00`,
    );
    return (await response.json()).busy;
  };
  const sent = await request.post("/api/requests", {
    headers: { "x-forwarded-for": "e2e-cancel" },
    data: {
      kind: "BOOKING",
      name,
      phone: "+998901112233",
      date,
      time: "20:00",
      guests: 2,
      table: 2,
    },
  });
  expect(sent.status()).toBe(200);
  expect(await busy()).toEqual([2]);

  await login(page);
  await page.goto("/admin/feedback");
  const item = page.getByRole("listitem").filter({ hasText: name });
  await item.getByRole("button", { name: "Подтвердить" }).click();
  await expect(item).toContainText("Бронь подтверждена");
  await item.getByRole("button", { name: "Отменить бронь" }).click();
  await expect(item).toContainText("стол свободен");

  expect(await busy()).toEqual([]);
});

test("концерт с загруженным фото появляется на сайте", async ({ page }) => {
  const title = `E2E концерт ${Date.now()}`;
  await login(page);
  await page.goto("/admin/content");
  const row = page
    .locator("details")
    .filter({ hasText: "＋ Добавить концерт" });
  await row.getByText("＋ Добавить концерт").click();
  await row.getByLabel("Название").fill(title);
  await row.getByLabel("Дата и время (Ташкент)").fill("2031-05-20T20:00");
  await row.getByLabel("Описание", { exact: true }).fill("Проверка загрузки");
  await row
    .getByLabel(/Загрузить новое фото/)
    .setInputFiles("public/logo/avatar.png");
  await row.getByRole("button", { name: "Добавить" }).click();
  await expect(row.getByText("Сохранено.")).toBeVisible();

  await page.addInitScript(() => {
    sessionStorage.setItem("nocturne:entered", "1");
  });
  // Главная обновляется после сохранения, но не мгновенно.
  await expect(async () => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: title })).toBeVisible({
      timeout: 2000,
    });
  }).toPass();
  await page.getByRole("link", { name: title }).click();

  const photo = page.getByRole("img", { name: title });
  await expect(photo).toHaveAttribute("src", /api%2Fimages/);
  await expect
    .poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);

  await page.goto("/admin/content");
  const created = page.locator("details").filter({ hasText: title });
  await created.locator("summary").first().click();
  await created.getByText("Удалить", { exact: true }).click();
  await created.getByRole("button", { name: /Да, удалить/ }).click();
  await expect(created).toHaveCount(0);
});

test("раздел сайта сохраняется из админки", async ({ page }) => {
  await login(page);
  await page.goto("/admin/sections");
  const section = page.locator("details").filter({ hasText: "Плейлист" });
  await section.getByText("Плейлист", { exact: true }).click();
  await section.getByRole("button", { name: "Сохранить раздел" }).click();

  await expect(section.getByText("Сохранено.")).toBeVisible();
});
