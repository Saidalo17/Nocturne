import { describe, expect, it } from "vitest";
import { jsonLd, restaurantData } from "@/lib/structured-data";

const contacts = { address: "Ташкент", phone: "+998901234567" };

describe("данные для поисковиков", () => {
  it("не публикуют демонстрационные адрес и телефон", () => {
    const data = restaurantData(contacts, []);

    expect(data).not.toHaveProperty("telephone");
    expect(data).not.toHaveProperty("address");
  });

  it("публикуют настоящие", () => {
    expect(restaurantData({ ...contacts, demo: false }, [])).toMatchObject({
      telephone: "+998901234567",
    });
  });

  it("не дают тексту закрыть тег script", () => {
    expect(jsonLd({ name: "</script>" })).not.toContain("</script>");
  });
});
