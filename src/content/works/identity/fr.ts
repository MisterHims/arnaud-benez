// "Mon identité" project, French (texts of the Claude Design mockup)

const img = (name: string) => `/assets/works/identite/${name}`;

export const identityFr = {
  meta: {
    title: 'Ma marque, taillée comme une rune',
    description: 'Mon identité personnelle : un monogramme AB tout en lignes droites, entre runes nordiques et jeu vidéo, une palette noir bleuté, un motif et des montagnes, des cartes de visite à ce site.',
    image: '/assets/works/identite.jpg',
  },
  back: 'Toutes les réalisations',
  kicker: { label: 'Projet personnel', tags: ['Identité visuelle'] },
  title: 'Ma marque, taillée comme une rune',
  lead: 'Mon identité personnelle : un monogramme AB dessiné uniquement en lignes droites, inspiré des runes nordiques et du jeu vidéo, une palette noir bleuté et des montagnes en noir et blanc. Créée pour mon activité freelance, elle signe encore ce site aujourd’hui.',
  summary: [
    { label: 'En bref', text: 'Mon identité personnelle : un monogramme, une palette, un motif et leurs supports.' },
    { label: 'Le défi', text: 'Être son propre client : se résumer en un signe, sans tomber dans le logo générique.' },
    { label: 'Ce que ça montre', text: 'Une marque construite sur des règles simples, qui tient depuis des années.' },
  ],
  facts: {
    items: [
      { label: 'Rôle', value: 'Designer, de l’idée du monogramme aux cartes de visite' },
      { label: 'Période', value: 'Mes années freelance, 2015 – 2018' },
    ],
    toolsLabel: 'Livrables',
    tools: ['Monogramme', 'Logotype', 'Palette', 'Motif', 'Cartes de visite', 'Site web'],
    today: { label: 'Aujourd’hui', value: 'Le monogramme signe toujours ce site' },
  },
  hero: [
    { src: '/assets/works/identite.jpg', label: 'Le monogramme' },
    { src: img('grille-construction.jpg'), label: 'La grille de construction' },
    { src: img('logotype.jpg'), label: 'Le logotype' },
    { src: img('contenants.jpg'), label: 'Les contenants' },
    { src: img('cartes-de-visite.jpg'), label: 'Les cartes de visite' },
  ],
  context: {
    eyebrow: '01 - Contexte',
    title: 'Être son propre client',
    paragraphs: [
      'Quand je me suis lancé en freelance, il me fallait une signature : quelque chose à mettre sur un site, une carte de visite, une facture ou une photo de profil, et qui dise qui je suis avant même mon nom.',
      'Autodidacte avant d’entrer en école, j’ai appris l’informatique en démontant les problèmes, puis le graphisme en école. Je voulais une identité à cette image : construite, précise, un peu technique, mais avec une part d’imaginaire.',
    ],
    facts: [
      { label: 'Le client', value: 'Moi-même, le plus exigeant de tous' },
      { label: 'Le besoin', value: 'Une signature pour mon activité freelance' },
      { label: 'Les supports', value: 'Site web, cartes de visite, réseaux, documents' },
      { label: 'Le fil rouge', value: 'Des règles simples, appliquées partout' },
    ],
    chapters: [
      { id: 'idee', chapter: 'Chapitre 1', title: 'L’idée', text: 'Trois sources, un signe' },
      { id: 'construction', chapter: 'Chapitre 2', title: 'La construction', text: 'Une grille à 45°' },
      { id: 'declinaisons', chapter: 'Chapitre 3', title: 'Les déclinaisons', text: 'Contenants et logotype' },
      { id: 'couleurs', chapter: 'Chapitre 4', title: 'Couleurs et matière', text: 'Palette, motif, montagnes' },
      { id: 'usage', chapter: 'Chapitre 5', title: 'En usage', text: 'Cartes, site, aujourd’hui' },
    ],
  },
  idea: {
    chapter: 'Chapitre 1',
    name: 'L’idée',
    title: 'Trois sources, un seul signe',
    lead: 'Mes initiales, les runes nordiques et le jeu vidéo.',
    text: 'Je voulais un signe qui me ressemble vraiment, pas un simple « AB » posé dans une typographie à la mode. Trois choses comptaient pour moi : mes initiales, mon goût pour l’univers nordique, et le jeu vidéo, qui m’a amené vers l’informatique.',
    image: { src: img('initiales-runes-jeu.jpg'), label: 'Initiales, runes et jeu vidéo' },
    sources: [
      { title: 'Mes initiales', text: 'Le A se lit à gauche, comme un chevron. Le B se lit à droite, avec ses deux boucles. Les deux lettres partagent le même fût vertical.' },
      { title: 'Les runes nordiques', text: 'Des signes faits uniquement de traits droits, pensés pour être gravés. Le monogramme suit la même règle : pas une seule courbe.' },
      { title: 'Le jeu vidéo', text: 'Quatre branches autour d’un centre : une croix directionnelle de manette, en clin d’œil discret.' },
    ],
  },
  construction: {
    chapter: 'Chapitre 2',
    name: 'La construction',
    title: 'Une grille, un angle, une épaisseur',
    lead: 'Des règles simples, pour un signe net à toutes les tailles.',
    image: { src: img('grille-construction.jpg'), label: 'Grille de construction à 45°' },
    rules: [
      { title: 'Un seul angle', text: 'Tout est tracé à 45°, plus un fût vertical et une barre horizontale. Une grille simple, facile à refaire et à décliner.' },
      { title: 'Une seule épaisseur', text: 'Le trait et le vide entre deux traits ont la même mesure, « x ». C’est ce qui donne au signe son équilibre et sa netteté.' },
      { title: 'Pas de courbe', text: 'Comme une rune, le signe pourrait être gravé ou découpé. Il reste net à l’écran, en tout petit comme en très grand.' },
    ],
    scaleLabel: 'Du grand format au favicon',
    scaleNote: 'Le vrai monogramme, rendu en direct : le même dessin, de l’en-tête de ce site à l’onglet du navigateur.',
    logoLabel: 'Logo AB',
  },
  variants: {
    chapter: 'Chapitre 3',
    name: 'Les déclinaisons',
    title: 'Un signe qui tient dans tous les cadres',
    lead: 'Carré, carré arrondi, rond, et le logotype complet.',
    text: 'Un logo personnel vit surtout dans de petits cadres imposés : une photo de profil ronde, une icône d’application, un tampon. Je l’ai donc dessiné pour tenir dans les trois formes les plus courantes, sans retouche.',
    containers: [
      { title: 'Carré', text: 'Pour le print, les tampons et les documents.' },
      { title: 'Carré arrondi', text: 'Pour les icônes d’application et le favicon.' },
      { title: 'Rond', text: 'Pour les avatars sur les réseaux et les messageries.' },
    ],
    images: [
      { src: img('contenants.jpg'), label: 'Trois formes de contenant' },
      { src: img('logotype.jpg'), label: 'Le logotype complet' },
    ],
    logotype: {
      label: 'Le logotype',
      text: 'À côté du monogramme, un filet vertical puis mon nom en capitales très espacées, et mon métier en dessous, plus fin. L’espacement des lettres reprend la largeur du signe : le bloc se lit d’un seul tenant.',
      uses: [
        { title: 'Le monogramme seul', text: 'Quand la place manque : avatar, favicon, coin d’un document.' },
        { title: 'Le logotype complet', text: 'Quand il faut se présenter : en-tête, signature, première page.' },
      ],
    },
  },
  colors: {
    chapter: 'Chapitre 4',
    name: 'Couleurs et matière',
    title: 'Noir bleuté, blanc froid, et des montagnes',
    lead: 'Une palette sobre, un motif et des images pour l’ambiance.',
    text: 'Une palette volontairement sans couleur. Un portfolio sert d’écrin : la couleur, ce sont les projets qui l’apportent.',
    palette: [
      { hex: '#101820', name: 'Pantone Black 6 C', cmyk: 'CMJN 82 / 71 / 59 / 75', rgb: 'RVB 16 / 24 / 32', text: 'Un noir bleuté plutôt qu’un noir pur : plus doux à l’écran, plus profond à l’impression. Celui d’une nuit nordique.', dark: true },
      { hex: '#FAFCFF', name: 'Blanc pas tout à fait blanc', cmyk: 'CMJN 1 / 0 / 0 / 0', rgb: 'RVB 250 / 252 / 255', text: 'Une pointe de bleu, pour rester dans la même famille froide que le noir.', dark: false },
      { hex: '#E8E9EB', name: 'Gris clair', cmyk: 'CMJN 8 / 5 / 5 / 0', rgb: 'RVB 232 / 233 / 235', text: 'Pour séparer les zones sans ajouter de couleur.', dark: false },
    ],
    materials: [
      { src: img('motif.jpg'), label: 'Le motif', title: 'Le motif', text: 'Le monogramme répété et imbriqué jusqu’à former un entrelacs, comme les nœuds des ornements nordiques. Très discret, ton sur ton, il habille un fond sans le charger.', pos: 'center' },
      { src: img('montagnes.jpg'), label: 'Les montagnes', title: 'Les montagnes', text: 'Des sommets en noir et blanc, pour l’univers nordique et l’idée de progresser. Les bandes inclinées qui découpent mes planches reprennent leurs crêtes.', pos: 'center 40%' },
    ],
  },
  usage: {
    chapter: 'Chapitre 5',
    name: 'En usage',
    title: 'Des cartes de visite à ce site',
    lead: 'Ce que l’identité est devenue, sur papier et à l’écran.',
    cards: {
      label: 'Les cartes de visite',
      image: { src: img('cartes-de-visite.jpg'), label: 'Cartes de visite, recto et verso' },
      sides: [
        { title: 'Le recto', text: 'L’icône posée sur les montagnes : on reconnaît le signe avant de lire le nom.' },
        { title: 'Le verso', text: 'Le nom, le métier et les contacts sur le motif, avec le chevron du A qui sort par le coin.' },
      ],
    },
    firstSite: {
      label: 'Le premier site',
      paragraphs: [
        'Un site d’une seule page en plein écran : Accueil, À propos, Portfolio et Contact, avec un portfolio qui défile à l’horizontale. Le titre se présentait simplement : « UI/UX Designer, Front-end developer, basé sur Paris ».',
        'Mon détail préféré : le menu s’allumait au fil de la lecture, rubrique après rubrique, comme une jauge de progression. Je l’avais codé moi-même, en HTML, CSS et jQuery.',
      ],
      menuLabel: 'Menu, section 3 sur 4',
      menu: ['Accueil', 'À propos', 'Portfolio', 'Contact'],
    },
    today: {
      label: 'Et aujourd’hui',
      title: 'Le site a changé, le signe est resté',
      text: 'Ce portfolio a été entièrement refait, avec un noir plus profond et une nouvelle typographie. Le monogramme, lui, n’a pas bougé d’un trait : il signe l’en-tête de chaque page. C’est sans doute le meilleur test pour un logo : rester juste, des années plus tard.',
    },
  },
  next: { title: 'Vocajob', text: 'Trois pistes pour créer des vocations' },
};

export type IdentityContent = typeof identityFr;
