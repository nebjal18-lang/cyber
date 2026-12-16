# Recherche — domaines Eau et Santé, partenariats Tenable et Cyberhorse

Date : 16 décembre 2026. Document de travail interne, à faire valider par le propriétaire avant toute publication sur le site.

Niveau de preuve indiqué pour chaque référence :

- **Solide** : projet documenté par un client, un bailleur, une agence publique ou plusieurs sources indépendantes.
- **Partiel** : source unique, source du fabricant ou projet hors Afrique de l'Ouest.
- **Non trouvé** : aucune preuve africaine dans les sources consultées.

Règle maintenue : le site public présente les solutions par usage, sans marque ni origine, tant qu'aucun partenariat n'est signé (voir `IDENTITE-SOCIETE.md`). Les marques citées ici sont une liste interne de fournisseurs à approcher.

---

## 1. Eau et assainissement

### 1.1 Contexte sénégalais

| Sujet | Constat | Source |
|---|---|---|
| Dessalement urbain | Usine des Mamelles (Dakar) inaugurée le 3 décembre 2026 : 50 000 m³/jour, extensible à 100 000. | AllAfrica, Smart Water Magazine |
| Grand dessalement | Grande Côte (ACWA Power) : 2 phases de 200 000 m³/jour, financement attendu en 2026, mise en service visée en 2031. | Smart Water Magazine, Morocco World News |
| Pertes du réseau urbain | Chiffres divergents : 81 % de rendement en 2017, 60–70 % selon un échange de 2025, 44 % de moyenne nationale selon pS-Eau 2026. Renouvellement de 316 km de réseau à Dakar (SONES). Audit du contrat SONES–Sen'Eau demandé en 2024. | pS-Eau, SONES, AllAfrica |
| Hydraulique rurale | L'OFOR délègue les forages ruraux à des opérateurs privés depuis 2014. L'énergie pèse 30 à 60 % de leurs charges. Hybridation solaire avec stockage à Louga (120 villages) en novembre 2025. Programme annoncé de 180 forages et 120 châteaux d'eau dans 58 communes. | Le Soleil, AllAfrica |
| Qualité de l'eau | Fluor (jusqu'à 3,5 mg/l) et sel dans le « bassin arachidier » : Diourbel, Fatick, Kaffrine, Kaolack. Plus de 500 000 ruraux exposés. Une unité d'osmose inverse pilote à Nguékhokh s'est arrêtée faute de modèle d'exploitation rentable. | Fondation Veolia, pS-Eau (PEPAM) |

Conclusions pour ALYAD :

1. Le marché le plus accessible est l'**hydraulique rurale** : pompage solaire, hybridation, télésuivi. Les clients sont l'OFOR, les délégataires, les communes et les ONG.
2. La **réduction des pertes** et le **comptage intelligent** répondent à un problème reconnu (SONES, Sen'Eau), mais les marchés sont détenus par des acteurs installés : ALYAD doit s'y positionner comme intégrateur ou sous-traitant.
3. Le **traitement du fluor et du sel** est un besoin réel. La leçon de Nguékhokh : vendre la technologie avec l'exploitation, la maintenance et le modèle économique, pas seule.

### 1.2 Fournisseurs et preuves

| Usage | Fournisseur (origine) | Preuve en Afrique | Niveau |
|---|---|---|---|
| Irrigation goutte-à-goutte | Netafim (Israël) | CSS, sucrerie du Sénégal, à grande échelle. Programme avec la SFI au Niger : 900 agriculteurs, pompes solaires. | Solide |
| Irrigation des petits exploitants | Programme TIPA, MASHAV (coopération israélienne) | Sénégal depuis 2006 : Thiès, Diourbel, Fatick. 700 familles, jusqu'à trois récoltes par an selon une source. | Solide |
| Pompage solaire | Lorentz (Allemagne) | Dizaines de références au Sénégal (Mbour 810 m³/j, Bignona, Kafountine, Thiès). Distributeur à Dakar : Soleil-Eau-Vie. | Solide (données du fabricant) |
| Pompage solaire | Grundfos SQFlex (Danemark) | 80 pompes en Zambie avec World Vision. Rien au Sénégal. | Partiel |
| Pompage solaire avec télésuivi | Innovation: Africa (ONG israélienne) | Plus de 900 installations dans 10 pays, dont le Sénégal. Suivi à distance du débit, du solaire et des pannes. | Solide (chiffres de l'ONG) |
| Ingénierie de l'eau | Tahal (Israël) | Ghana : projet « 3K » de 236 M$ avec Ghana Water Company. Angola : 370 M$ d'infrastructures agricoles. | Solide |
| Exploitation de réseaux | Mekorot (Israël) | Accord avec la régie de l'Ouganda (NWSC). | Partiel |
| Filtration | Amiad (Israël) | Usine de Waku Kungo en Angola, 900 m³/h. Agent pour l'Afrique subsaharienne. | Solide |
| Dessalement | IDE Technologies (Israël) | Projets en Afrique cités sans détail. | Partiel |
| Eau tirée de l'air | Watergen (Israël) | Distributeur exclusif au Nigeria (Macif). Installations en Afrique du Sud et en Sierra Leone. Rien de confirmé au Sénégal. Forte consommation d'énergie. | Partiel |
| Eaux usées compactes (MABR) | Fluence (origine israélienne) | Afrique du Sud (représentant MEB), Mozambique. | Partiel |
| Fuites par satellite | ASTERRA, ex-Utilis (Israël) | Pilote de 2019 sur 1 000 km de conduites en Afrique australe. | Partiel |
| Fuites, analyse des données | TaKaDu (Israël) | Australie uniquement. | Non trouvé |
| Fuites acoustiques | Aquarius Spectrum (Israël) | Israël uniquement. | Non trouvé |
| Compteurs | Arad (Israël) | Plus de 60 pays, aucun client africain nommé. | Non trouvé |
| Compteurs prépayés | CityTaps (France) | Plusieurs villes africaines, paiement mobile (GSMA). | Solide |
| Grands traitements | Veolia, Suez (France) | Plus de 500 projets en Afrique (Suez). Présents au Sénégal. | Solide |

### 1.3 Domaine « Eau et assainissement » pour le site

**Entrée dans `domains.json`**

- `id` : `water`
- FR
  - Nom : Eau et assainissement
  - Texte : Sécuriser l'accès à l'eau, réduire les pertes et valoriser chaque mètre cube, des villages aux réseaux urbains.
  - Points clés : Pompage solaire & potabilisation · Pertes d'eau & comptage intelligent · Assainissement & irrigation économe
  - Bouton : Explorer les solutions eau
- EN
  - Name : Water & sanitation
  - Text : Secure water access, reduce losses and make every cubic meter count, from villages to urban networks.
  - Items : Solar pumping & drinking water · Water losses & smart metering · Sanitation & efficient irrigation
  - Action : Explore water solutions
- Icône `Droplets`. Couleur proposée : `#0b6e99`.

**Question d'orientation dans `project-options.json`** : « Sécuriser mon eau » / « Secure my water ».

- Alimenter un site ou un village → `water-pumping`, liées : `water-treatment`, `water-irrigation`
- Rendre l'eau potable → `water-treatment`, liées : `water-pumping`, `wastewater`
- Réduire les pertes de mon réseau → `water-losses`, liées : `water-metering`
- Économiser l'eau agricole → `water-irrigation`, liées : `water-pumping`

**Six fiches**

#### `water-pumping` — Pompage solaire & adduction

- Accroche : Une eau disponible, même loin du réseau
- Texte : Remplacez le diesel ou la pompe manuelle par un pompage solaire dimensionné pour votre forage et vos besoins.
- Mots-clés : Pompage solaire · Forage · Télésuivi
- Pour qui : Villages, exploitations, écoles, centres de santé et sites isolés sans réseau fiable.
- Présentation : Un système de pompage solaire associe un forage, une pompe, un champ photovoltaïque et un réservoir surélevé. Son dimensionnement dépend du débit du forage, de la hauteur à franchir, de l'ensoleillement et des besoins journaliers. L'hybridation avec stockage stabilise le débit en fin de journée. Un suivi à distance du débit, de la production et des pannes permet d'intervenir avant l'interruption du service. Là où aucune source n'existe, la production d'eau à partir de l'humidité de l'air peut compléter l'offre pour de petits volumes.
- Capacités :
  - Étudier le forage, les besoins journaliers et le site.
  - Dimensionner la pompe, le champ solaire et le stockage.
  - Mettre en place le télésuivi et le plan de maintenance.
- Exemple : Remplacer une motopompe diesel par un pompage solaire avec château d'eau pour un village et son école.

#### `water-treatment` — Potabilisation & dessalement

- Accroche : Une eau sûre à la sortie du robinet
- Texte : Traitez une eau de forage, de surface, saumâtre ou de mer avec des unités adaptées à votre volume.
- Mots-clés : Filtration · Osmose inverse · Unités conteneurisées
- Pour qui : Collectivités, industries, hôtels et zones touchées par le fluor ou la salinité.
- Présentation : Le choix du traitement découle d'une analyse de l'eau brute : turbidité, salinité, fer, fluor, bactéries. Les solutions vont de la filtration avec désinfection à l'osmose inverse pour les eaux saumâtres, fluorées ou marines. Les unités en conteneur raccourcissent la mise en service. L'énergie, la gestion des rejets, les consommables et le modèle d'exploitation doivent être prévus dès l'étude, faute de quoi l'unité s'arrête.
- Capacités :
  - Analyser l'eau brute et définir la filière de traitement.
  - Dimensionner l'unité, son énergie et la gestion des rejets.
  - Organiser l'exploitation, les consommables et le contrôle qualité.
- Exemple : Équiper une commune du bassin arachidier d'une unité compacte qui réduit le fluor et le sel, avec un exploitant formé.

#### `water-losses` — Réduction des pertes d'eau

- Accroche : Retrouver l'eau produite mais non facturée
- Texte : Localisez les fuites et les pertes commerciales grâce à la sectorisation, aux capteurs et à l'analyse des données.
- Mots-clés : Eau non facturée · Détection de fuites · Sectorisation
- Pour qui : Exploitants de réseaux, délégataires et gestionnaires de grands sites.
- Présentation : Une partie importante de l'eau produite se perd en fuites, en erreurs de comptage ou en branchements irréguliers. La démarche commence par un bilan hydrique, puis par un découpage du réseau en secteurs mesurés. La détection combine l'écoute acoustique, la mesure de pression, l'analyse des données de débit et, sur les grands linéaires, l'imagerie satellite. Les gains se mesurent secteur par secteur.
- Capacités :
  - Établir le bilan hydrique et les secteurs prioritaires.
  - Déployer capteurs, campagnes de détection et analyse des données.
  - Suivre les réparations et mesurer les gains par secteur.
- Exemple : Sectoriser un quartier pilote et réduire ses pertes avant d'étendre la démarche au réseau.

#### `water-metering` — Comptage intelligent & prépaiement

- Accroche : Mesurer juste, facturer juste
- Texte : Modernisez le comptage avec la télérelève et, si besoin, le prépaiement par paiement mobile.
- Mots-clés : Télérelève · Prépaiement · Paiement mobile
- Pour qui : Exploitants, délégataires, gestionnaires de bornes-fontaines et de grands comptes.
- Présentation : Les compteurs communicants suppriment la relève manuelle, signalent les consommations anormales et fiabilisent la facturation. Le prépaiement par paiement mobile sécurise les recettes et facilite l'accès des ménages modestes. Le choix de la technologie de communication, de la plateforme et de l'intégration avec la facturation se fait selon la couverture réseau et les usages.
- Capacités :
  - Choisir les compteurs, la communication et la plateforme.
  - Intégrer la facturation et le paiement mobile.
  - Exploiter les alertes de fuite et de fraude.
- Exemple : Équiper des bornes-fontaines de compteurs prépayés rechargeables par paiement mobile.

#### `wastewater` — Assainissement & réutilisation

- Accroche : Traiter pour protéger et réutiliser
- Texte : Traitez les eaux usées sur site et réutilisez-les pour l'irrigation ou les usages techniques.
- Mots-clés : Station compacte · Réutilisation · Conformité des rejets
- Pour qui : Hôtels, industries, lotissements, hôpitaux et communes sans réseau d'égout.
- Présentation : Les stations compactes et modulaires traitent les eaux usées au plus près de leur production. Certains procédés biologiques récents réduisent fortement l'énergie consommée. La qualité de sortie visée dépend de l'usage : rejet en milieu naturel, arrosage ou réutilisation technique. L'exploitation et le suivi des analyses conditionnent les performances dans la durée.
- Capacités :
  - Caractériser les effluents et l'usage de l'eau traitée.
  - Dimensionner une station compacte et son exploitation.
  - Organiser le suivi analytique et la conformité des rejets.
- Exemple : Traiter les eaux usées d'un hôtel pour arroser ses espaces verts.

#### `water-irrigation` — Irrigation économe

- Accroche : Produire plus avec moins d'eau
- Texte : Passez au goutte-à-goutte et au pilotage de l'irrigation pour économiser l'eau et augmenter les rendements.
- Mots-clés : Goutte-à-goutte · Fertirrigation · Pilotage
- Pour qui : Exploitations agricoles, coopératives, périmètres irrigués et agro-industries.
- Présentation : Le goutte-à-goutte apporte l'eau et les nutriments au pied de la plante, ce qui réduit les pertes et permet plusieurs cycles de culture par an. Il s'associe bien au pompage solaire pour les petits périmètres. Le dimensionnement tient compte des sols, des cultures, de la ressource et de la qualité de l'eau. La formation des exploitants est déterminante pour les résultats.
- Capacités :
  - Étudier les sols, les cultures et la ressource disponible.
  - Concevoir le réseau, la filtration et la fertirrigation.
  - Former les exploitants et suivre les rendements.
- Exemple : Équiper une coopérative maraîchère d'un goutte-à-goutte alimenté par pompage solaire.

**Champs communs**

- Prérequis :
  - Définir le site, les usages et les responsables.
  - Recueillir les données disponibles : ressource, analyses, plans, consommations.
  - Convenir du calendrier, du budget et des critères de recette.
- Conditions : Les équipements, l'architecture et les niveaux de service sont définis après étude. Le devis précise les prestations, les responsabilités et les autorisations nécessaires. Aucun débit ni aucune qualité d'eau chiffrés ne sont garantis sans engagement adapté.

---

## 2. Santé et équipements médicaux

### 2.1 Contexte sénégalais

| Sujet | Constat | Source |
|---|---|---|
| Parc d'imagerie | Très peu d'IRM (3 dispositifs IRM/scanner recensés en 2021 à Dalal Jamm ; un article cite 4 IRM). Fann a reçu une IRM et un scanner (IRM à 1,6 milliard FCFA). | Dakaractu, Seneweb |
| Besoins en cours | IRM de Ziguinchor achetée mais stockée à Dakar en attendant son bâtiment (2026). Scanner manquant aux urgences de Richard-Toll (2026). | AllAfrica |
| Importation | Difficultés d'importation des équipements à rayonnements ionisants : pénalités, délais de dédouanement. Des responsables demandent une réforme des achats hospitaliers (octobre 2026). | AllAfrica |
| Maintenance | Camion-atelier remis à la Direction des équipements et de la maintenance (août 2026). Budget 2027 : 1 milliard FCFA pour la maintenance biomédicale. Projet PRPH4 (Expertise France, 2024–2027) à Fann, Dalal Jamm, CHNEAR et SAMU. Peu d'ingénieurs biomédicaux. | AllAfrica, ministère de la Santé, Expertise France |
| Radiologues | Environ 90 radiologues pour 18 millions d'habitants. Délais de 2 à 4 semaines pour une interprétation d'IRM en région (source commerciale). | Kolonell |
| Oxygène médical | En Afrique : plus de 116 usines PSA déployées par le PNUD, usines 100 % solaires au Nigeria (UNICEF), oxygène en service en Ouganda. Jusqu'à 70–90 % des équipements donnés ne deviennent jamais opérationnels (UNICEF). | PNUD, UNICEF |

### 2.2 Réglementation à vérifier avant toute vente

- **Dispositifs médicaux** : décret n° 2023-2419 du 27 décembre 2023 sur la fabrication, l'importation, l'enregistrement et la distribution. L'**ARP** (Agence sénégalaise de réglementation pharmaceutique) régule et contrôle les dispositifs médicaux.
- **Appareils à rayons X** (scanner, radiologie, mammographie) : loi n° 2021-44 sur la radioprotection et la sûreté nucléaire. L'**ARSN** autorise l'importation et l'utilisation, avec justification préalable.
- **Données de santé** (PACS, télé-radiologie) : loi 2008-12 sur les données personnelles. Déclaration à la **CDP** et hébergement de préférence au Sénégal.

Conséquence : avant de publier une offre « scanner » ou « radiologie », ALYAD doit savoir si elle importe elle-même (autorisations ARP et ARSN à son nom) ou si elle passe par un distributeur agréé. Le site ne doit pas laisser entendre qu'ALYAD est agréée sans preuve.

### 2.3 Fournisseurs et preuves

| Usage | Fournisseur | Preuve en Afrique | Niveau |
|---|---|---|---|
| Scanner, IRM, radiologie | GE HealthCare, Siemens Healthineers, Philips, Canon, United Imaging, Neusoft | Leaders du marché africain. GE a lancé un programme « CT for Africa » (scanner Brivo à environ 200 000 $). | Solide |
| Échographie assistée par IA | AISAP (Israël, écosystème Sheba) | Déploiement dans des hôpitaux du Ghana. | Partiel |
| Télémédecine | Sheba Beyond (Israël) | Accord en Afrique annoncé, pays non précisé. Rien au Sénégal. | Non trouvé |
| Télé-radiologie, PACS | Orthanc (libre), plateformes cloud, RAD-AID | Faisable en Afrique subsaharienne. Freins : réseau, personnel, maintenance. | Partiel |
| Oxygène médical PSA solaire | Programmes PNUD, UNICEF, OMS, Fonds mondial | Nigeria, Sierra Leone, Zambie, Somalie, Ouganda. | Solide |

### 2.4 Domaine « Santé » pour le site

**Entrée dans `domains.json`**

- `id` : `health`
- FR
  - Nom : Santé
  - Texte : Équiper, connecter et maintenir les établissements de santé avec des solutions adaptées à leurs contraintes.
  - Points clés : Imagerie médicale & équipements · Maintenance biomédicale · Télé-radiologie, oxygène & énergie
  - Bouton : Explorer les solutions santé
- EN
  - Name : Healthcare
  - Text : Equip, connect and maintain healthcare facilities with solutions built around their constraints.
  - Items : Medical imaging & equipment · Biomedical maintenance · Teleradiology, oxygen & power
  - Action : Explore healthcare solutions
- Icône `Stethoscope`. Couleur proposée : `#a3324a`.

**Question d'orientation** : « Équiper mon établissement de santé » / « Equip my healthcare facility ».

- Équiper un service d'imagerie → `medical-imaging`, liées : `teleradiology`, `biomedical-maintenance`
- Fiabiliser mes équipements → `biomedical-maintenance`, liées : `health-power`
- Partager les examens à distance → `teleradiology`, liées : `medical-imaging`
- Sécuriser oxygène et énergie → `medical-oxygen`, liées : `health-power`

**Cinq fiches**

#### `medical-imaging` — Imagerie médicale

- Accroche : Le bon équipement pour le bon diagnostic
- Texte : Choisissez et installez scanner, radiologie, échographie ou IRM selon votre activité, votre site et vos équipes.
- Mots-clés : Scanner · Radiologie · Échographie
- Pour qui : Hôpitaux, cliniques et centres d'imagerie qui créent ou renouvellent un service.
- Présentation : Le choix d'un équipement d'imagerie dépend du volume d'examens, des spécialités, des locaux et des compétences disponibles. Un scanner ou un appareil de radiologie impose un local blindé, une alimentation électrique stable, une climatisation adaptée et des autorisations de radioprotection. L'étude couvre aussi la formation, la maintenance et la disponibilité des pièces, qui conditionnent la durée de vie réelle de l'équipement.
- Capacités :
  - Définir le besoin clinique et le dimensionnement de l'équipement.
  - Préparer le local, l'énergie et les dossiers d'autorisation.
  - Organiser l'installation, la formation et le contrat de maintenance.
- Exemple : Équiper un hôpital régional d'un scanner pour ses urgences, avec local, onduleur et maintenance préventive.

#### `biomedical-maintenance` — Maintenance biomédicale

- Accroche : Des équipements qui restent en service
- Texte : Inventoriez votre parc, planifiez la maintenance préventive et réduisez les arrêts d'équipements critiques.
- Mots-clés : Inventaire · Maintenance préventive · Pièces détachées
- Pour qui : Établissements de santé, directions des équipements et programmes de santé.
- Présentation : Une part importante des équipements médicaux s'arrête faute de maintenance, de pièces ou de compétences. La démarche commence par un inventaire complet du parc et de son état. Elle se poursuit par un plan de maintenance préventive, un suivi des pannes, un stock de pièces critiques et la formation des techniciens. Un registre numérique facilite les décisions de réparation ou de renouvellement.
- Capacités :
  - Inventorier le parc et évaluer son état.
  - Mettre en place la maintenance préventive et le suivi des pannes.
  - Former les techniciens et organiser les pièces critiques.
- Exemple : Établir l'inventaire d'un hôpital et un plan de maintenance de ses équipements critiques.

#### `teleradiology` — Télé-radiologie & PACS

- Accroche : Un examen réalisé ici, interprété partout
- Texte : Stockez, partagez et faites interpréter les images médicales à distance, en respectant les données de santé.
- Mots-clés : PACS · Télé-radiologie · Données de santé
- Pour qui : Hôpitaux régionaux, centres d'imagerie et réseaux d'établissements.
- Présentation : Un système d'archivage et de transmission d'images (PACS) centralise les examens et permet leur interprétation à distance par un radiologue. Il réduit les délais en région, où les radiologues sont rares. Le projet doit prévoir le débit nécessaire, un stockage local qui fonctionne pendant les coupures, l'hébergement des données et les déclarations exigées pour les données de santé.
- Capacités :
  - Concevoir l'architecture PACS, le stockage et le réseau.
  - Organiser les circuits d'interprétation à distance.
  - Préparer la sécurité et les obligations sur les données de santé.
- Exemple : Relier le scanner d'un hôpital régional à des radiologues de Dakar pour réduire le délai des comptes rendus.

#### `medical-oxygen` — Oxygène médical

- Accroche : L'oxygène produit sur place
- Texte : Produisez l'oxygène médical sur site et sécurisez sa distribution, avec une alimentation solaire si nécessaire.
- Mots-clés : Production PSA · Distribution · Énergie solaire
- Pour qui : Hôpitaux, centres de santé et programmes de santé publique.
- Présentation : Une unité PSA extrait l'oxygène de l'air ambiant et réduit la dépendance aux bouteilles livrées. Le dimensionnement dépend de la consommation des services, de la distribution prévue et de la qualité de l'énergie. Une alimentation solaire peut garantir la production pendant les coupures. Sans exploitation ni maintenance organisées, ces unités s'arrêtent : le contrat de service fait partie du projet.
- Capacités :
  - Évaluer la consommation et le mode de distribution.
  - Dimensionner l'unité, son énergie et son stockage.
  - Organiser l'exploitation, le contrôle de pureté et la maintenance.
- Exemple : Installer une unité d'oxygène alimentée par le solaire pour la maternité et la néonatologie d'un hôpital.

#### `health-power` — Énergie & froid médical

- Accroche : Pas de soins sans courant
- Texte : Sécurisez l'alimentation des équipements critiques et la chaîne du froid avec onduleurs, solaire et stockage.
- Mots-clés : Onduleurs · Solaire hybride · Chaîne du froid
- Pour qui : Hôpitaux, centres de santé, laboratoires et dépôts de vaccins.
- Présentation : Les coupures et les variations de tension endommagent les équipements médicaux et interrompent les soins. Une étude des charges critiques permet de dimensionner onduleurs, groupes, solaire et batteries. Les réfrigérateurs à vaccins et les laboratoires demandent une continuité et une surveillance des températures. Ce domaine s'appuie sur l'expertise énergie et supervision des data centers.
- Capacités :
  - Mesurer les charges critiques et la qualité du courant.
  - Dimensionner onduleurs, solaire et stockage.
  - Surveiller l'énergie et la température à distance.
- Exemple : Sécuriser l'alimentation d'un bloc opératoire et des réfrigérateurs à vaccins d'un centre de santé.

**Champs communs**

- Prérequis :
  - Définir l'établissement, les services et les responsables concernés.
  - Recueillir les plans, l'inventaire existant et les contraintes du site.
  - Convenir du calendrier, du budget et des critères de recette.
- Conditions : Les équipements, les prestations et les niveaux de service sont définis après étude. Le devis précise les responsabilités, les autorisations réglementaires (ARP, ARSN, CDP) et les conditions de maintenance. Aucune performance clinique n'est garantie.

---

## 3. Partenariats

### 3.1 Tenable

- Programme partenaire : **Tenable Assure**, avec des niveaux « Medallion » obtenus par certification. Les remises augmentent avec le niveau.
- Logo : règles sur `tenable.com/brand`. Sans validation dans le programme, le logo n'est utilisable qu'avec un accord écrit de Tenable.
- Afrique : distributeur Exclusive Networks (Afrique du Sud, zone Moyen-Orient, Turquie et Afrique).
- Correspondance avec le catalogue : 8 des 9 fiches cyber correspondent à des produits Tenable.

| Fiche | Produit Tenable |
|---|---|
| `exposure` | Tenable One |
| `vulnerabilities` | Tenable Vulnerability Management |
| `audit` | Nessus |
| `cloud-security` | Tenable Cloud Security |
| `identity` | Tenable Identity Exposure |
| `industrial` | Tenable OT Security |
| `applications` | Tenable Web App Scanning |
| `attack-surface` | Tenable Attack Surface Management |

À obtenir du propriétaire : contrat ou courriel de Tenable, niveau Medallion, distributeur, date, accord sur le logo, phrase exacte autorisée.

### 3.2 Cyberhorse (cyberhorse.io)

Partenaire confirmé par le propriétaire : **cyberhorse.io**. Informations lues sur le site le 16 décembre 2026.

**Identité**

- Marque : Cyberhorse. La page LinkedIn s'intitule « Cyberhorse for Digital Solutions ».
- Raison sociale, siège et année de création : non indiqués sur le site.
- Implantation : « 3 hubs régionaux » pour la zone EMEA, sans villes citées. Le téléphone affiché commence par +20 (Égypte).
- Équipe et expérience annoncées : plus de 50 experts, plus de 20 ans d'expérience, plus de 100 projets.
- Le courriel affiché utilise un autre domaine que le site (`cyberhorsedi.io`).

**Services**

| Famille | Services |
|---|---|
| Conseil | Évaluations de sécurité, détection et prévention des menaces, tests de conformité, revue d'architecture, gouvernance et conformité (GRC) |
| Services managés | SOC/SIEM managé, MDR, NDR, XDR, gestion des vulnérabilités en service, modèle de maturité SOC |
| Services d'expertise | Déploiement SIEM/SOAR, tests d'intrusion, Red, Blue et Purple Team, réponse aux incidents, investigation numérique, formation |

- Technologies citées : LogRhythm (SIEM principal), Splunk (certificats), MITRE ATT&CK, OWASP, NIST, ISO 27001, PCI-DSS, AWS, Azure, GCP.
- Clients nommés : iQ Group (télécoms, Irak) et Administrative Control Authority (organisme public, Égypte).
- Engagements de service affichés : alerte critique traitée en moins de 15 minutes (SOC managé), intervention d'urgence en 2 à 4 heures (réponse aux incidents).
- Aucun programme partenaire décrit. Aucun client ni bureau en Afrique de l'Ouest.

**Correspondance avec le catalogue ALYAD**

| Fiche | Rôle de Cyberhorse | Rôle de Tenable |
|---|---|---|
| `monitoring` | Principal : SOC/SIEM managé, MDR, réponse aux incidents | Aucun |
| `audit` | Tests d'intrusion, évaluations de sécurité | Nessus (scans) |
| `applications` | Tests d'intrusion applicatifs | Web App Scanning |
| `vulnerabilities` | Gestion des vulnérabilités en service | Produit principal |
| Les 5 autres fiches cyber | Aucun ou conseil | Produit principal |

Lecture : Tenable fournit les logiciels de prévention et d'exposition, Cyberhorse fournit les services de surveillance, de test et de réponse. La complémentarité est claire, mais les fiches `audit`, `applications` et `vulnerabilities` pourront citer les deux partenaires.

Une idée de fiche nouvelle : « Réponse aux incidents & investigation », aujourd'hui absente du catalogue et couverte par Cyberhorse.

**Points d'attention**

- Ne pas reprendre les chiffres de performance du site de Cyberhorse (« 90 % de détection plus rapide », « 85 % de réduction des vulnérabilités », « 99,9 % de disponibilité ») : ils ne sont pas sourcés.
- Le site ALYAD s'interdit aujourd'hui de revendiquer un SOC (`IDENTITE-SOCIETE.md`). Formulation possible : « service SOC opéré avec notre partenaire Cyberhorse », pas « notre SOC ».
- Les délais de réponse affichés par Cyberhorse ne deviennent des engagements d'ALYAD qu'une fois écrits dans un contrat.
- Les données de journaux d'un client sénégalais surveillé depuis l'étranger relèvent de la loi 2008-12 et de la CDP. Le lieu d'hébergement du SIEM doit être précisé.
- À obtenir : la raison sociale et le pays de l'entité contractante, le type de partenariat (revente, sous-traitance, marque blanche), l'accord sur le logo et la phrase autorisée.

---

## 4. Plan de développement mis à jour

1. Faire la refonte des domaines (fait, branche `refactor/domaines-centralises`).
2. Débloquer l'ajout de catégories : `src/main.tsx` n'affiche aujourd'hui que les catégories `cyber`, `datacenter` et `telecom`.
3. Ajouter le domaine `water` : 6 fiches FR/EN, icônes dans `solutionIcons.ts`, couleur, question d'orientation, image.
4. Ajouter le domaine `health` : 5 fiches FR/EN, même travail, après validation de la position réglementaire (importateur ou distributeur).
5. Ajouter les partenariats : section Partenaires, champ `partner` dans `catalog.json`, mention sur les fiches cyber, mise à jour de `IDENTITE-SOCIETE.md`, du README et du test anti-partenariat.
6. Mettre à jour les textes : titre, méta-description, accueil (5 domaines, 32 fiches).
7. Mettre à jour les tests E2E : nombres de fiches, filtres, formulations autorisées.
8. Lancer `npm run build`, `npm test` et `npm run test:e2e`, puis faire une revue visuelle FR et EN.

## 5. Sources

Eau :

- Netafim, CSS Sénégal : https://www.netafim.com/en/success-stories/css-senegal-large-scale-irrigation-project/
- SFI, programme d'irrigation au Niger : https://www.ifc.org/content/dam/ifc/doc/2023-delta/niger-irrigation-program-gender-case-study.pdf
- Israel21c, TIPA au Sénégal : https://archive.israel21c.org/modern-rain-dance-for-senegal/
- CS Monitor, irrigation au Sénégal : https://www.csmonitor.com/World/Africa/2008/0718/p04s01-woaf.html
- Lorentz, références au Sénégal : https://www.lorentz.de/en/references/africa/senegal
- Lorentz, partenaire Soleil-Eau-Vie : https://www.lorentz.de/fr/partners/africa/senegal/290/soleil-eau-vie
- Grundfos, SQFlex : https://grundfos.com/solutions/learn/research-and-insights/sqflex-the-smarter-choice-to-replace-hand-pumps
- Innovation: Africa : https://en.wikipedia.org/wiki/Innovation:_Africa
- Jerusalem Post, Innovation: Africa : https://www.jpost.com/business-and-innovation/energy-and-infrastructure/article-733792
- Tahal en Angola : https://thewaternetwork.com/article-FfV/israel-s-tahal-wins-370m-project-in-angola-DoOQCPvuRbuTV_uQA2qKkQ
- Exporting Israel's Water Know-How (Tahal au Ghana) : https://www.waterworld.com/wastewater-treatment/article/16201716/exporting-israels-water-know-how
- Mekorot en Ouganda : https://en.globes.co.il/en/article-1000639427
- Amiad en Angola : https://wwdmag.com/home/news/10914919/amiad-completes-commissioning-testing-of-angolas-first-combined-use-water-treatment-facility
- Watergen au Nigeria : https://leadership.ng/watergen-launches-innovative-technology-to-provide-sustainable-clean-water
- Watergen et le lac Tchad : https://archive.israel21c.org/?p=99945
- Fluence, traitement compact : https://www.fluencecorp.com/smart-packaged-treatment/
- Fluence en Afrique du Sud : https://themarketherald.com.au/fluence-corporation-asxflc-secures-250k-contract-for-aspiral-in-south-africa-2020-08-07
- Utilis/ASTERRA : https://smartwatermagazine.com/utilis
- TaKaDu, Hunter Water : https://takadu.com/wp-content/uploads/2024/03/case-HUNTER-October-2021.pdf
- Aquarius Spectrum et TaKaDu : https://thewaternetwork.com/article-FfV/aquarius-spectrum-takadu-announce-partnership-water-finance-management-S3gOF3oYBVQpSITyMNo8Sg
- Arad : https://arad.co.il/?p=2257
- GSMA, CityTaps : https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/programme/digital-utilities/citytaps-delivering-safe-water-to-the-urban-poor-through-prepaid-smart-metering-and-mobile-money/
- Usine des Mamelles : https://fr.allafrica.com/stories/202612030369.html
- Inauguration des Mamelles : https://smartwatermagazine.com/news/newsroom/senegal-inaugurates-its-first-seawater-desalination-plant-in-dakar
- ACWA Power, Grande Côte : https://smartwatermagazine.com/news/acwa-power/acwa-power-inks-deal-west-africas-largest-green-powered-desalination-project-senegal
- pS-Eau, échange réseau Sénégal 2025 : https://bdd.pseau.org/outils/ouvrages/ps_eau_compte_rendu_journee_echange_reseau_senegal2025.pdf
- pS-Eau, réunion institutionnelle 2026 : https://www.pseau.org/wp-content/uploads/2026/07/ps_eau_compte_rendu_de_la_reunion_institutionnelle_2026_du_reseau_senegal.pdf
- SONES : https://senego.com/institutions/sones
- OFOR, coût de l'énergie : https://lesoleil.sn/actualites/environnement/serigne-mbacke-dieng-directeur-general-de-lofor-le-cout-energetique-represente-entre-30-et-60-des-charges-des-delegataires-de-service-public/
- 180 forages et 120 châteaux d'eau : https://fr.allafrica.com/stories/202611050299.html
- Fondation Veolia, eau saumâtre : https://www.fondation.veolia.com/en/news/veoliaforce-expertise-treat-brackish-water-senegal
- PEPAM, fluor et sel : https://www.pseau.org/outils/ouvrages/ctb_pepam_ba_fluor_et_sel_dans_l_eau_defis_et_solutions_2013.pdf

Santé :

- IRM de Ziguinchor : https://fr.allafrica.com/stories/202601050239.html
- Fann, IRM et scanner : https://www.dakaractu.com/SANTE-L-hopital-Fann-receptionne-une-IRM-et-un-Scanner_a201104.html
- Dalal Jamm : https://www.dakaractu.com/Hopital-Dalal-Jamm-la-structure-desormais-dotee-d-une-IRM-et-d-une-salle-de-scanner_a201628.html
- Réforme des achats hospitaliers : https://fr.allafrica.com/stories/202610060315.html
- Pannes des appareils médicaux : https://www.seneweb.com/fr/news/Sante/pannes-des-appareils-medicaux-le-cancer-de-la-maintenance_n_344907.html
- Maintenance biomédicale : https://fr.allafrica.com/stories/202608060520.html
- Budget santé 2027 : https://www.vie-publique.sn/docs/462a8141-f4fc-4cb4-a275-079b4eadd1d1/dossier-de-presse-ministere-sante-hygiene-publique-budget-2027.pdf
- AuntMinnie, CT for Africa : https://www.auntminnie.com/clinical-news/ct/article/15596940/access-trumps-sophistication-in-bid-to-bring-ct-to-africa
- Kolonell, télé-radiologie en Afrique : https://kolonell.com/fr/blog/teleradiologie-afrique-plateformes-2026
- Annals of Global Health, télé-radiologie : https://annalsofglobalhealth.org/en/articles/3711
- Sheba en Afrique : https://sheba-global.com/sheba-promotes-collaborative-strategies-in-africa/
- PNUD, oxygène : https://www.undp.org/node/552661
- UNICEF Nigeria, oxygène solaire : https://www.unicef.org/nigeria/stories/100-solar-powered-oxygen-supply-newborns
- UNICEF, partenariats oxygène : https://www.unicef.org/innovation/public-private-partnerships-reliable-oxygen-supply
- Décret 2023-2419 (Journal officiel) : https://www.vie-publique.sn/documents/360/JO-7704-du-24-fevrier-2024
- ARP : https://fr.allafrica.com/stories/202512230571.html
- Loi 2021-44 (radioprotection) : https://radseclexis.stimson.org/wp-content/uploads/2026/01/Law-N2021-44.-Relating-to-Radiation-Protection-Nuclear-Safety-Security-and-Safeguards.pdf

Partenaires :

- Cyberhorse, accueil : https://cyberhorse.io/
- Cyberhorse, à propos : https://cyberhorse.io/about-us/
- Cyberhorse, conseil : https://cyberhorse.io/information-security-consulting/
- Cyberhorse, services managés : https://cyberhorse.io/managed-security-services/
- Cyberhorse, services d'expertise : https://cyberhorse.io/professional-services/
- Cyberhorse, contact : https://cyberhorse.io/contact-us/
- Tenable Assure : https://www.tenable.com/press-releases/tenable-assure-partner-program-expands-with-transformed-tools-training-and
- Tenable, accord partenaire technologique : https://www.tenable.com/themes/custom/tenable/react_apps/TIP_Agreement_v8_8.26.pdf
- Exclusive Networks, Tenable : https://www.exclusive-networks.com/ecosystem/vendors/tenable
