// Приведение сообщений к единому виду и определение языка.

export type Lang = "RU" | "UZ_LATN" | "UZ_CYRL" | "EN";

export const languageNames: Record<Lang, string> = {
  RU: "Русский",
  UZ_LATN: "O‘zbekcha",
  UZ_CYRL: "Ўзбекча",
  EN: "English",
};

/** Нижний регистр, ё как е, единый апостроф, без знаков препинания. */
export function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/[‘’ʻʼ`´]/g, "'")
    .replace(/[^\p{L}\p{N}']+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

const uzCyrillicWords =
  /(^| )(салом|ассалому|рахмат|раҳмат|хайр|қанча|канча|борми|қаерда|каерда|соат|нечада|яхшимисиз)( |$)/;
const uzLatinWords =
  /(^| )(salom|assalomu|rahmat|xayr|qancha|bormi|qayerda|qachon|soat|nechada|yaxshimisiz|menyu|narxi|joy|kerak|qanday|vaqti|manzil|stol|bor|kirish|chipta|telefon raqam|ichimlik|shirinlik|korporativ|bronsiz|musiqa|limonad|desert|kokteyl|kokteyllar|konsert|nima|ishlaysiz|tug'ilgan)( |$)/;

export function detectLanguage(input: string): Lang {
  const text = normalize(input);
  if (/\p{Script=Cyrillic}/u.test(text)) {
    return /[ўқғҳ]/.test(text) || uzCyrillicWords.test(text) ? "UZ_CYRL" : "RU";
  }
  return /[og]'/.test(text) || uzLatinWords.test(text) ? "UZ_LATN" : "EN";
}
