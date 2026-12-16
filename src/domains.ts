import {
  ShieldCheck,
  Server,
  Radio,
  Droplets,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import domainData from "./domains.json";
import type { Language } from "./i18n";

// Source unique des domaines d’activité. Pour ajouter un domaine :
// une entrée dans domains.json, une icône ci-dessous, une règle
// `.domain-<id>` dans theme.css et une entrée dans project-options.json.
const domainIcons: Record<string, LucideIcon> = {
  cyber: ShieldCheck,
  datacenter: Server,
  telecom: Radio,
  water: Droplets,
  health: Stethoscope,
};

export type Domain = {
  id: string;
  name: string;
  text: string;
  items: string[];
  action: string;
  headline: string;
  /** Photo du secteur (public/images), ou null : dégradé de couleur. */
  image: string | null;
  imageAlt: string;
  /** Crédit d’une vraie photo ; absent pour les illustrations. */
  credit?: string;
  icon: LucideIcon;
};

export function getDomains(language: Language): Domain[] {
  return domainData.map(({ id, image, fr, en }) => ({
    id,
    image,
    ...(language === "en" ? en : fr),
    icon: domainIcons[id],
  }));
}

export function isDomainId(id: string | null): id is string {
  return domainData.some((domain) => domain.id === id);
}

const countWords: Record<Language, string[]> = {
  fr: ["Zéro", "Un", "Deux", "Trois", "Quatre", "Cinq", "Six", "Sept", "Huit"],
  en: ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"],
};

export function domainCountWord(language: Language) {
  return countWords[language][domainData.length] ?? String(domainData.length);
}
