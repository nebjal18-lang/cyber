import catalogue from "./catalog.json";
import type { Language } from "./i18n";
type CatalogEntry = (typeof catalogue)[number] & { partners?: string[] };
export function getProducts(language: Language) {
  return (catalogue as CatalogEntry[]).map(({ fr, en, partners, ...product }) => ({
    ...product,
    partners: partners ?? [],
    ...(language === "en" ? en : fr),
  }));
}
export type Product = ReturnType<typeof getProducts>[number];
