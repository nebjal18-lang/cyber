import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  LayoutGrid,
  Plus,
  Search,
  X,
} from "lucide-react";
import type { Product } from "./catalog";
import { getDomains } from "./domains";
import { translator, type Language } from "./i18n";
import { PartnerMentions } from "./partners";
import { localLink } from "./routing";
import { solutionIcon } from "./solutionIcons";

const ALL = "toutes";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/**
 * Page Solutions : choix du domaine (tuiles illustrées), recherche,
 * présentation du domaine actif et fiches.
 */
export function SolutionsCatalog({
  language,
  products,
  filter,
  onFilter,
  onGuide,
  onRequest,
}: {
  language: Language;
  products: Product[];
  filter: string;
  onFilter: (id: string) => void;
  onGuide: (id: string) => void;
  onRequest: (id: string) => void;
}) {
  const t = translator(language);
  const domains = getDomains(language);
  const [query, setQuery] = useState("");
  const active = domains.find((domain) => domain.id === filter);
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const visible = products.filter((product) => {
    if (filter !== ALL && product.category !== filter) return false;
    if (!terms.length) return true;
    const haystack = normalize(
      [product.name, product.label, product.text, ...product.tags].join(" "),
    );
    return terms.every((term) => haystack.includes(term));
  });
  const countText = (count: number) =>
    (count > 1
      ? t("{count} solutions")
      : t("{count} solution")
    ).replace("{count}", String(count));

  const card = (p: Product) => {
    const Icon = solutionIcon(p.id);
    return (
      <article className={`product domain-${p.category}`} key={p.id}>
        <div className="product-media">
          {p.image ? (
            <img
              src={p.image}
              alt=""
              width="720"
              height="405"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <Icon size={44} strokeWidth={1.4} aria-hidden="true" />
          )}
          <span className="product-badge">
            {domains.find((d) => d.id === p.category)?.name}
          </span>
        </div>
        <div className="product-body">
          <span className="product-label">{p.label}</span>
          <h3>{p.name}</h3>
          <p>{p.text}</p>
          <div className="tags">
            {p.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <PartnerMentions ids={p.partners} language={language} />
          <a className="detail-link" href="#guide" onClick={() => onGuide(p.id)}>
            {t("Découvrir en détail")}
            <ArrowRight size={15} />
          </a>
          <details>
            <summary>
              {t("Est-ce adapté à mon entreprise ?")}
              <Plus size={15} />
            </summary>
            <p>{p.best}</p>
          </details>
          <a
            className="product-link"
            href="#contact"
            onClick={() => onRequest(p.id)}
          >
            {t("Étudier cette solution")}
            <ArrowUpRight size={18} />
          </a>
        </div>
      </article>
    );
  };
  const grouped = filter === ALL && !terms.length;
  return (
    <section id="solutions" className="section solutions solutions-catalog">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{t("Les solutions")}</span>
          <h2>
            {t("Pour chaque ambition,")}
            <br />
            {t("une réponse adaptée.")}
          </h2>
        </div>
        <p>
          {t(
            "Explorez nos solutions par domaine. Chaque projet associe vos usages, vos contraintes et des critères de performance concrets.",
          )}
        </p>
      </div>
      <div
        className="filters domain-tiles"
        role="group"
        aria-label={t("Filtrer les solutions")}
      >
        <button
          type="button"
          className="domain-tile domain-toutes"
          aria-pressed={filter === ALL}
          onClick={() => onFilter(ALL)}
        >
          <span className="domain-tile-media" aria-hidden="true">
            <LayoutGrid size={26} />
          </span>
          <span className="domain-tile-body">
            <span className="domain-tile-name">{t("Toutes les solutions")}</span>
            <span className="domain-tile-count" aria-hidden="true">
              {countText(products.length)}
            </span>
          </span>
        </button>
        {domains.map((domain) => {
          const Icon = domain.icon;
          return (
            <button
              type="button"
              key={domain.id}
              className={`domain-tile domain-${domain.id}`}
              aria-pressed={filter === domain.id}
              onClick={() => onFilter(domain.id)}
            >
              <span className="domain-tile-media" aria-hidden="true">
                {domain.image && (
                  <img src={domain.image} alt="" loading="lazy" decoding="async" />
                )}
                <Icon size={26} />
              </span>
              <span className="domain-tile-body">
                <span className="domain-tile-name">{domain.name}</span>
                <span className="domain-tile-count" aria-hidden="true">
                  {countText(
                    products.filter((p) => p.category === domain.id).length,
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {active && (
        <div className={`domain-focus domain-${active.id}`}>
          <div>
            <span className="eyebrow">{active.name}</span>
            <h3>{active.headline}</h3>
            <p>{active.text}</p>
          </div>
          <ul>
            {active.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="catalogue-toolbar">
        <label className="catalogue-search">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">{t("Rechercher une solution")}</span>
          <input
            type="search"
            value={query}
            placeholder={t("Rechercher : scanner, pompage solaire, audit…")}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              type="button"
              aria-label={t("Effacer la recherche")}
              onClick={() => setQuery("")}
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </label>
        <p className="catalogue-count" role="status">
          {countText(visible.length)}
          {active ? ` · ${active.name}` : ""}
        </p>
      </div>
      {visible.length ? (
        grouped ? (
          <div className="domain-groups">
            {domains.map((domain) => {
              const list = visible.filter((p) => p.category === domain.id);
              if (!list.length) return null;
              const Icon = domain.icon;
              return (
                <section
                  key={domain.id}
                  className={`domain-group domain-${domain.id}`}
                  aria-labelledby={`group-${domain.id}`}
                >
                  <div className="domain-banner">
                    {domain.image && (
                      <img
                        src={domain.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                    <div className="domain-banner-copy">
                      <span className="domain-banner-name">
                        <Icon size={18} aria-hidden="true" />
                        {domain.name}
                      </span>
                      <h3 id={`group-${domain.id}`}>{domain.headline}</h3>
                      <p>{domain.text}</p>
                    </div>
                    <ul className="domain-banner-items">
                      {domain.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className="domain-banner-link"
                      onClick={() => onFilter(domain.id)}
                    >
                      {t("Voir les {count} solutions").replace(
                        "{count}",
                        String(list.length),
                      )}
                      <ArrowRight size={16} aria-hidden="true" />
                      <span className="sr-only"> {domain.name}</span>
                    </button>
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="products">{visible.map(card)}</div>
        )
      ) : (
        <div className="catalogue-empty">
          <p>{t("Aucune solution ne correspond à cette recherche.")}</p>
          <button
            type="button"
            className="button"
            onClick={() => {
              setQuery("");
              onFilter(ALL);
            }}
          >
            {t("Voir toutes les solutions")}
          </button>
        </div>
      )}
      <p className="catalogue-note">
        {t(
          "Le périmètre, les équipements, les prestations et les engagements de service sont définis sur devis, après étude de votre environnement.",
        )}
      </p>
      <div className="catalogue-cta">
        <div>
          <h3>{t("Vous ne savez pas par où commencer ?")}</h3>
          <p>
            {t(
              "Répondez à quelques questions : nous vous orientons vers les solutions utiles et préparons votre demande.",
            )}
          </p>
        </div>
        <a className="button" href={localLink("/", language, {}, "projet")}>
          {t("Lancer l’orientation")}
          <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
