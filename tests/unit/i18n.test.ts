import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createTranslator, LOCALES, resolveLocale } from "@/lib/i18n";

const TARGETS = "ar bn da de es fi fr he hi hu id it ja ko nb nl pl pt-BR ru sv ta th tr uk ur vi zh-Hans zh-Hant".split(" ");

describe("i18n", () => {
  it("ships en.json plus all 28 target locales", () => {
    const files = readdirSync(join(process.cwd(), "locales")).map((f) => f.replace(".json", ""));
    expect(files.sort()).toEqual(["en", ...TARGETS].sort());
    expect([...LOCALES].sort()).toEqual(["en", ...TARGETS].sort());
  });


  it("resolves Accept-Language with q-values and fallbacks", () => {
    expect(resolveLocale(null)).toBe("en");
    expect(resolveLocale("xx-YY")).toBe("en");
    expect(resolveLocale("de-DE,de;q=0.9,en;q=0.8")).toBe("de");
    expect(resolveLocale("en;q=0.5,fr;q=0.9")).toBe("fr");
    expect(resolveLocale("pt-PT")).toBe("pt-BR");
    expect(resolveLocale("zh-TW")).toBe("zh-Hant");
    expect(resolveLocale("zh-CN")).toBe("zh-Hans");
    expect(resolveLocale("no")).toBe("nb");
    expect(resolveLocale(["xx", "ja-JP"])).toBe("ja");
  });

  it("falls back to English for unknown locales", () => {
    expect(createTranslator("xx")("nav.apps")).toBe("APPS");
  });
});
