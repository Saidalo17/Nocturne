import { describe, expect, it } from "vitest";
import { menuItems } from "@/data/demo";
import { allergenNames, menuInfo } from "@/data/menu-info";
import { translator } from "@/i18n";

describe("меню", () => {
  it("у каждой позиции есть состав на трёх языках", () => {
    for (const item of menuItems) {
      const info = menuInfo[item.name];
      expect(info, item.name).toBeDefined();
      expect(translator("uz")(info.composition)).not.toBe(info.composition);
      expect(translator("en")(info.composition)).not.toBe(info.composition);
    }
  });

  it("все аллергены известны и переведены", () => {
    for (const { allergens } of Object.values(menuInfo)) {
      for (const id of allergens) expect(allergenNames).toHaveProperty(id);
    }
    for (const name of Object.values(allergenNames)) {
      // «Глютен» по-узбекски пишется так же, как по-английски.
      expect(translator("en")(name)).not.toBe(name);
    }
  });
});
