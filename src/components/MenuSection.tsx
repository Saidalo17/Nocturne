import { getMenuItems } from "@/lib/content";
import { MenuBrowser } from "./MenuBrowser";

/** Полное меню с фотографиями. Фон разделов чередуется, как на главной. */
export async function MenuSection() {
  return <MenuBrowser items={await getMenuItems()} />;
}
