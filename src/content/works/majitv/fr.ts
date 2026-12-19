// MajiTV case study, French (texts of the Claude Design mockup: keep the
// wording about the role, "conseil")

const img = (name: string) => `/assets/works/majitv/${name}`;

const pillars = (prefix: string, labels: [string, string, string, string]) => [
  { src: img(`${prefix}-couleurs.jpg`), label: labels[0] },
  { src: img(`${prefix}-formes.jpg`), label: labels[1] },
  { src: img(`${prefix}-typographie.jpg`), label: labels[2] },
  { src: img(`${prefix}-ambiance.jpg`), label: labels[3] },
];

const PILLARS: [string, string, string, string] = ['Couleurs', 'Formes', 'Typographie', 'Ambiance'];

export const majitvFr = {
  meta: {
    title: 'MajiTV : une chaîne Twitch qui a son culte',
    description: 'Conseil en identité visuelle pour une chaîne Twitch : une trendboard pour poser la ligne graphique, puis un avis sur chaque création des graphistes et pixel artistes.',
    image: img('en-jeu.jpg'),
  },
  back: 'Toutes les réalisations',
  kicker: { label: 'Collaboration', tags: ['Streaming', 'Identité visuelle'] },
  title: 'MajiTV, une chaîne Twitch qui a son culte',
  lead: 'J’ai aidé un streameur, qui convertit ses spectateurs au jeu indépendant, à trouver la ligne graphique de sa nouvelle chaîne Twitch : une trendboard pour poser les bases, puis mon avis sur chaque création des graphistes et pixel artistes qui l’ont habillée, des overlays aux badges.',
  summary: [
    { label: 'En bref', text: 'Aider une nouvelle chaîne Twitch à trouver sa ligne graphique, puis à la tenir.' },
    { label: 'Le défi', text: 'Se démarquer sur une plateforme où toutes les chaînes affichent la même chose.' },
    { label: 'Ce que ça montre', text: 'Savoir guider une identité, même hors de mon domaine : ici, le pixel art.' },
  ],
  facts: {
    items: [
      { label: 'Rôle', value: 'Conseil en identité visuelle et direction artistique' },
      { label: 'Période', value: 'Avril – août 2023' },
      { label: 'Client', value: 'MajiTV, une chaîne Twitch en lancement' },
    ],
    toolsLabel: 'Ma part',
    tools: ['Trendboard', 'Ligne graphique', 'Avis sur les créations'],
    followedLabel: 'Créations suivies',
    followed: ['Overlays', 'Panneaux', 'Badges', 'Écran hors ligne', 'Planning'],
  },
  hero: [
    { src: img('en-jeu.jpg'), label: 'En jeu' },
    { src: img('ecran-discussion.jpg'), label: 'Écran de discussion' },
    { src: img('hero-panneaux.jpg'), label: 'Panneaux de la chaîne' },
    { src: img('hero-hors-ligne.jpg'), label: 'Écran hors ligne' },
    { src: img('hero-planning.jpg'), label: 'Planning de la semaine' },
  ],
  intro: {
    title: 'Une chaîne à faire exister',
    paragraphs: [
      'Maji lançait sa chaîne Twitch. Sur une plateforme où des milliers de directs se ressemblent, il voulait une image à lui, cohérente du logo jusqu’au moindre bandeau, qui donne envie de rester et de revenir.',
      'Son personnage était déjà là : un « maître autoproclamé du jeu vidéo », venu convertir ses spectateurs au jeu indépendant, fossoyeur des gros titres AAA. Ses jeux préférés étaient sombres, rouges et noirs, un peu occultes, souvent en pixel art. Restait à transformer ce personnage et ces goûts en règles.',
      'Le pixel art n’est pas mon domaine de prédilection. Mon rôle était ailleurs : l’aider à savoir quelle identité lui convenait, puis la faire respecter. Maji me demandait mon avis sur la plupart des créations réalisées par des graphistes et des pixel artistes indépendants.',
    ],
    facts: [
      { label: 'Le client', value: 'Maji, streameur, au lancement de sa chaîne' },
      { label: 'Le support', value: 'Twitch : le direct, ses écrans et ses alertes' },
      { label: 'Mon rôle', value: 'La trendboard, la ligne graphique, et un avis sur chaque création' },
      { label: 'Les goûts', value: 'Persona 5, Cult of the Lamb, Hyper Light Drifter' },
      { label: 'Le fil rouge', value: 'Un culte fictif qui convertit au jeu indépendant' },
    ],
    chapters: [
      { id: 'trendboard', chapter: 'Chapitre 1', title: 'La trendboard', text: 'Trois jeux, une même grille' },
      { id: 'culte', chapter: 'Chapitre 2', title: 'Le culte en direct', text: 'Overlays et vocabulaire' },
      { id: 'chaine', chapter: 'Chapitre 3', title: 'La chaîne', text: 'Panneaux, badges, hors ligne' },
      { id: 'planning', chapter: 'Chapitre 4', title: 'Le planning', text: 'Le pixel art au quotidien' },
    ],
  },
  trendboard: {
    chapter: 'Chapitre 1',
    name: 'La trendboard',
    title: 'Trois jeux, une même grille de lecture',
    lead: 'Couleurs, formes, typographie, ambiance : de l’intuition aux décisions.',
    paragraphs: [
      'Avant de commander la moindre création, j’ai monté une trendboard de 24 pages. Trois jeux que Maji aime, trois univers très marqués, passés au crible avec la même grille : couleurs, formes, typographie, ambiance.',
      'L’objectif : sortir du « j’aime bien ce style » pour arriver à des choix précis, que Maji pourrait transmettre à chaque graphiste et défendre partout.',
    ],
    cover: { src: img('trendboard-couverture.jpg'), label: 'Trendboard, couverture' },
    keptLabel: 'Ce qu’on en a gardé',
    references: [
      {
        number: 'Référence 1',
        name: 'Persona 5',
        colors: [
          { hex: '#A41916', role: 'Dominante' },
          { hex: '#020000', role: 'Accompagnement' },
          { hex: '#F2C865', role: 'Tonique' },
        ],
        points: [
          { title: 'Couleurs', text: 'Deux rouges seulement, beaucoup de dégradés, et un jaune doré pour les accents.' },
          { title: 'Formes et typographie', text: 'Trames, rayures, bords déchirés ; des lettres découpées et mélangées comme une lettre anonyme.' },
        ],
        kept: 'L’énergie et le contraste rouge et noir, mais pas les lettres découpées : trop difficiles à lire dans un bandeau de live.',
        slides: pillars('persona5', PILLARS),
      },
      {
        number: 'Référence 2',
        name: 'Cult of the Lamb',
        colors: [
          { hex: '#292626', role: 'Dominante' },
          { hex: '#FB273A', role: 'Tonique' },
          { hex: '#F2EEDA', role: 'Textes' },
        ],
        points: [
          { title: 'Couleurs', text: 'Un gris très sombre plutôt qu’un noir, quatre niveaux de rouge, un crème réservé aux zones de texte.' },
          { title: 'Formes et typographie', text: 'Coups de pinceau, symboles occultes, croix ; des titres gothiques et des textes à empattements.' },
        ],
        kept: 'Presque tout : les coups de pinceau, les croix, le serif rouge pour les pseudos, et surtout l’idée du culte, qui devient le vocabulaire de la chaîne.',
        slides: pillars('cotl', PILLARS),
      },
      {
        number: 'Référence 3',
        name: 'Hyper Light Drifter',
        colors: [
          { hex: '#E61C54', role: 'Dominante' },
          { hex: '#4D32B8', role: 'Dominante 2' },
          { hex: '#010101', role: 'Noir' },
          { hex: '#F6D2E6', role: 'Clair' },
        ],
        points: [
          { title: 'Couleurs', text: 'Des tons plus ternes, beaucoup de dégradés, plusieurs niveaux de noirs et de blancs saturés.' },
          { title: 'Formes et typographie', text: 'Pixel art, aplats géométriques, glyphes anguleux qui semblent gravés.' },
        ],
        kept: 'Le pixel art, pour les supports plus légers comme le planning de la semaine.',
        slides: pillars('hld', PILLARS),
      },
    ],
    conclusion: {
      label: 'La conclusion',
      title: 'Les trois jeux parlent rouge et noir. Tout le reste les sépare.',
      text: 'Même famille de couleurs, mais des formes et des typographies qui n’ont rien à voir. C’est ce qui fait leur personnalité, et c’est donc là que devait se jouer celle de MajiTV : un socle rouge et noir, et une écriture bien à elle.',
      image: { src: img('trendboard-conclusion.jpg'), label: 'Trendboard, conclusion' },
    },
  },
  cult: {
    chapter: 'Chapitre 2',
    name: 'Le culte en direct',
    title: 'Des adeptes plutôt que des abonnés',
    lead: 'Les écrans du live et leur vocabulaire.',
    text: 'Maji convertit au jeu indépendant : sa communauté devient donc un culte, entièrement fictif et assumé comme le folklore de la chaîne. Sur Twitch, tout le monde affiche les mêmes choses : un objectif, les derniers dons, les derniers abonnés. Chez MajiTV, ces mots prennent le ton du culte : les spectateurs deviennent des adeptes, et chaque soutien une offrande.',
    words: [
      { before: 'Objectif d’abonnés', after: 'Objectif' },
      { before: 'Plus gros don', after: 'Top offrande' },
      { before: 'Dernier don', after: 'Dernière offrande' },
      { before: 'Dernier abonné', after: 'Dernier adepte' },
    ],
    roleLabel: 'Mon rôle',
    role: 'Ces écrans ont été réalisés par des graphistes et des pixel artistes indépendants. Maji me les soumettait : je vérifiais qu’ils restaient fidèles à la ligne, lisibles en direct, et qu’ils laissaient sa place au jeu.',
    live: { src: img('en-jeu.jpg'), label: 'En jeu' },
    livePoints: [
      { title: 'Le sceau', text: 'Le logo, posé dans une tache d’encre en haut à gauche : présent sans voler la vedette au jeu.' },
      { title: 'Le bandeau', text: 'Les alertes glissent en bas, sur une lisière d’ombre qui les détache de n’importe quelle image.' },
      { title: 'La place du jeu', text: 'Rien au centre : la caméra et les infos restent dans les coins, le jeu respire.' },
    ],
    chat: {
      label: 'L’écran de discussion',
      image: { src: img('ecran-discussion.jpg'), label: 'Écran de discussion' },
      text: 'Pour les moments sans jeu, un écran où la caméra et le chat prennent toute la place.',
      points: [
        { title: 'En haut', text: 'Les quatre compteurs du culte, séparés par des croix tracées au pinceau.' },
        { title: 'À droite', text: 'Le chat, dans un cadre rouge aux bords irréguliers, comme une page arrachée.' },
        { title: 'En bas', text: 'Un message défilant pour les annonces, avec la date et l’heure.' },
      ],
    },
  },
  channel: {
    chapter: 'Chapitre 3',
    name: 'La chaîne',
    title: 'Le culte, même hors du direct',
    lead: 'La page de la chaîne, ses panneaux, ses badges et son écran hors ligne.',
    text: 'Une chaîne Twitch, c’est aussi tout ce qu’on voit en dehors du direct : sa page, ses panneaux de présentation, l’écran affiché quand le live est coupé, les badges des abonnés. Partout, la même langue.',
    role: 'Comme pour les overlays, ces créations viennent de graphistes spécialisés. Mon travail : garder la cohérence d’un support à l’autre et donner mon avis sur chaque version.',
    panels: { src: img('panneaux.jpg'), label: 'Panneaux de la chaîne' },
    panelPoints: [
      { title: 'Des enseignes suspendues', text: 'Huit panneaux sur un même gabarit : un mur de briques, des chaînes, une lueur rouge. Une icône, un titre, un sous-titre en rouge.' },
      { title: 'La voix du gourou', text: 'Le guide se présente, les règles du chat rappellent que le culte est fictif et que le spoil est interdit. Les mots-clés ressortent en rouge.' },
      { title: 'Tous les canaux', text: 'Le Discord devient « Le Culte de Maji » ; YouTube réunit trois chaînes : le live, les replays et la cartomancie.' },
    ],
    badges: {
      label: 'Les badges d’abonnés',
      title: 'Plus on reste, plus l’objet est sacré',
      text: 'Sur Twitch, le badge d’un abonné change avec son ancienneté. Ici, chaque palier est un objet du culte : un parchemin à un mois, puis un pentagramme, une bougie, une dague, un cœur, et le cercueil au bout d’un an.',
      quote: 'L’abonnement lui-même est présenté dans le ton : « il y a le bon et le mauvais adepte ».',
      image: { src: img('badges.jpg'), label: 'Badges d’abonnés' },
    },
    offline: {
      label: 'Quand le live est coupé',
      text: 'L’écran hors ligne, en pixel art : deux adeptes encapuchonnés font le ménage devant la cathédrale, pendant qu’un téléphone affiche « OFFLINE ». Même absent, le culte continue.',
      image: { src: img('hors-ligne.jpg'), label: 'Écran hors ligne' },
    },
  },
  planning: {
    chapter: 'Chapitre 4',
    name: 'Le planning',
    title: 'Le pixel art pour le quotidien',
    lead: 'Le rendez-vous de la semaine, à partager sur les réseaux.',
    label: 'Le planning',
    image: { src: img('planning.jpg'), label: 'Planning de la semaine' },
    text: 'Le planning de la semaine, publié sur les réseaux, reprend l’héritage pixel art de la trendboard : un décor de cimetière, un trône, des bougies, et toujours le rouge et le noir.',
    note: 'Le pixel art n’est pas ma spécialité. Mais c’est en le repérant dans la trendboard que Maji a trouvé le style qui lui ressemblait, et c’est vers lui que nous avons orienté les créations.',
    points: [
      { title: 'Une grille fixe', text: 'Sept jours, deux créneaux par soir : il suffit de changer l’heure, l’image et le titre.' },
      { title: 'Les liens utiles', text: 'Twitch, Twitter et les replays YouTube, rangés à droite du titre.' },
    ],
  },
  next: { title: 'Ma marque, taillée comme une rune', text: 'Mon identité visuelle personnelle' },
};

export type MajitvContent = typeof majitvFr;
