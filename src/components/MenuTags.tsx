"use client";

import { tagNames } from "@/data/menu-extras";
import { useI18n } from "@/i18n/client";

/** Метки блюда: Chef's Choice, Signature и другие. */
export function MenuTags({ tags }: { tags?: string[] }) {
  const { t } = useI18n();
  if (!tags?.length) return null;
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1">
      {tags.map((tag) => (
        <li
          key={tag}
          className="text-xs font-semibold tracking-[0.2em] text-copper uppercase"
        >
          {t(tagNames[tag] ?? tag)}
        </li>
      ))}
    </ul>
  );
}
