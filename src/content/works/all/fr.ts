import { MEDIA } from '../media';
import type { AllWorksContent } from './types';

const DARK = '#0b0d10';
const WHITE = '#ffffff';

/** "Toutes mes réalisations" (texts of the Claude Design mockup) */
export const allWorksFr: AllWorksContent = {
  meta: {
    title: 'Toutes mes réalisations',
    description: 'Quinze ans de projets autour de l’e-commerce, du voyage et de la marque : cinq études de cas en détail, puis tout le reste, client par client.',
  },
  title: 'Réalisations',
  intro: 'Quinze ans de projets autour de l’e-commerce, du voyage et de la marque. D’abord cinq études de cas en détail, puis tout le reste, client par client.',
  toc: [
    { label: 'Études de cas', target: 'etudes-de-cas' },
    { label: 'Voyages E.Leclerc', target: 'clients' },
    { label: 'Delaveine', target: 'clients' },
    { label: 'Freelance', target: 'clients' },
    { label: 'Collaborations', target: 'clients' },
    { label: 'Projets personnels', target: 'personnels' },
    { label: 'École', target: 'ecole' },
  ],
  caseStudies: {
    eyebrow: '01 - Études de cas',
    title: 'Études de cas',
    intro: 'Cinq projets racontés en détail : le contexte, mon rôle, les décisions et ce qu’elles ont donné.',
    featured: {
      link: { slug: 'questix' },
      tag: 'Questix - Produit SaaS',
      badge: 'Projet phare',
      title: 'Questix : concevoir et coder un produit de A à Z',
      text: 'Une plateforme pour les maîtres du jeu et leurs joueurs, dont je porte le produit, le design et le front-end, sur ordinateur, tablette et mobile.',
      meta: [
        { label: 'Rôle', value: 'Co-fondateur - responsable produit, design et front-end' },
        { label: 'Période', value: 'Depuis 2023' },
        // Figure to confirm ("[~1 900 commits]" in the mockup)
        { label: 'En chiffres', value: '~1 900 commits dans un monorepo de 10 applications', draft: true },
      ],
      chips: ['Front-end', 'Next.js', 'Product design', 'Design system', 'Responsive'],
      slides: [
        { src: MEDIA.questix.app, label: 'Fiche de personnage', pos: '30% top' },
        { src: MEDIA.questix.pages, label: 'Maquette Pages', pos: 'left top' },
        { src: MEDIA.questix.loot, label: 'Maquette Loot', pos: '30% top' },
        { src: MEDIA.questix.assets, label: 'Maquette Assets', pos: 'left top' },
        { src: MEDIA.questix.campaignSettings, label: 'Réglages de campagne', pos: 'right top' },
      ],
    },
    rows: [
      [
        {
          link: { slug: 'voyages-leclerc', hash: 'site' },
          tag: 'Voyages E.Leclerc - Site',
          period: '2018 – aujourd’hui',
          title: 'Le site : refontes successives et amélioration continue',
          text: 'Faire évoluer un site de voyage à fort trafic, refonte après refonte, en s’appuyant sur les données.',
          role: 'Product Designer UI/UX et directeur artistique, côté annonceur',
          images: [
            { src: MEDIA.leclerc.homeMay2024, alt: 'Accueil du site en mai 2024', pos: 'center top', label: 'Mai 2024' },
            { src: MEDIA.leclerc.homeToday, alt: 'Accueil du site aujourd’hui', pos: 'center top', label: 'Aujourd’hui' },
          ],
          imageHeight: 'tall',
        },
        {
          link: { slug: 'voyages-leclerc', hash: 'charte' },
          tag: 'Voyages E.Leclerc - Marque',
          period: '2025 – 2026',
          title: 'Charte de communication d’un réseau de plus de 260 agences',
          text: 'Diriger la nouvelle charte, de l’accessibilité des couleurs aux templates des vitrines.',
          role: 'Directeur artistique et principal décisionnaire',
          images: [{ src: MEDIA.leclerc.charter, alt: '' }],
          imageHeight: 'tall',
        },
      ],
      [
        {
          link: { slug: 'voyages-leclerc', hash: 'outils' },
          tag: 'Voyages E.Leclerc - Outils',
          period: '2018 – aujourd’hui',
          title: 'Outiller les équipes marketing',
          text: 'Des kits et des templates qui rendent les équipes autonomes : e-mails, vidéos d’offres, live shopping.',
          role: 'UI/UX designer et directeur artistique',
          images: [{ src: MEDIA.leclerc.tools, alt: '', bg: WHITE }],
          imageHeight: 'short',
        },
        {
          link: { slug: 'delaveine' },
          tag: 'Delaveine - E-commerce',
          period: '2013 – 2015',
          title: 'Une boutique de mode, sur tous les écrans',
          text: 'Premier poste : le profil web d’une enseigne de prêt-à-porter masculin, mon premier site de bout en bout.',
          role: 'Infographiste et webdesigner',
          images: [{ src: MEDIA.delaveine.card, alt: '', pos: 'center 30%', bg: WHITE }],
          imageHeight: 'short',
        },
      ],
    ],
  },
  clients: {
    eyebrow: '02 - Par client',
    title: 'Client par client',
    intro: 'Tout le reste, rangé par client : les études de cas de chacun, puis ce que j’ai réalisé à côté.',
    alsoMadeLabel: 'Également réalisé',
    groups: [
      {
        logo: { name: 'Voyages-Leclerc', label: 'Voyages E.Leclerc', height: 40 },
        name: 'Voyages E.Leclerc',
        text: 'Le site, la marque et les outils des équipes marketing : plus de huit ans à faire grandir une agence de voyage en ligne, avec les agences du réseau et des partenaires externes.',
        meta: [
          { label: 'Secteur', value: 'Agence de voyages, réseau de plus de 260 agences et site e-commerce' },
          { label: 'Rôle', value: 'Product Designer UI/UX & directeur artistique' },
          { label: 'Période', value: 'Juin 2018 – aujourd’hui' },
          { label: 'Cadre', value: 'Emploi - service e-commerce, de 6 à 11 personnes' },
        ],
        caseStudiesLabel: 'Études de cas',
        studies: [
          { link: { slug: 'voyages-leclerc', hash: 'site' }, title: 'Le site : refontes successives et amélioration continue', subtitle: 'UI/UX, design system, A/B tests, SEO, accessibilité' },
          { link: { slug: 'voyages-leclerc', hash: 'charte' }, title: 'Charte de communication 2025-2026', subtitle: 'Direction artistique, système graphique, accessibilité' },
          { link: { slug: 'voyages-leclerc', hash: 'outils' }, title: 'Outiller les équipes marketing', subtitle: 'Kits emailing, templates vidéo, live shopping' },
        ],
        alsoMade: [
          { src: MEDIA.leclerc.posters, title: 'Affiches et flyers partenaires', caption: 'Vitrines des agences, template pour les tour-opérateurs', bg: DARK },
          { src: MEDIA.leclerc.brochures, title: 'Brochures', caption: 'Print', bg: DARK },
          { src: MEDIA.leclerc.newsletters, title: 'Newsletters', caption: 'Emailing', bg: DARK },
          { src: '', title: 'Flyers promotionnels', caption: 'Avec les services marketing et production', draft: true },
          { src: '', title: 'Bannières web', caption: 'Site et campagnes', draft: true },
          { src: MEDIA.leclerc.videoEdits, title: 'Montages vidéo', caption: 'Présentation d’offres, live shopping', pos: 'center 30%', bg: DARK },
        ],
      },
      {
        logo: { name: 'Delaveine', label: 'Delaveine', height: 30 },
        name: 'Delaveine',
        text: 'Mon premier poste, seul profil web en interne d’une enseigne créée en 1963 : le site e-commerce et sa refonte responsive (avec un développeur externe pour le back-end), et la communication en ligne.',
        meta: [
          { label: 'Secteur', value: 'Prêt-à-porter masculin, Paris' },
          { label: 'Rôle', value: 'Infographiste & webdesigner' },
          { label: 'Période', value: 'Février 2013 – juin 2015' },
          { label: 'Cadre', value: 'Emploi - premier poste' },
        ],
        caseStudiesLabel: 'Étude de cas',
        studies: [
          { link: { slug: 'delaveine' }, title: 'Une boutique de mode, sur tous les écrans', subtitle: 'Webdesign, e-commerce, responsive, newsletters' },
        ],
        alsoMade: [
          { src: MEDIA.delaveine.newsletters, title: 'Newsletters et bannières', caption: 'Emailing, promotions', pos: 'center 12%', bg: WHITE },
          { src: MEDIA.delaveine.icons, title: 'Icônes du site', caption: 'Inventaire et usages, du 1 024 au 320 px', pos: 'center 20%', bg: WHITE },
          { src: MEDIA.delaveine.productPages, title: 'Fiches produits', caption: 'Retouche et montage photo', pos: 'center 18%', bg: WHITE },
        ],
      },
      {
        name: 'Freelance & intérim',
        text: 'Des missions variées, au contact direct de chaque client : sites web, emailing et retouche photo.',
        meta: [
          { label: 'Rôle', value: 'UI/UX Designer & développeur' },
          { label: 'Période', value: 'Septembre 2015 – juin 2018' },
          { label: 'Cadre', value: 'Freelance et missions d’intérim' },
        ],
        studies: [],
        alsoMade: [
          { src: MEDIA.freelance.dogfidelity, title: 'DogFidelity', caption: 'Campagnes emailing', pos: 'center top', bg: DARK },
          { src: '', title: 'Photographes professionnels', caption: 'Sites web', draft: true },
          { src: '', title: 'La Plateforme du Bâtiment', caption: 'Retouche photo e-commerce', draft: true },
          { src: '', title: 'Ticketmaster', caption: 'À préciser', draft: true },
          { src: '', title: 'Inmac wstore', caption: 'À préciser', draft: true },
        ],
      },
      {
        name: 'Collaborations',
        text: 'Des collaborations plus courtes, de l’identité d’une chaîne Twitch aux collections d’objets illustrés, en passant par une association d’orientation.',
        meta: [
          { label: 'MajiTV', value: 'Conseil en direction artistique - 2023' },
          { label: 'Vocajob', value: 'Bénévolat, pistes d’identité - 2016' },
          { label: 'Zigoh (ex-Zigoniric)', value: 'Illustration, packaging, PLV - 2011' },
        ],
        caseStudiesLabel: 'Études de cas',
        studies: [
          { link: { slug: 'majitv' }, title: 'MajiTV, une chaîne Twitch qui a son culte', subtitle: 'Trendboard, ligne graphique pixel art, avis sur les créations' },
          { link: { slug: 'vocajob' }, title: 'Vocajob, trois pistes pour créer des vocations', subtitle: 'Bénévolat : planche d’inspiration, trois pistes de logo, relecture' },
        ],
        alsoMade: [
          { src: MEDIA.majitv.chatScreen, title: 'MajiTV', caption: 'Écran de discussion et bandeau d’alertes', bg: DARK },
          { src: MEDIA.zigoh.collections, title: 'Zigoh', caption: 'Collections d’objets illustrés : packaging, PLV', bg: WHITE },
          { src: MEDIA.vocajob.moodboard, title: 'Vocajob', caption: 'Planche d’inspiration annotée', bg: WHITE },
        ],
        tileHeight: 200,
      },
    ],
  },
  personal: {
    eyebrow: '03 - Projets personnels',
    title: 'Projets personnels et open source',
    intro: 'Ce que je construis pour moi et pour la communauté, souvent là où je teste ce que je ne fais pas encore au travail.',
    cards: [
      {
        tag: 'Produit', period: '2023 – aujourd’hui', title: 'Questix',
        text: 'Le produit de CloudCastle, détaillé en tête de page.', role: 'Co-fondateur',
        image: MEDIA.questix.card, link: { slug: 'questix' }, linkLabel: 'Lire l’étude de cas',
      },
      {
        tag: 'Branding', period: '2015 – 2018', title: 'Ma marque, taillée comme une rune',
        text: 'Mon monogramme AB, tout en lignes droites, entre runes nordiques et jeu vidéo : de la carte de visite à ce site.', role: 'Projet personnel',
        image: MEDIA.identity.card, bg: '#101820', link: { slug: 'identity' }, linkLabel: 'Voir le projet',
      },
      {
        tag: 'Open source', period: '2023 – 2024', title: 'HeroUI',
        text: 'Stress tests, bugs reproduits sur de vrais appareils et documentation corrigée, en lien avec le fondateur.', role: 'Contributeur bénévole',
        image: MEDIA.heroui.docs, link: { slug: 'heroui' }, linkLabel: 'Voir le projet',
      },
      {
        // "Voir les modules" led nowhere in the mockup: no link for now
        tag: 'Open source', period: '2022 – aujourd’hui', title: 'Foundry VTT',
        text: 'Des modules communautaires pour un logiciel de jeu de rôle en ligne.', role: 'Développeur de modules',
        image: MEDIA.foundry.card,
      },
    ],
  },
  school: {
    eyebrow: '04 - Formation',
    title: 'À l’école',
    intro: 'Itecom Art Design, Paris, 2011 – 2014 : graphisme, webdesign et développement front-end.',
    items: [
      { src: MEDIA.school.awarenessCampaign, title: 'Campagne de sensibilisation', caption: 'Montage photo sur la pollution de l’eau', bg: DARK },
      { src: '', title: 'À sélectionner', caption: 'Graphisme ou print', draft: true },
      { src: '', title: 'À sélectionner', caption: 'Webdesign', draft: true },
    ],
  },
};
