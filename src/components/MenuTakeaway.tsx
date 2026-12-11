import { toDataURL } from "qrcode";
import { getI18n } from "@/i18n/server";
import { SITE_URL } from "@/lib/site";
import { PrintButton } from "./PrintButton";

/** QR-код на меню и сохранение меню в PDF через печать браузера. */
export async function MenuTakeaway() {
  const { t } = getI18n();
  const qr = await toDataURL(`${SITE_URL}/menu`, { width: 512, margin: 2 });

  return (
    <section className="deco py-16 text-center">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-5">
        <h2 className="text-4xl">{t("Меню с собой")}</h2>
        <p className="text-haze">
          {t("Наведите камеру телефона на код, чтобы открыть меню.")}
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={qr}
          alt={t("QR-код меню")}
          width={192}
          height={192}
          className="rounded-lg"
        />
        <div className="flex flex-wrap justify-center gap-3">
          <PrintButton label={t("Скачать меню в PDF")} />
          <a
            href={qr}
            download="nocturne-menu-qr.png"
            className="rounded-full border border-brass px-6 py-3 font-semibold"
          >
            {t("Скачать QR-код")}
          </a>
        </div>
        <p className="text-sm text-haze">
          {t("В окне печати выберите «Сохранить как PDF».")}
        </p>
      </div>
    </section>
  );
}
