import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
} from "lucide-react";
import { getDomains } from "./domains";
import { translator, type Language } from "./i18n";
import { localLink } from "./routing";

const SLIDE_DELAY = 7000;

/**
 * Accueil : une diapositive par domaine d’activité (photo, titre, texte,
 * points clés, lien vers ses solutions). Les diapositives basculent
 * automatiquement ; le défilement s’arrête avec le bouton pause, au survol
 * de la carte et quand le focus clavier y est. Si l’utilisateur demande
 * moins d’animations, le changement se fait sans fondu ni barre animée.
 */
export function HeroSectors({ language }: { language: Language }) {
  const t = translator(language);
  const domains = getDomains(language);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  // Vrai au premier rendu (serveur et hydratation), puis lu dans le navigateur.
  const [reduced, setReduced] = useState(true);
  const running = !paused && !held;
  const current = domains[index];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(
      () => setIndex((value) => (value + 1) % domains.length),
      SLIDE_DELAY,
    );
    return () => window.clearTimeout(timer);
  }, [running, index, domains.length]);

  const show = (next: number) =>
    setIndex((next + domains.length) % domains.length);

  return (
    <section className={`hero domain-${current.id}`}>
      <div className="hero-slides" aria-hidden="true">
        {domains.map((domain, i) => (
          <div
            key={domain.id}
            className={`hero-slide domain-${domain.id}${i === index ? " is-active" : ""}`}
          >
            {domain.image && (
              <img
                className="hero-media"
                src={domain.image}
                alt=""
                width="836"
                height="941"
                decoding="async"
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "low"}
              />
            )}
          </div>
        ))}
      </div>
      <div className="hero-copy">
        <span className="location-tag">
          {t("Cybersécurité. Infrastructures. Eau. Santé.")}
        </span>
        <h1>
          <span>{t("L’infrastructure")}</span>{" "}
          <span>{t("de vos ambitions.")}</span>
        </h1>
        <p>
          {t(
            "Nous accompagnons vos projets numériques, de la définition des besoins à la préparation des infrastructures. Un interlocuteur à Dakar pour sécuriser, connecter et faire évoluer votre activité.",
          )}
        </p>
        <div className="hero-actions">
          <a className="button" href="#projet">
            {t("Définir mon projet")}
            <ArrowUpRight size={19} />
          </a>
          <a className="text-link" href="#expertises">
            {t("Découvrir nos domaines")}
            <ArrowRight size={18} />
          </a>
        </div>
        <div className="hero-proof">
          <MapPin size={16} />
          <span>
            <span>{t("Dakar, Sénégal")}</span>
            <span className="hero-proof-separator" aria-hidden="true" />
            <span>{t("Une vision locale. Un horizon international.")}</span>
          </span>
        </div>
      </div>
      <div
        className="hero-sector"
        role="region"
        aria-roledescription={t("carrousel")}
        aria-label={t("Nos secteurs d’activité")}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setHeld(false);
        }}
      >
        <div
          className="hero-sector-stack"
          aria-live={running ? "off" : "polite"}
        >
          {domains.map((domain, i) => {
            const Icon = domain.icon;
            const active = i === index;
            return (
              <div
                key={domain.id}
                className={`hero-sector-card domain-${domain.id}${active ? " is-active" : ""}`}
                aria-hidden={active ? undefined : true}
              >
                <p className="hero-sector-count">
                  {t("Secteur {n} sur {total}")
                    .replace("{n}", String(i + 1))
                    .replace("{total}", String(domains.length))}
                </p>
                <p className="hero-sector-name">
                  <Icon size={18} aria-hidden="true" />
                  {domain.name}
                </p>
                <p className="hero-sector-title">{domain.headline}</p>
                <p className="hero-sector-text">{domain.text}</p>
                <ul>
                  {domain.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a
                  className="hero-sector-link"
                  href={localLink(
                    "/solutions",
                    language,
                    { categorie: domain.id },
                    "solutions",
                  )}
                  tabIndex={active ? undefined : -1}
                >
                  {domain.action}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>
        <div className="hero-sector-controls">
          <button
            type="button"
            className="hero-sector-arrow"
            aria-label={t("Secteur précédent")}
            onClick={() => show(index - 1)}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <div
            className="hero-sector-dots"
            role="group"
            aria-label={t("Choisir un secteur")}
          >
            {domains.map((domain, i) => (
              <button
                type="button"
                key={domain.id}
                className={`domain-${domain.id}`}
                aria-label={domain.name}
                aria-current={i === index ? "true" : undefined}
                onClick={() => show(i)}
              >
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
          <button
            type="button"
            className="hero-sector-arrow"
            aria-label={t("Secteur suivant")}
            onClick={() => show(index + 1)}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="hero-sector-arrow"
            aria-label={
              paused
                ? t("Reprendre le défilement")
                : t("Mettre en pause le défilement")
            }
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? (
              <Play size={16} aria-hidden="true" />
            ) : (
              <Pause size={16} aria-hidden="true" />
            )}
          </button>
        </div>
        {running && !reduced && (
          <span
            key={index}
            className="hero-sector-progress"
            aria-hidden="true"
            style={{ animationDuration: `${SLIDE_DELAY}ms` }}
          />
        )}
      </div>
      {current.image && (
        <span className="visual-caption">
          {current.credit ?? t("Illustration d’architecture")}
        </span>
      )}
      <a
        className="hero-scroll"
        href="#expertises"
        aria-label={t("Découvrir nos domaines")}
      >
        <span />
        {t("Explorer")}
      </a>
    </section>
  );
}
