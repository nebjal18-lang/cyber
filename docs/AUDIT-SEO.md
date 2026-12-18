# Audit du référencement — 16 décembre 2026

Site analysé : `https://www.alyad-development.com` (version en ligne après la fusion des PR #1 et #2).

## Constats sur la version en ligne

| Point | Constat | Effet |
| --- | --- | --- |
| Contenu servi aux robots | Le HTML brut de toutes les pages ne contient que `<div id="root"></div>`. Le texte n’apparaît qu’après exécution de JavaScript. | Google doit rendre la page en différé ; Bing, les autres moteurs et les aperçus de liens (WhatsApp, LinkedIn, Facebook) ne voient aucun contenu. |
| Titre et description | Identiques sur toutes les pages dans le HTML brut (celles de l’accueil). | `/solutions`, `/ressources` et `/societe` se concurrencent dans les résultats. |
| `robots.txt` | 404. | Pas d’indication pour les robots ni de lien vers le plan du site. |
| `sitemap.xml` | 404. | Les pages et les versions anglaises ne sont pas déclarées. |
| URL canonique | Absente. | Les variantes avec paramètres (`?fiche=`, `?lang=`) risquent d’être vues comme des doublons. |
| Versions FR / EN | Pas de `hreflang`. | Google ne relie pas les deux langues. |
| Open Graph | Pas d’`og:image`, d’`og:url` ni de carte Twitter ; titre et description fixes. | Partages sans image et toujours avec le texte de l’accueil. |
| Données structurées | `Organization` ajoutée en JavaScript uniquement. | Invisible sans rendu ; aucune description des services. |
| Domaine sans www | Redirection 308 vers `www`. | Correct. |

## Corrections apportées (branche `feat/accueil-solutions-seo`)

- **Pré-rendu au build** (`scripts/prerender.mjs`, `src/entry-server.tsx`) : 18 pages HTML complètes (accueil, solutions, 5 domaines, ressources, société, en français et en anglais). Le navigateur reprend la page sans la reconstruire (hydratation vérifiée sans erreur sur les 18 pages). `vercel.json` sert chaque page à son adresse habituelle.
- **Balises par page** (`src/seo.ts`, même source pour le build et le navigateur) : titre et description propres à chaque page et à chaque domaine, URL canonique, `hreflang` fr / en / x-default, Open Graph complet avec une image 1200 × 630, carte Twitter.
- **Données structurées** : `Organization` enrichie (url, logo, zone desservie) ; `ItemList` de `Service` sur les pages Solutions ; `WebPage` ailleurs.
- **`sitemap.xml` et `robots.txt`** générés au build, avec les versions anglaises.
- **Contenu** : les 5 titres de secteurs du diaporama sont présents dans le HTML de l’accueil ; la page Solutions présente chaque domaine (titre, texte, points clés) et des secteurs clients élargis à l’eau, l’agriculture et la santé.

## Restent à faire (hors code ou à décider)

1. Après déploiement : déclarer le site et `sitemap.xml` dans Google Search Console et Bing Webmaster Tools, puis demander l’indexation.
2. Créer ou compléter la fiche Google Business Profile (adresse de Ngor Virage, téléphone, catégories, photos).
3. Remplacer à terme les photos libres de l’eau et de la santé par des photos de réalisations au Sénégal (voir [CREDITS-PHOTOS.md](CREDITS-PHOTOS.md)).
4. Envisager des adresses par domaine (`/solutions/eau`, `/solutions/sante`) plutôt que des paramètres : plus lisibles pour les moteurs et les visiteurs. Changement d’URL à planifier avec des redirections.
5. Contenu éditorial : études de cas, articles (par exemple pompage solaire, maintenance biomédicale) et liens entrants depuis les partenaires.
6. Poids : le JavaScript principal fait 444 ko (133 ko compressé). Un découpage par page réduirait le temps de chargement mobile.

## Page Solutions : vue d’ensemble

Sur `/solutions` sans domaine choisi, la page présente les 5 domaines en bannières ; les fiches s’affichent après le choix d’un domaine ou une recherche. Le texte des 32 fiches n’est donc plus dans le HTML de `/solutions`, mais il l’est dans les pages `/solutions?categorie=…` (pré-rendues) et la liste complète reste dans les données structurées `ItemList`.
