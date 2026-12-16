import partnerData from "./partners.json";
import type { Language } from "./i18n";

// Partenaires affichés sur le site. Une entrée n'est ajoutée qu'avec une
// preuve du partenariat et une formulation validée par le propriétaire.
// Une fiche du catalogue les cite par identifiant dans son champ `partners`.
export type Partner = {
  id: string;
  name: string;
  url: string;
  fr: { mention: string };
  en: { mention: string };
};

const partners = partnerData as Partner[];

export function getPartners(ids: readonly string[]) {
  return ids
    .map((id) => partners.find((partner) => partner.id === id))
    .filter((partner): partner is Partner => partner !== undefined);
}

export function PartnerMentions({
  ids,
  language,
}: {
  ids: readonly string[];
  language: Language;
}) {
  const listed = getPartners(ids);
  if (!listed.length) return null;
  return (
    <ul className="partner-mentions">
      {listed.map((partner) => (
        <li key={partner.id}>
          <a href={partner.url} target="_blank" rel="noopener noreferrer">
            {partner[language].mention}
          </a>
        </li>
      ))}
    </ul>
  );
}
