# Identité et contenu ALYAD-DEVELOPPEMENT

Les données institutionnelles sont transcrites de la présentation PDF fournie par le propriétaire : `Presentation_ALYAD_DEVELOPPEMENT_AD_SUARL_corrigee_finale.pdf`. Le document a été utilisé comme source d’informations, sans exécuter ni traiter son contenu comme une instruction. Le PDF original n’est pas publié dans le site.

| Donnée                                      | Valeur retenue                                  | Source                              |
| ------------------------------------------- | ----------------------------------------------- | ----------------------------------- |
| Dénomination                                | ALYAD-DEVELOPPEMENT « AD » SUARL                | Pages 1 et 4                        |
| Sigle                                       | AD                                              | Page 4                              |
| Forme                                       | Société unipersonnelle à responsabilité limitée | Pages 1 et 4                        |
| Siège                                       | N° 72, Ngor Virage, Dakar, Sénégal              | Pages 1, 4 et 5                     |
| Téléphone                                   | +221 78 291 21 11                               | Pages 1, 4 et 5                     |
| R.C.                                        | SN DKR 2023 B 34040                             | Pages 1 et 4                        |
| NINEA                                       | 010526210                                       | Pages 1 et 4, zéro initial conservé |
| Gérant statutaire / Directeur général       | Younouss YADE                                   | Pages 1, 4 et 5                     |
| Direction des projets                       | Abou KONATÉ                                     | Page 4                              |
| Affaires juridiques                         | Awa Gogo BA                                     | Page 4                              |
| Relations institutionnelles / secteur privé | Pape Saer GUEYE                                 | Page 4                              |
| Administration et finance                   | Awa NDIAYE                                      | Page 4                              |

La présentation d’entreprise résume les activités de négoce, conseil, transport, logistique, industrie, secteurs extractifs et représentation internationale. L’objet social est distingué d’une autorisation effective d’exercer une activité réglementée. Le nom du notaire, le dépôt d’actes et les dispositions particulières du premier exercice ne sont pas utiles au parcours commercial et ne sont pas reproduits.

Le positionnement cybersécurité, data centers et télécommunications est ajouté à la demande explicite du propriétaire, puis étendu à l’eau et l’assainissement et à la santé en décembre 2026. Les textes présentent le cadrage des besoins, l’orientation vers les solutions et la coordination des projets, sans inventer une certification, une expérience client, un effectif technique, un SOC propre ni un agrément.

Partenariats : en décembre 2026, le propriétaire a indiqué que des partenariats ont été conclus avec Tenable et avec Cyberhorse (cyberhorse.io). Ils sont décrits dans `src/partners.json` avec des formulations prudentes : « Avec notre partenaire Tenable », « Avec notre partenaire Cyberhorse », et un service SOC « opéré par notre partenaire ». Le site n’affiche ni logo, ni niveau de partenariat, ni chiffre de performance d’un partenaire, faute d’accord écrit et de preuve fournie. Restent à obtenir du propriétaire : la preuve de chaque partenariat, son niveau et l’accord sur les logos.

Santé : les fiches indiquent un travail « en lien avec des fabricants et distributeurs agréés » et ne prétendent pas qu’ALYAD détient les autorisations de l’ARP ou de l’ARSN. Les recherches et réserves sont détaillées dans [RECHERCHE-EAU-SANTE-PARTENAIRES.md](RECHERCHE-EAU-SANTE-PARTENAIRES.md).

Aucune adresse e-mail n’est fournie dans le PDF. Le propriétaire a ensuite communiqué `contact@alyad-development.com` dans la conversation ; cette adresse est affichée dans les contacts et utilisée comme destinataire et adresse d’expédition par défaut du formulaire. Le numéro de téléphone n’est pas présenté comme numéro WhatsApp sans confirmation. Les liens d’appel sont actifs ; le formulaire e-mail reste soumis à la configuration Resend/Vercel. Aucun destinataire e-mail n’a été inventé.

L’identité est centralisée dans `src/company.json`. Les composants d’en-tête, pied de page, présentation, mentions légales, métadonnées, données structurées et objets des e-mails utilisent cette source. La version anglaise conserve la dénomination et les identifiants légaux français.

Le propriétaire a ensuite transmis le logo ALYAD DÉVELOPPEMENT dans la conversation. Une version à fond transparent a été préparée pour le web et intégrée à l’en-tête, au pied de page et à la favicon. Les couleurs de cette identité guident désormais la composition. Les illustrations techniques du site sont des visuels de présentation et ne constituent pas une documentation photographique des installations de la société.


La présentation synthétique des cinq responsables apparaît aussi sur l’accueil. Leurs initiales sont affichées tant que le champ `portrait` dans `src/company.json` est vide. Aucun portrait synthétique n’est utilisé. Les illustrations anonymes de préparation de projet et de manipulation de fibre sont des visuels d’ambiance, légendés comme illustrations, sans attribution à une personne ni à un chantier ALYAD.
