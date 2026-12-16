import React, { useState, useRef, useEffect } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Menu,
  X,
  Network,
  Cloud,
  Fingerprint,
  Factory,
  ScanLine,
  Layers,
  Check,
  Plus,
  MapPin,
  Download,
  Mail,
  ChevronDown,
  Phone,
  Sprout,
  Stethoscope,
} from "lucide-react";
import { company } from "./config";
import { getProducts } from "./catalog";
import { readLanguage, translator, updateMetadata } from "./i18n";
import { SolutionGuide, Knowledge } from "./SolutionGuide";
import {
  Brand,
  CompanySection,
  CompanyLegal,
  MultiExpertise,
} from "./CompanySection";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "./style.css";
import "./theme.css";
import "./experience.css";
import { useOrganizedMotion } from "./useOrganizedMotion";
import {
  currentUrl,
  readPage,
  localLink,
  normalizeLegacyRoute,
} from "./routing";
import { ProjectPlanner, type ProjectBrief } from "./ProjectPlanner";
import {
  PageIntro,
  TeamIntro,
  FieldStories,
  MethodSteps,
} from "./HomeSections";
import { solutionIcon } from "./solutionIcons";
import { getDomains, isDomainId } from "./domains";
import { HeroSectors } from "./HeroSectors";
import { SolutionsCatalog } from "./SolutionsCatalog";
import { PartnerMentions, PartnersSection } from "./partners";

function validCategory() {
  const id = currentUrl().searchParams.get("categorie");
  return isDomainId(id) ? id : "toutes";
}
function App() {
  useOrganizedMotion();
  const [language, setLanguage] = useState(readLanguage);
  const t = translator(language);
  const page = readPage();
  const link = (path: string, anchor = "") =>
    localLink(path, language, {}, anchor);
  const products = getProducts(language);
  const domains = getDomains(language);
  const [guide, setGuide] = useState(
    () => currentUrl().searchParams.get("fiche") || "",
  );
  function chooseGuide(id: string) {
    setGuide(id);
    const u = new URL(location.href);
    u.searchParams.set("fiche", id);
    history.replaceState(null, "", u);
  }
  function changeLanguage(next: "fr" | "en") {
    const u = new URL(location.href);
    next === "en"
      ? u.searchParams.set("lang", "en")
      : u.searchParams.delete("lang");
    history.pushState(null, "", u);
    setLanguage(next);
  }
  useEffect(() => {
    const sync = () => {
      setLanguage(readLanguage());
      setFilter(validCategory());
      setGuide(new URLSearchParams(location.search).get("fiche") || "");
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState(validCategory());
  useEffect(() => {
    updateMetadata(language, page, filter);
  }, [language, page, filter]);
  const [message, setMessage] = useState("");
  const [projectBrief, setProjectBrief] = useState("");
  const [chosen, setChosen] = useState("general");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState("");
  const [legal, setLegal] = useState<"confidentialite" | "mentions" | null>(
    null,
  );
  const legalTrigger = useRef<HTMLElement | null>(null);
  function openLegal(value: "confidentialite" | "mentions") {
    legalTrigger.current = document.activeElement as HTMLElement;
    setLegal(value);
  }
  function closeLegal() {
    setLegal(null);
    requestAnimationFrame(() => legalTrigger.current?.focus());
  }
  function selectFilter(id: string) {
    setFilter(id);
    const u = new URL(location.href);
    id === "toutes"
      ? u.searchParams.delete("categorie")
      : u.searchParams.set("categorie", id);
    history.replaceState(null, "", u);
  }
  function requestProduct(name: string) {
    setChosen(name);
  }
  function applyProjectBrief(brief: ProjectBrief) {
    setChosen(brief.solutionId);
    setProjectBrief(brief.summary);
    setMessage((current) => {
      if (!current.trim()) return brief.summary;
      if (projectBrief && current.startsWith(projectBrief))
        return brief.summary + current.slice(projectBrief.length);
      return current;
    });
    setStatus("");
    setDraft("");
    requestAnimationFrame(() => {
      document.getElementById("contact")?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
      document
        .querySelector<HTMLInputElement>('#contact input[name="name"]')
        ?.focus({ preventScroll: true });
    });
  }
  async function submit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data: Record<string, FormDataEntryValue> = {
      ...Object.fromEntries(new FormData(form)),
      language,
    };
    const description = `${data.projectBrief && !String(data.message).trim().startsWith(String(data.projectBrief).trim()) ? String(data.projectBrief) + "\n\n" : ""}${data.message}`;
    const text =
      language === "en"
        ? `Project inquiry — ${company.name}\n\nName: ${data.name}\nCompany: ${data.company}\nEmail: ${data.email}\nPhone: ${data.phone || "Not provided"}\nSolution: ${products.find((p) => p.id === data.solution)?.name || t("À définir ensemble")}\nProject: ${description}`
        : `Demande de rendez-vous — ${company.name}\n\nNom : ${data.name}\nSociété : ${data.company}\nE-mail : ${data.email}\nTéléphone : ${data.phone || "Non renseigné"}\nSolution : ${products.find((p) => p.id === data.solution)?.name || t("À définir ensemble")}\nProjet : ${description}`;
    setDraft(text);
    setBusy(true);
    setStatus("Envoi de votre demande…");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus(
        "Votre demande a été envoyée. Notre équipe pourra vous répondre à l’adresse indiquée.",
      );
      setDraft("");
      form.reset();
      setMessage("");
      setProjectBrief("");
      setChosen("general");
    } catch {
      setStatus(
        "L’envoi est indisponible. Votre demande n’a pas été transmise. Téléchargez-la pour la conserver et la partager avec votre interlocuteur.",
      );
    } finally {
      setBusy(false);
    }
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob([draft], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download =
      language === "en"
        ? "alyad-project-inquiry.txt"
        : "demande-projet-alyad.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <>
      <a className="skip" href="#contenu">
        {t("Aller au contenu")}
      </a>
      <div className="topbar">
        <span>
          <MapPin size={13} />
          {t("Dakar, Sénégal")}
        </span>
        <span>{t("L’énergie de vos projets numériques.")}</span>
        <a href="#contact">
          {t("Parlons de votre projet")}
          <ArrowUpRight size={13} />
        </a>
      </div>
      <header>
        <Brand language={language} />
        <nav
          aria-label={t("Navigation principale")}
          className={menu ? "open" : ""}
        >
          <a
            href={link("/solutions")}
            aria-current={page === "solutions" ? "page" : undefined}
            onClick={() => setMenu(false)}
          >
            {t("Nos solutions")}
          </a>
          <a href={link("/", "approche")} onClick={() => setMenu(false)}>
            {t("Notre approche")}
          </a>
          <a
            href={link("/societe")}
            aria-current={page === "company" ? "page" : undefined}
            onClick={() => setMenu(false)}
          >
            {t("La société")}
          </a>
          <a
            href={link("/ressources")}
            aria-current={page === "resources" ? "page" : undefined}
            onClick={() => setMenu(false)}
          >
            {t("Ressources")}
          </a>
        </nav>
        <a className="button header-cta" href="#contact">
          {t("Échanger avec nous")}
          <ArrowUpRight size={16} />
        </a>
        <button
          className="menu-button"
          aria-label={t(menu ? "Fermer le menu" : "Ouvrir le menu")}
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
        <div
          className="language-switch"
          role="group"
          aria-label={language === "en" ? "Website language" : "Langue du site"}
        >
          <button
            type="button"
            lang="fr"
            aria-pressed={language === "fr"}
            onClick={() => changeLanguage("fr")}
          >
            FR<span className="sr-only"> Français</span>
          </button>
          <button
            type="button"
            lang="en"
            aria-pressed={language === "en"}
            onClick={() => changeLanguage("en")}
          >
            EN<span className="sr-only"> English</span>
          </button>
        </div>
      </header>
      <main id="contenu">
        {page !== "home" && <PageIntro language={language} page={page} />}
        {page === "home" && (
          <>
            <HeroSectors language={language} />
            <div
              className="solution-ribbon service-ribbon"
              aria-label={t("Nos domaines")}
            >
              {domains.map((f) => {
                const Icon = f.icon;
                return (
                  <a
                    key={f.id}
                    className={`domain-chip domain-${f.id}`}
                    href={localLink(
                      "/solutions",
                      language,
                      { categorie: f.id },
                      "solutions",
                    )}
                  >
                    <Icon size={22} aria-hidden="true" />
                    {f.name}
                    <ArrowUpRight size={16} />
                  </a>
                );
              })}
            </div>
            <MultiExpertise language={language} />
            <PartnersSection language={language} />
          </>
        )}
        {page === "solutions" && (
          <>
            <SolutionsCatalog
              language={language}
              products={products}
              filter={filter}
              onFilter={selectFilter}
              onGuide={chooseGuide}
              onRequest={requestProduct}
            />
            <SolutionGuide
              language={language}
              products={products}
              selected={guide}
              onSelect={chooseGuide}
              onRequest={requestProduct}
            />
          </>
        )}
        {page === "home" && (
          <>
            <ProjectPlanner
              language={language}
              onComplete={applyProjectBrief}
            />
            <section className="approach section" id="approche">
              <div className="approach-intro">
                <span className="eyebrow">
                  {t("La proximité fait la différence")}
                </span>
                <h2>
                  {t("Une technologie mondiale.")}
                  <br />
                  {t("Un projet qui vous ressemble.")}
                </h2>
                <p>
                  {t(
                    "Banques, PME, institutions, industrie : chaque organisation a ses contraintes. Notre approche part de votre réalité, de vos équipes et de vos priorités.",
                  )}
                </p>
                <a className="button light" href="#contact">
                  {t("Faisons le point ensemble")}
                  <ArrowUpRight size={18} />
                </a>
                <div className="dakar-line" aria-hidden="true">
                  <svg viewBox="0 0 500 150">
                    <path d="M0 128h45V90h28v38h30V78h15V55h9V25h5V55h9v23h15v50h35V94h34v34h29V65h14V40h7v25h14v63h38V80h35v48h22v-18h18v18h42V70h8V45h5v25h8v58h42" />
                    <path d="M0 143q80-15 160 0t160 0t180 0" />
                  </svg>
                  <span>{t("Dakar. Votre point d’ancrage.")}</span>
                </div>
              </div>
              <MethodSteps language={language} />
            </section>
            <FieldStories language={language} />
            <TeamIntro language={language} />
          </>
        )}
        {page === "solutions" && (
          <>
            <section id="secteurs" className="section sectors">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">
                    {t("Vos enjeux, notre point de départ")}
                  </span>
                  <h2>
                    {t("Le Sénégal entreprend.")}
                    <br />
                    {t("Ses infrastructures doivent suivre.")}
                  </h2>
                </div>
                <p>
                  {t(
                    "Chaque secteur a ses contraintes. Nos domaines se combinent pour y répondre.",
                  )}
                </p>
              </div>
              <div className="sector-grid">
                {[
                  {
                    n: "Finance & assurance",
                    t: "Protéger les services critiques, fiabiliser les infrastructures et mieux éclairer les décisions de risque.",
                    icon: Layers,
                  },
                  {
                    n: "Entreprises & PME",
                    t: "Commencer par un périmètre réaliste (sécurité, réseau, hébergement), puis faire évoluer l’ensemble.",
                    icon: Network,
                  },
                  {
                    n: "Secteur public & collectivités",
                    t: "Connaître le parc, sécuriser les services aux usagers et moderniser l’eau et l’assainissement.",
                    icon: ShieldCheck,
                  },
                  {
                    n: "Industrie & infrastructures",
                    t: "Développer la visibilité sur les environnements IT et OT en tenant compte des contraintes d’exploitation.",
                    icon: Factory,
                  },
                  {
                    n: "Agriculture & hydraulique rurale",
                    t: "Pompage solaire, irrigation économe et suivi à distance des forages et des réseaux.",
                    icon: Sprout,
                  },
                  {
                    n: "Hôpitaux & cliniques",
                    t: "Imagerie, maintenance biomédicale, oxygène, énergie de secours et protection des données de santé.",
                    icon: Stethoscope,
                  },
                ].map((s) => (
                  <article key={t(s.n)}>
                    <s.icon size={24} />
                    <h3>{t(s.n)}</h3>
                    <p>{t(s.t)}</p>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
        {page === "company" && <CompanySection language={language} expanded />}
        {page === "resources" && <Knowledge language={language} />}
        {page === "home" && (
          <>
            <section id="faq" className="section faq">
              <div>
                <span className="eyebrow">
                  {t("Des réponses pour avancer")}
                </span>
                <h2>{t("Parlons concret.")}</h2>
                <p>
                  {t("Vous avez une autre question ?")}
                  <br />
                  <a href="#contact">{t("Échangeons sur votre situation.")}</a>
                </p>
              </div>
              <div className="faq-list">
                {[
                  {
                    q: "Par quel projet commencer ?",
                    a: "Commençons par vos priorités : sécuriser vos actifs, fiabiliser vos infrastructures, mieux connecter vos équipes, sécuriser votre eau ou équiper vos établissements de santé. Un échange permet de préciser le périmètre, les dépendances et les étapes adaptées à votre budget.",
                  },
                  {
                    q: "Quel budget faut-il prévoir ?",
                    a: "Le prix dépend de la solution, de l’édition, du périmètre couvert et de la durée de souscription. Nous préparons une demande de chiffrage adaptée. La devise, les taxes applicables, les prestations et les conditions de paiement seront précisés dans le devis.",
                  },
                  {
                    q: "Peut-on organiser une démonstration ?",
                    a: "Oui, vous pouvez demander une présentation. La disponibilité d’une démonstration ou d’une évaluation et ses conditions seront confirmées avec les interlocuteurs concernés. Aucun essai gratuit ni délai automatique n’est garanti.",
                  },
                  {
                    q: "Un scan peut-il perturber mon activité ?",
                    a: "Un scan doit être préparé : autorisation, périmètre, fenêtre d’intervention et paramètres adaptés. Les environnements industriels nécessitent des précautions particulières. Aucune intervention n’est lancée sans cadrage préalable.",
                  },
                  {
                    q: "Avec quels partenaires travaillez-vous ?",
                    a: "En cybersécurité, nous travaillons avec Tenable, éditeur de solutions de gestion des expositions, et avec Cyberhorse, prestataire de services de sécurité managés. Le service SOC est opéré par notre partenaire. Pour l’eau, la santé et les infrastructures, les équipements sont choisis après étude, auprès de fabricants et de distributeurs adaptés à votre projet.",
                  },
                  {
                    q: "Pouvez-vous fournir des équipements médicaux ?",
                    a: "Nous cadrons le besoin, préparons le site et coordonnons le projet en lien avec des fabricants et des distributeurs agréés. Les équipements à rayonnements ionisants et les dispositifs médicaux sont soumis à des autorisations réglementaires, précisées dans le devis avant tout engagement.",
                  },
                  {
                    q: "Comment sont définies les conditions de votre projet ?",
                    a: "Le périmètre, les solutions, les licences et les prestations sont précisés dans une proposition adaptée à vos besoins. Les conditions de vente, d’intervention et de support sont confirmées avant tout engagement.",
                  },
                ].map((f) => (
                  <details key={t(f.q)}>
                    <summary>
                      {t(f.q)}
                      <ChevronDown size={18} />
                    </summary>
                    <p>{t(f.a)}</p>
                  </details>
                ))}
              </div>
            </section>
          </>
        )}
        <section id="contact" className="section contact">
          <div className="contact-copy">
            <span className="eyebrow">{t("Votre prochaine étape")}</span>
            <h2>
              {t("Et si on commençait")}
              <br />
              {t("par vos priorités ?")}
            </h2>
            <p>
              {t(
                "Un besoin précis ou une première réflexion ? Présentez-nous votre contexte pour préparer une proposition adaptée.",
              )}
            </p>
            <ul>
              <li>
                <Check size={17} />
                {t("Un échange centré sur votre activité")}
              </li>
              <li>
                <Check size={17} />
                {t("Un périmètre et des besoins clarifiés")}
              </li>
              <li>
                <Check size={17} />
                {t("Une proposition avant tout engagement")}
              </li>
            </ul>
            <div className="contact-location">
              <MapPin size={22} />
              <div>
                {company.name}
                <small>
                  {language === "en"
                    ? "No. 72, Ngor Virage, Dakar, Senegal"
                    : company.address}
                </small>
              </div>
            </div>
            <a className="contact-phone" href={`tel:${company.phoneHref}`}>
              <Phone size={19} />
              <span>
                {company.phone}
                <small>{t("Nous appeler")}</small>
              </span>
            </a>
            {company.email && (
              <a href={`mailto:${company.email}`}>
                <Mail size={17} />
                {company.email}
              </a>
            )}
            {company.whatsapp && (
              <a href={`https://wa.me/${company.whatsapp}`}>
                {t("Nous joindre sur WhatsApp")}
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
          <form onSubmit={submit}>
            <input type="hidden" name="projectBrief" value={projectBrief} />
            {projectBrief && projectBrief !== message && (
              <aside className="form-project-brief">
                <strong>{t("Votre cadrage de projet")}</strong>
                <p>{projectBrief}</p>
              </aside>
            )}
            <h3>{t("Parlons de votre projet")}</h3>
            <p className="form-intro">
              {t("Les champs marqués d’un * sont obligatoires.")}
            </p>
            <div className="form-row">
              <label>
                {t("Votre nom *")}
                <input
                  name="name"
                  required
                  maxLength={120}
                  autoComplete="name"
                  placeholder={t("Prénom et nom…")}
                />
              </label>
              <label>
                {t("Votre entreprise *")}
                <input
                  name="company"
                  required
                  maxLength={160}
                  autoComplete="organization"
                  placeholder={t("Nom de votre société…")}
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                {t("E-mail professionnel *")}
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  spellCheck={false}
                  placeholder={t("vous@entreprise.sn…")}
                />
              </label>
              <label>
                {t("Téléphone")}
                <input
                  name="phone"
                  type="tel"
                  maxLength={40}
                  autoComplete="tel"
                  placeholder={t("+221…")}
                />
              </label>
            </div>
            <label>
              {t("Votre besoin")}
              <select
                name="solution"
                value={chosen}
                onChange={(e) => setChosen(e.target.value)}
              >
                <option value="general">{t("À définir ensemble")}</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t("Votre projet *")}
              <textarea
                name="message"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
                minLength={10}
                maxLength={3000}
                rows={3}
                placeholder={t(
                  "Votre environnement, vos priorités, votre calendrier…",
                )}
              />
            </label>
            <div className="honeypot" aria-hidden="true">
              <label>
                {t("Site internet")}
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <label className="consent">
              <input type="checkbox" name="consent" required />
              <span>
                {t(
                  "J’accepte que mes informations soient utilisées pour répondre à cette demande.",
                )}{" "}
                <button
                  type="button"
                  className="inline-link"
                  onClick={() => openLegal("confidentialite")}
                >
                  {t("Confidentialité")}
                </button>
              </span>
            </label>
            <button className="button submit" type="submit" disabled={busy}>
              {t(busy ? "Envoi en cours…" : "Demander un échange")}
              <ArrowUpRight size={17} />
            </button>
            <p className="form-status" role="status">
              {t(status)}
            </p>
            {draft && !busy && (
              <button className="download" type="button" onClick={download}>
                <Download size={16} />
                {t("Télécharger ma demande")}
              </button>
            )}
            <p className="form-note">
              {t(
                "Ne communiquez aucun mot de passe, clé d’accès ou détail sensible.",
              )}
            </p>
          </form>
        </section>
      </main>
      <footer>
        <div className="footer-main">
          <Brand language={language} />
          <p>
            {t("L’énergie pour entreprendre.")}
            <br />
            {t("La proximité pour construire.")}
          </p>
          <a href={link("/societe")}>{t("La société")}</a>
          <a href={link("/solutions")}>{t("Nos solutions")}</a>
          <a href={link("/ressources")}>{t("Ressources")}</a>
          <a href="#contact">
            {t("Votre projet")}
            <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {company.legalName}{" "}
            {t("· Dakar, Sénégal")}
          </span>
          <div>
            <button onClick={() => openLegal("mentions")}>
              {t("Mentions légales")}
            </button>
            <button onClick={() => openLegal("confidentialite")}>
              {t("Confidentialité")}
            </button>
          </div>
        </div>
        <p className="trademark">
          {t(
            "Cybersécurité, data centers, télécommunications, eau et santé. Des solutions adaptées à votre activité, portées par ALYAD-DEVELOPPEMENT.",
          )}{" "}
        </p>
      </footer>
      {legal && (
        <div
          className="modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLegal();
          }}
        >
          <dialog
            open
            aria-modal="true"
            aria-labelledby="legal-title"
            ref={(el) => {
              if (el && !el.contains(document.activeElement))
                el.querySelector("button")?.focus();
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") closeLegal();
              if (e.key === "Tab") {
                e.preventDefault();
                e.currentTarget.querySelector("button")?.focus();
              }
            }}
          >
            <button
              className="close-modal"
              aria-label={t("Fermer")}
              onClick={() => {
                closeLegal();
              }}
            >
              <X />
            </button>
            <h2 id="legal-title">
              {t(
                legal === "mentions"
                  ? "Mentions légales"
                  : "Vos données personnelles",
              )}
            </h2>
            {legal === "mentions" ? (
              <CompanyLegal language={language} />
            ) : (
              <>
                <p>
                  {t(
                    "Les informations du formulaire servent uniquement à traiter votre demande commerciale. Aucun outil de suivi publicitaire ni cookie analytique n’est intégré à ce site.",
                  )}
                </p>
                <p>
                  {t(
                    "Lorsque l’envoi sera activé, les demandes transiteront par Vercel et le service e-mail Resend. L’éditeur devra valider les conditions de traitement, les éventuels transferts internationaux et les formalités applicables au Sénégal avant activation.",
                  )}
                </p>
                <p>
                  {language === "en"
                    ? "For questions about your personal data or to exercise your rights, contact"
                    : "Pour toute question relative à vos données personnelles ou pour exercer vos droits, contactez"}{" "}
                  {company.legalName}{" "}
                  {language === "en" ? "by phone on" : "par téléphone au"}{" "}
                  {company.phone}.{" "}
                  {language === "en"
                    ? "The retention period must be defined before the form's email service is activated."
                    : "La durée de conservation doit être définie avant l’activation du service d’envoi du formulaire."}
                </p>
                <p>
                  {t(
                    "En cas d’échec d’envoi, le téléchargement conserve votre demande sur votre appareil ; il ne l’envoie pas à notre équipe.",
                  )}
                </p>
              </>
            )}
          </dialog>
        </div>
      )}
    </>
  );
}
function ArrowDownIcon() {
  return (
    <ArrowRight
      size={17}
      style={{ transform: "rotate(45deg)" }}
      aria-hidden="true"
    />
  );
}
export { App };
// Navigateur : hydrate la page pré-rendue (build) ou la crée (développement).
// Au pré-rendu, ce module est importé sans fenêtre et ne monte rien.
if (typeof window !== "undefined" && !import.meta.env.SSR) {
  normalizeLegacyRoute();
  const root = document.getElementById("root")!;
  const app = (
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
