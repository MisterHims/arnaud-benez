// Voyages E.Leclerc case study, French (texts of the Claude Design mockup:
// keep the wording, in particular about the role)

const img = (name: string) => `/assets/works/voyages-leclerc/${name}`;

export const leclercFr = {
  meta: {
    title: 'Voyages E.Leclerc : un site de voyage qui évolue',
    description: 'Depuis 2018, le design du site de Voyages E.Leclerc et sa direction artistique : refontes et design system, optimisation par les données, nouvelle charte du réseau et outils pour les équipes marketing.',
    image: img('accueil.jpg'),
  },
  back: 'Toutes les réalisations',
  kicker: { label: 'Étude de cas', tag: 'Voyages E.Leclerc - E-commerce et direction artistique' },
  title: 'Un site de voyage qui évolue, refonte après refonte',
  lead: 'Depuis 2018, je conçois le site de Voyages E.Leclerc et sa direction artistique, au sein du service e-commerce : refontes et design system, optimisation continue par les données, puis la nouvelle charte du réseau et des outils pour les équipes.',
  summary: [
    { label: 'En bref', text: 'Le design et la direction artistique de Voyages E.Leclerc, côté annonceur, depuis 2018.' },
    { label: 'Le défi', text: 'Faire évoluer un site de voyage à fort trafic, et garder une marque cohérente du site aux vitrines de plus de 230 agences.' },
    { label: 'Ce que ça montre', text: 'Des décisions guidées par les données, une nouvelle charte pour tout le réseau, des outils qui rendent les équipes autonomes.' },
  ],
  facts: {
    role: { label: 'Rôle', value: 'Product Designer UI/UX et directeur artistique, côté annonceur' },
    details: [
      { title: 'Design', text: 'pages, ligne graphique, design system' },
      { title: 'Direction artistique', text: 'charte, campagnes, vidéos' },
      { title: 'Accompagnement', text: 'd’un graphiste, puis d’un développeur full-stack' },
      { title: 'Collaboration', text: 'avec l’agence de développement Theta, devenue Travel Tech Factory' },
    ],
    items: [
      { label: 'Période', value: 'Depuis juin 2018' },
      { label: 'Équipe', value: 'Service e-commerce, passé de 6 à 11 personnes - agence Travel Tech Factory' },
    ],
    toolsLabel: 'Outils',
    tools: ['Figma', 'Contentsquare', 'Kameleoon', 'React', 'Photoshop'],
  },
  hero: [
    { src: img('accueil.jpg'), label: 'Accueil du site', pos: 'center top' },
    { src: img('fiche-produit.jpg'), label: 'Fiche produit', pos: 'center top' },
    { src: img('charte-couverture.jpg'), label: 'Charte de communication' },
    { src: img('charte-templates-modulables.jpg'), label: 'Affichage en agence' },
    { src: img('resultats-recherche.jpg'), label: 'Résultats de recherche', pos: 'center top' },
    { src: img('charte-site-gelules.jpg'), label: 'Site web et gélules' },
  ],
  context: {
    eyebrow: '01 - Contexte',
    title: 'Le voyage d’une grande enseigne',
    paragraphs: [
      'Voyages E.Leclerc, c’est le voyage de l’enseigne : un réseau de plus de 230 agences et une agence de voyage en ligne. Le site vend des séjours, des circuits et des week-ends, avec des offres qui changent sans cesse : Offres Choc, Ventes Flash, ventes privées.',
      'J’y travaille depuis 2018, au sein du service e-commerce : le design du site, la direction artistique, les outils des équipes, et l’accompagnement d’un graphiste, puis d’un développeur full-stack.',
    ],
    facts: [
      { label: 'L’enseigne', value: 'Voyages E.Leclerc : plus de 230 agences et une agence de voyage en ligne' },
      { label: 'Le service', value: 'E-commerce, passé de 6 à 11 personnes, en lien avec le marketing et la production' },
      { label: 'Les partenaires', value: 'Theta, devenue Travel Tech Factory, pour le développement' },
    ],
    career: {
      label: 'Plus de huit ans, plusieurs postes en un',
      text: 'Je suis resté parce que le poste n’a jamais cessé de changer : chaque étape a apporté un nouveau terrain, de nouvelles responsabilités, et un site à repenser.',
      steps: [
        { title: 'L’équipe grandit', text: 'Le service e-commerce passe de 6 à 11 personnes : de nouveaux profils à intégrer et à coordonner.' },
        { title: 'Le périmètre s’élargit', text: 'Du design du site à la direction artistique de la marque : campagnes, vidéos, live shopping, puis la charte du réseau.' },
        { title: 'J’accompagne l’équipe', text: 'J’accompagne d’abord un graphiste, puis un développeur full-stack, en plus de mon rôle de designer.' },
        { title: 'Un nouveau site, un nouveau domaine', text: 'Plusieurs refontes successives, et le passage de leclercvoyages.com à voyages.leclerc.' },
        { title: 'Le partenaire technique évolue', text: 'L’agence Theta devient Travel Tech Factory : de nouveaux interlocuteurs et une collaboration qui se réinvente.' },
        { title: 'Au contact du groupe', text: 'Pendant le Covid, des collaborations ponctuelles avec les équipes créatives du Mouvement E.Leclerc, qui élargissent ma vision de la marque.' },
        { title: 'Nouvelle direction', text: 'Une nouvelle direction et de nouvelles orientations pour le service e-commerce.' },
        // Hypothesis in the mockup ("de l'offre ou de la marque"): hidden until confirmed
        { title: 'Nouveau cap', text: 'Un repositionnement de l’offre ou de la marque qui a relancé les projets.', draft: true },
      ],
    },
    chapters: [
      { id: 'site', chapter: 'Chapitre 1', title: 'Le site', text: 'Refontes successives et amélioration continue' },
      { id: 'charte', chapter: 'Chapitre 2', title: 'La charte 2025-2026', text: 'Diriger la nouvelle identité du réseau' },
      { id: 'outils', chapter: 'Chapitre 3', title: 'Les outils', text: 'Rendre les équipes marketing autonomes' },
    ],
  },
  site: {
    chapter: 'Chapitre 1',
    name: 'Le site',
    title: 'Refontes successives et amélioration continue',
    lead: 'Faire évoluer un site de voyage à fort trafic, refonte après refonte, en s’appuyant sur les données.',
    text: 'Le site a connu plusieurs refontes depuis 2018 ; la dernière est encore en phase d’itération. Plutôt qu’un grand soir, une évolution continue : chaque version s’appuie sur ce que les données ont appris de la précédente.',
    beforeAfter: [
      { src: img('accueil-mai-2024-archive.jpg'), label: 'Mai 2024', pos: 'center top' },
      { src: img('accueil.jpg'), label: 'Aujourd’hui', pos: 'center top' },
    ],
    beforeAfterCaption: 'L’accueil en mai 2024 (archive Wayback Machine) et aujourd’hui.',
    steps: [
      { title: 'Benchmarks et ligne graphique', text: 'Des benchmarks concurrentiels, puis une nouvelle ligne graphique pour le site.' },
      { title: 'Les pages qui convertissent', text: 'Conception UI/UX de l’accueil, des résultats, de la fiche produit et du tunnel de réservation.' },
      { title: 'Un design system', text: 'Une base commune de composants et de règles pour toutes les pages du site.' },
      { title: 'L’optimisation continue', text: 'Analyse des comportements, A/B tests, data layers, SEO (rédaction de textes comprise) et accessibilité RGAA.' },
    ],
    figma: {
      label: 'Dans Figma',
      text: 'Les maquettes des pages qui convertissent, de l’accueil au tunnel de réservation. Faites défiler chaque aperçu.',
      tool: 'Figma',
      previews: [
        { src: img('figma-accueil.jpg'), title: 'Accueil', alt: 'Maquette Figma : Accueil', width: 1050, height: 1723 },
        { src: img('figma-resultats.jpg'), title: 'Résultats de recherche', alt: 'Maquette Figma : Résultats de recherche', width: 1050, height: 1231 },
        { src: img('figma-fiche-produit.jpg'), title: 'Fiche produit', alt: 'Maquette Figma : Fiche produit', width: 1050, height: 1231 },
        { src: img('figma-tunnel.jpg'), title: 'Tunnel de réservation', alt: 'Maquette Figma : Tunnel de réservation', width: 1568, height: 1231 },
      ],
    },
    videoHero: {
      label: 'Nouveau : le hero vidéo de l’accueil',
      title: 'Donner envie de partir dès la première seconde',
      text: 'Sur ordinateur, le haut de la page d’accueil devient un diaporama de vidéos d’ambiance : une plage, un lagon, une terrasse au soleil. J’ai conçu les maquettes et rédigé les spécifications, puis suivi la recette avec l’équipe de développement jusqu’à la mise en production.',
      video: { src: img('hero-video.mp4'), poster: img('hero-video-poster.jpg'), label: 'Le hero vidéo de la page d’accueil, en ligne' },
      videoCaption: 'Après : en ligne sur la page d’accueil, novembre 2026',
      before: { src: img('accueil-avant-hero-video.jpg'), label: 'L’accueil avant le hero vidéo', alt: 'L’accueil avant le hero vidéo : carrousel d’offres et moteur de recherche à onglets' },
      beforeCaption: 'Avant : un carrousel d’offres',
      changesLabel: 'Ce qui a changé',
      changes: [
        { title: 'De la promotion à l’envie', text: 'Avant, le haut de page faisait défiler des offres : une destination, un prix « dès 1 199 € », une pastille Offre Choc. Désormais, des vidéos d’ambiance donnent envie de partir avant de parler de prix.' },
        { title: 'Une recherche plus directe', text: 'Quatre onglets de produits, des sous-onglets et quatre champs sous l’image laissent place à une seule barre, destination et date, posée au cœur du visuel.' },
        { title: 'La confiance dès l’arrivée', text: 'Petits prix, plus de 30 000 offres, paiement en plusieurs fois : les arguments clés s’affichent directement sur le hero.' },
      ],
      work: [
        { title: 'Le design', text: 'Diaporama avec flèches au survol, pause et puces ; voile et dégradé revus ; titre et traits décoratifs repositionnés ; liens du dessus sans séparateurs, chacun sur un fond légèrement marqué.' },
        { title: 'Le pilotage dans le CMS', text: 'Jusqu’à 4 vidéos, défilement automatique ou non, durée par vidéo, titre propre à chaque vidéo, période de diffusion, et l’intensité du voile sombre réglable vidéo par vidéo.' },
        { title: 'La recette', text: 'Retours sur les ombres et les arguments clés, flèches et puces masquables. J’ai aussi repéré qu’une vidéo reprenait là où elle s’était arrêtée : chacune repart désormais de zéro.' },
      ],
      weight: {
        label: 'Le poids d’une vidéo de 10 s',
        offScale: 'hors échelle',
        rows: [
          { label: 'Source de banque d’images, 4K', value: '181 Mo', width: null },
          { label: 'MP4, ancienne version', value: '4,6 Mo', width: 100 },
          { label: 'MP4 optimisé', value: '3,0 Mo', width: 65 },
          { label: 'WebM VP9', value: '2,2 Mo', width: 48 },
        ],
        note: 'Ma spécification d’encodage : MP4 en repli, WebM en priorité, avec les réglages HandBrake pour l’équipe contenu. Soit 27 % de moins que le MP4 optimisé.',
      },
      quality: {
        label: 'Sans rien sacrifier',
        items: [
          { title: 'Accessible', text: 'Vidéos décoratives ignorées des lecteurs d’écran, bouton pause toujours présent : audit RGAA du hero conforme sur les 10 points vérifiés.' },
          { title: 'Rapide', text: 'L’image s’affiche d’abord et sert de repli : sur mobile, en « réduire les animations », en connexion lente ou si la vidéo tarde. LCP mesuré à 1,04 s.' },
        ],
      },
    },
    loader: {
      label: 'Un détail du tunnel : le loader',
      title: 'Faire patienter avec le logo',
      text: 'Avant d’entrer dans le tunnel de réservation, le site interroge les prix et les disponibilités en temps réel : quelques secondes d’attente. Plutôt qu’un indicateur générique, j’ai animé le logo Voyages E.Leclerc dans After Effects, exporté en Lottie pour le web.',
      items: [
        { title: 'Le logo se construit', text: 'Le cercle tourne puis se ferme, la vague monte, le soleil se lève, et tout repart : l’attente devient un petit récit de vacances.' },
        { title: 'Léger et net', text: 'Une animation vectorielle plutôt qu’une vidéo : nette à toutes les tailles et rapide à charger.' },
        { title: 'Une première version en code', text: 'Avant After Effects, une version animait directement le SVG du logo en JavaScript.' },
      ],
      video: { src: img('loader.mp4'), poster: img('loader-poster.jpg'), label: 'Animation du loader, boucle complète' },
      videoCaption: 'La boucle, 13 s',
      inSite: { src: img('loader-site.png'), label: 'Le loader dans le site' },
      inSiteCaption: 'Dans le site, avant le tunnel',
    },
    loop: {
      label: 'Une boucle d’amélioration continue',
      again: 'Et on recommence',
      steps: [
        { title: 'Observer', text: 'Contentsquare : heatmaps et sessions' },
        { title: 'Tester', text: 'A/B tests avec Kameleoon' },
        { title: 'Mesurer', text: 'Data layers pour suivre chaque parcours' },
        { title: 'Ajuster', text: 'Design system, SEO, accessibilité RGAA' },
      ],
    },
    // "Résultats" block of the mockup ("Chiffres à venir"): no figures yet,
    // hidden until they are available
  },
  charter: {
    chapter: 'Chapitre 2',
    name: 'La charte 2025-2026',
    title: 'Diriger la nouvelle charte d’un réseau de plus de 230 agences',
    lead: 'De l’accessibilité des couleurs aux templates des vitrines.',
    text: 'Directeur artistique et principal décisionnaire de cette charte, j’en ai fixé les orientations (tendances à suivre, contraintes, cohérence avec les offres) et tranché ce qui fonctionnait ou non.',
    facts: [
      { label: 'La charte', value: '45 pages : éléments de base, offres et événements, supports imprimés, supports digitaux' },
      { label: 'Mon rôle', value: 'Directeur artistique et principal décisionnaire' },
    ],
    decisionsLabel: 'Arbitrages clés',
    decisions: [
      { src: img('charte-couleur-secondaire.jpg'), title: 'Une couleur secondaire accessible', text: 'L’orange d’origine n’était pas accessible : sa perception varie d’une personne à l’autre et il pose problème aux personnes déficientes visuelles ou albinos. Il a été modifié.' },
      { src: img('charte-typographie.jpg'), title: 'Inter en typographie primaire', text: 'Inter devient la typographie primaire de la charte, sur le site comme sur les supports imprimés.' },
      { src: img('charte-bandeau.jpg'), title: 'Un bandeau événementiel repensé', text: 'Live shopping, Offre Choc, Vente Flash : prévu en bas des supports, le bandeau a été repositionné.' },
      { src: img('charte-terrain.jpg'), title: 'Partir de la réalité du terrain', text: 'Beaucoup d’agences du réseau réalisent elles-mêmes une partie de leur communication, avec des compétences graphiques limitées : certaines contraintes ont été simplifiées.' },
      { src: img('charte-template-partenaires.jpg'), title: 'Un template pour les partenaires', text: 'Plutôt que de laisser chaque tour-opérateur concevoir librement ses flyers pour les vitrines, un template dédié.' },
      { src: img('charte-templates-modulables.jpg'), title: 'Des templates modulables', text: 'Des formats qui s’adaptent à la longueur du contenu, très variable d’une offre à l’autre : un hôtel ou un circuit sur plusieurs destinations.' },
      { src: img('charte-newsletters.jpg'), title: 'Des newsletters plus légères', text: 'Les images PNG proposées, trop lourdes, pénalisaient l’affichage dans certaines boîtes de réception : elles ont été remplacées.' },
      { src: img('charte-hugeicons.jpg'), title: 'Hugeicons, une bibliothèque pour tout', text: 'J’ai proposé et porté le choix de Hugeicons plutôt que des icônes dessinées sur mesure : plus de 60 000 icônes en 10 styles, adaptées à toutes les créations, et une API et de nombreux formats (SVG, React, police d’icônes) qui simplifient la vie des développeurs comme des graphistes.', pos: 'left top' },
    ],
    pagesLabel: 'Quelques pages de la charte',
    pages: [
      { src: img('charte-couverture.jpg'), label: 'Couverture' },
      { src: img('charte-palette.jpg'), label: 'Palette numérique' },
      { src: img('charte-pastilles.jpg'), label: 'Pastilles des offres' },
      { src: img('charte-brochure.jpg'), label: 'Brochure' },
      { src: img('charte-site-gelules.jpg'), label: 'Site web et gélules' },
      { src: img('charte-reseaux-sociaux.jpg'), label: 'Réseaux sociaux' },
      { src: img('charte-stories.jpg'), label: 'Stories' },
      { src: img('charte-trame.jpg'), label: 'Trame de présentation' },
    ],
  },
  tools: {
    chapter: 'Chapitre 3',
    name: 'Les outils',
    title: 'Rendre les équipes marketing autonomes',
    lead: 'Kits emailing, templates vidéo, habillage du live shopping.',
    text: 'Le service e-commerce travaille avec les services marketing et production, qui produisent en continu des offres, des e-mails et des vidéos à partir des fichiers de nombreux prestataires. Mon objectif : leur donner des outils pour avancer sans attendre un graphiste.',
    video: {
      label: 'Template vidéo',
      badge: 'Avant l’IA générative',
      title: 'Des clips animés, sans designer',
      text: 'Un template Photoshop pour les équipes marketing qui ne disposent pas de designer. Elles n’ont qu’à remplacer les images et les textes dans le fichier : l’intro du logo, le bandeau défilant, le prix et la pastille s’animent tout seuls.',
      steps: [
        'Ouvrir le fichier Photoshop du format voulu, paysage ou portrait.',
        'Remplacer les images et les textes : destination, prix, bandeau, mentions.',
        'Exporter : toutes les animations suivent automatiquement.',
      ],
      note: 'Conçu avant l’arrivée de l’IA générative, puis mis à jour avec la nouvelle charte : les deux clips ci-contre en sont la version actuelle, avec deux offres différentes.',
      landscape: { src: img('clip-paysage.mp4'), poster: '/assets/works/leclerc-outils.jpg', label: 'Paysage, 16:9' },
      portrait: { src: img('clip-portrait.mp4'), poster: img('clip-portrait-poster.jpg'), label: 'Portrait, 9:16' },
    },
    emailing: {
      label: 'Kits emailing',
      title: 'Des e-mails qui s’affichent bien partout',
      paragraphs: [
        'Pour la chargée de trafic web, des kits d’e-mails prêts à transmettre au prestataire qui les envoie sur sa propre base d’adresses.',
        'Je les ai d’abord codés moi-même, de A à Z, en tenant compte des contraintes de chaque messagerie. Je suis ensuite passé à Stripo à sa sortie, avec toute cette expérience derrière moi.',
      ],
      steps: [
        'Des modules à assembler : en-tête, offre phare, cartes produits, bannière, réassurance.',
        'Une version mobile pensée à part, pas seulement rétrécie.',
        'Un rendu vérifié d’une messagerie à l’autre, jusqu’aux modes clair et sombre d’Outlook.',
      ],
      note: 'Exemple : la campagne Grèce de janvier 2024. Faites défiler les deux aperçus.',
      desktop: { src: img('emailing-ordinateur.jpg'), label: 'Ordinateur, 600 px', width: 1050, height: 4594 },
      mobile: { src: img('emailing-mobile.jpg'), label: 'Mobile', width: 780, height: 11078 },
    },
    live: {
      label: 'Live shopping',
      title: 'L’habillage d’une émission en direct',
      text: 'Chaque live shopping présente une offre en direct sur le site, avec un présentateur et un invité du tour-opérateur. J’en ai conçu l’habillage vidéo, au format vertical.',
      steps: [
        'Un opening qui fait patienter avant le direct : paysages de la destination, bandeau défilant, messages qui changent (« Le live commence bientôt », « Départ imminent »).',
        'Une animation du vol aller, de Paris à Christchurch, pour situer la destination pendant l’émission.',
        'Un ending qui rappelle quand et où réserver l’offre.',
      ],
      note: 'Exemple : le live Nouvelle-Zélande, en extraits sans le son. Images et musiques libres de droits, ou fournies par les tour-opérateurs dont l’offre est présentée.',
      videos: [
        { src: img('live-opening.mp4'), poster: img('montages-video.jpg'), label: 'Opening' },
        { src: img('live-vol.mp4'), poster: img('live-vol-poster.jpg'), label: 'Vol aller' },
        { src: img('live-ending.mp4'), poster: img('live-ending-poster.jpg'), label: 'Ending' },
      ],
    },
    also: {
      label: 'Et à côté',
      items: ['Flyers promotions', 'Paiement en plusieurs fois avec Floa', 'Ventes privées', 'Brochures', 'Bannières', 'Montages vidéo'],
    },
  },
  next: { title: 'Questix', text: 'Concevoir et coder un produit de A à Z' },
};

export type LeclercContent = typeof leclercFr;
