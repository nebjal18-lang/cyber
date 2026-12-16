import partnerData from "./partners.json";
import { ArrowUpRight } from "lucide-react";
import type { Language } from "./i18n";

// Partenaires affichés sur le site. Une entrée n'est ajoutée qu'avec une
// preuve du partenariat et une formulation validée par le propriétaire.
// Une fiche du catalogue les cite par identifiant dans son champ `partners`.
export type Partner = {
  id: string;
  name: string;
  url: string;
  fr: { mention: string; description: string };
  en: { mention: string; description: string };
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

export function PartnersSection({ language }: { language: Language }) {
  if (!partners.length) return null;
  const en = language === "en";
  return (
    <section id="partenaires" className="section partners">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{en ? "Our partners" : "Nos partenaires"}</span>
          <h2>
            {en
              ? "Recognized partners for your cybersecurity."
              : "Des partenaires reconnus pour votre cybersécurité."}
          </h2>
        </div>
        <p>
          {en
            ? "We combine software from a specialist vendor with managed security services, coordinated by ALYAD-DEVELOPPEMENT as your single business contact."
            : "Nous associons les logiciels d’un éditeur spécialisé et des services de sécurité managés, coordonnés par ALYAD-DEVELOPPEMENT, votre interlocuteur commercial unique."}
        </p>
      </div>
      <ul className="partners-grid">
        {partners.map((partner) => (
          <li key={partner.id}>
            <h3>{partner.name}</h3>
            <p>{partner[language].description}</p>
            <a href={partner.url} target="_blank" rel="noopener noreferrer">
              {en ? `Visit ${partner.name}` : `Découvrir ${partner.name}`}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
