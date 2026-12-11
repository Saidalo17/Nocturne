"use client";

import { tagNames } from "@/data/menu-extras";
import { useI18n } from "@/i18n/client";

/** Метки блюда: Chef's Choice, Signature и другие. */
export function MenuTags({ tags }: { tags?: string[] }) {
  const { t } = useI18n();
  if (!tags?.length) return null;
  return (
    <ul className="flex flex-wrap justify-center gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-copper px-3 py-0.5 text-xs font-semibold tracking-wide text-paper uppercase"
        >
          {t(tagNames[tag] ?? tag)}
        </li>
      ))}
    </ul>
  );
}
