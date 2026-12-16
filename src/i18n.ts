import english from "./locales/en.json";
import type { SitePage } from "./routing";
import { currentUrl } from "./routing";
import { pageHead, renderHead } from "./seo";
export type Language = "fr" | "en";
export function readLanguage(): Language {
  return currentUrl().searchParams.get("lang") === "en" ? "en" : "fr";
}
export function translator(language: Language) {
  return (source: string): string =>
    language === "en"
      ? ((english as Record<string, string>)[
          source.replace(/\s+/g, " ").trim()
        ] ?? source)
      : source;
}

/** Met à jour le <head> du navigateur : mêmes balises qu’au pré-rendu. */
export function updateMetadata(
  language: Language,
  page: SitePage = "home",
  category = "",
) {
  document.documentElement.lang = language;
  const template = document.createElement("template");
  template.innerHTML = renderHead(pageHead(language, page, category));
  document.head
    .querySelectorAll("[data-seo], title")
    .forEach((node) => node.remove());
  document.head.append(template.content);
}
