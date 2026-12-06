import en from "@/locales/en.json";
import ar from "@/locales/ar.json";
import bn from "@/locales/bn.json";
import da from "@/locales/da.json";
import de from "@/locales/de.json";
import es from "@/locales/es.json";
import fi from "@/locales/fi.json";
import fr from "@/locales/fr.json";
import he from "@/locales/he.json";
import hi from "@/locales/hi.json";
import hu from "@/locales/hu.json";
import id from "@/locales/id.json";
import it from "@/locales/it.json";
import ja from "@/locales/ja.json";
import ko from "@/locales/ko.json";
import nb from "@/locales/nb.json";
import nl from "@/locales/nl.json";
import pl from "@/locales/pl.json";
import ptBR from "@/locales/pt-BR.json";
import ru from "@/locales/ru.json";
import sv from "@/locales/sv.json";
import ta from "@/locales/ta.json";
import th from "@/locales/th.json";
import tr from "@/locales/tr.json";
import uk from "@/locales/uk.json";
import ur from "@/locales/ur.json";
import vi from "@/locales/vi.json";
import zhHans from "@/locales/zh-Hans.json";
import zhHant from "@/locales/zh-Hant.json";

export type MessageKey = keyof typeof en;
type Messages = Partial<Record<MessageKey, string>>;

export const SOURCE_LOCALE = "en";

const catalogs: Record<string, Messages> = {
  en, ar, bn, da, de, es, fi, fr, he, hi, hu, id, it, ja, ko, nb, nl, pl,
  "pt-BR": ptBR, ru, sv, ta, th, tr, uk, ur, vi,
  "zh-Hans": zhHans,
  "zh-Hant": zhHant,
};

export const LOCALES = Object.keys(catalogs);

const RTL_LOCALES = new Set(["ar", "he", "ur"]);

export function getDirection(locale: string): "ltr" | "rtl" {
  return RTL_LOCALES.has(locale) ? "rtl" : "ltr";
}

/** Map one BCP 47 tag (e.g. "pt-PT", "zh-TW", "no") to a supported locale. */
export function matchLocale(tag: string): string | null {
  const parts = tag.trim().split(/[-_]/);
  const lang = parts[0]?.toLowerCase();
  if (!lang) return null;
  if (lang === "zh") {
    const rest = parts.slice(1).map((p) => p.toLowerCase());
    const traditional =
      rest.includes("hant") || rest.some((p) => ["tw", "hk", "mo"].includes(p));
    return traditional ? "zh-Hant" : "zh-Hans";
  }
  if (lang === "pt") return "pt-BR";
  if (lang === "no" || lang === "nn") return "nb";
  if (lang === "iw") return "he";
  return LOCALES.includes(lang) ? lang : null;
}

/** Pick the best supported locale from an Accept-Language header or navigator.languages. Falls back to English. */
export function resolveLocale(
  preferred: string | readonly string[] | null | undefined,
): string {
  const tags = Array.isArray(preferred)
    ? [...preferred]
    : typeof preferred === "string"
      ? preferred
          .split(",")
          .map((part) => {
            const [tag, ...params] = part.trim().split(";");
            const q = params.find((p) => p.trim().startsWith("q="));
            return { tag, q: q ? parseFloat(q.trim().slice(2)) : 1 };
          })
          .filter((entry) => entry.tag && entry.tag !== "*" && entry.q > 0)
          .sort((a, b) => b.q - a.q)
          .map((entry) => entry.tag)
      : [];
  for (const tag of tags) {
    const match = matchLocale(tag);
    if (match) return match;
  }
  return SOURCE_LOCALE;
}

export type Translator = (key: MessageKey) => string;

/** Translator for a locale; missing or empty entries fall back to English. */
export function createTranslator(locale: string): Translator {
  const messages = catalogs[locale] ?? {};
  return (key) => messages[key] || en[key];
}
