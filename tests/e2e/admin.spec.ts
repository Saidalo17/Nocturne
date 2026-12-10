import { expect, test, type Page } from "@playwright/test";
import { testPassword } from "../../playwright.config";

async function login(page: Page) {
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
