// Delaveine case study, French (texts of the Claude Design mockup)

const img = (name: string) => `/assets/works/delaveine/${name}`;

export const delaveineFr = {
  meta: {
    title: 'Delaveine : une boutique de mode, sur tous les écrans',
    description: 'Mon premier poste : la refonte responsive du site e-commerce de Delaveine, enseigne parisienne de mode masculine, de l’accueil au paiement, avec newsletters et icônes.',
    image: img('accueil.jpg'),
  },
  back: 'Toutes les réalisations',
  kicker: { label: 'Étude de cas', tag: 'Delaveine - E-commerce de mode' },
  title: 'Une boutique de mode, sur tous les écrans',
  lead: 'Pour Delaveine, j’ai repensé le site e-commerce, en lien avec un développeur externe : un accueil éditorial, un catalogue où l’on achète en un geste, un tunnel de commande en quatre étapes, et une version responsive pour la tablette et le mobile.',
  aside: {
    label: 'Un projet à part',
    title: 'Pourquoi je le montre encore',
    paragraphs: [
      'Delaveine, c’est mon premier poste : là où tout a commencé. Avec le recul, le design porte la marque de son époque et de mes débuts : beaucoup de typographies, des effets que je n’utiliserais plus aujourd’hui. Un résultat honnête, mais celui d’un débutant.',
      'C’est pourtant le projet qui m’a appris le métier : penser une boutique de bout en bout, de l’accueil au paiement et sur tous les écrans, à une époque où le responsive n’allait pas encore de soi. Je le garde ici par attachement, et pour le chemin parcouru depuis.',
    ],
  },
  summary: [
    { label: 'En bref', text: 'Mon premier poste : le profil web d’une enseigne parisienne de mode masculine.' },
    { label: 'Le défi', text: 'Faire grandir les ventes en ligne d’une marque connue pour ses boutiques, avec un site pensé avant l’arrivée du mobile.' },
    { label: 'Ce que ça montre', text: 'Mes débuts : un e-commerce déjà pensé de bout en bout, de l’accueil au paiement, sur ordinateur, tablette et mobile.' },
  ],
  facts: {
    role: { label: 'Rôle', value: 'Infographiste et webdesigner' },
    details: [
      { title: 'Web', text: 'refonte responsive, maintenance et évolutions du site' },
      { title: 'Communication', text: 'newsletters, affiches, publicités, bannières' },
      { title: 'Contenus', text: 'retouche et montage des photos produits' },
    ],
    items: [
      { label: 'Période', value: 'Février 2013 – juin 2015' },
      { label: 'Équipe', value: 'Deux chargées de produit, secrétariat et marketing, commandes, deux stylistes, un photographe, et un développeur externe pour le back-end' },
    ],
    toolsLabel: 'Outils',
    tools: ['Photoshop', 'HTML', 'CSS'],
  },
  hero: [
    { src: img('accueil.jpg'), label: 'Accueil', pos: 'center top' },
    { src: img('tablette-paysage.jpg'), label: 'Tablette, paysage' },
    { src: img('fiches-produits.jpg'), label: 'Fiche produit', pos: 'center top' },
    { src: img('catalogue.jpg'), label: 'Catalogue', pos: 'center top' },
    { src: img('tunnel-panier.jpg'), label: 'Panier', pos: 'center top' },
  ],
  context: {
    eyebrow: '01 - Contexte',
    title: 'Une enseigne parisienne depuis 1963',
    paragraphs: [
      'Delaveine est une enseigne parisienne de prêt-à-porter et d’accessoires pour homme, créée en 1963, avec des boutiques au cœur de Paris. Longtemps, la marque a surtout compté sur ses magasins et ses affiches pour se faire connaître.',
      'J’y ai fait mes débuts comme seul profil web en interne : le site, mais aussi les newsletters, les visuels promotionnels et les photos produits. Un développeur externe m’épaulait, notamment pour le gros du développement back-end.',
      'Autour de moi : deux chargées de produit, une personne au secrétariat et au marketing (avec qui je préparais les newsletters), une personne chargée des commandes, deux stylistes et un photographe.',
    ],
    facts: [
      { label: 'L’enseigne', value: 'Prêt-à-porter et accessoires pour homme, à Paris depuis 1963' },
      { label: 'Le site', value: 'En ligne depuis 2006' },
      { label: 'Mon poste', value: 'Premier emploi, seul profil web en interne' },
      { label: 'Le développement', value: 'Un développeur externe, surtout pour le back-end' },
    ],
    chapters: [
      { id: 'site', chapter: 'Chapitre 1', title: 'Le site', text: 'Accueil, catalogue, fiche produit' },
      { id: 'ecrans', chapter: 'Chapitre 2', title: 'Tous les écrans', text: 'Ordinateur, tablette, mobile' },
      { id: 'tunnel', chapter: 'Chapitre 3', title: 'Le tunnel', text: 'Du panier au paiement' },
      { id: 'newsletters', chapter: 'Chapitre 4', title: 'Newsletters et icônes', text: 'La marque au-delà du site' },
    ],
  },
  site: {
    chapter: 'Chapitre 1',
    name: 'Le site',
    title: 'Une boutique en ligne qui donne envie',
    lead: 'Montrer les produits, raconter la saison, et vendre sans détour.',
    text: 'Le site existait depuis 2006. J’ai proposé de le repenser entièrement, pour mieux montrer les produits, gagner en lisibilité et suivre les clients sur tous les écrans.',
    home: { src: img('accueil.jpg'), label: 'Accueil, 1 400 px', width: 1400, height: 2551 },
    homePoints: [
      { title: 'Un en-tête en quatre gestes', text: 'Navigation, Mon compte, Rechercher, Mon panier : quatre grandes entrées, toujours à la même place, de l’ordinateur au mobile.' },
      { title: 'Un accueil qui raconte la saison', text: 'Une mosaïque éditoriale (maille d’automne, nouvelle collection de chemises, look book) avant la sélection de la semaine.' },
      { title: 'La réassurance au bon endroit', text: 'Paiement sécurisé, expédition sous 24 h, livraison gratuite, satisfait ou remboursé : rappelés en bas de chaque page.' },
    ],
    catalogue: {
      label: 'Le catalogue',
      text: 'Des centaines de références à parcourir : il fallait trouver vite, et acheter sans détour.',
      slides: [
        { src: img('catalogue.jpg'), label: 'Catalogue', pos: 'center top' },
        { src: img('mega-menu.jpg'), label: 'Méga-menu', pos: 'center top' },
        { src: img('promotions.jpg'), label: 'Promotions', pos: 'center top' },
      ],
      steps: [
        { title: 'Des filtres toujours visibles', text: 'Produits, couleurs, tailles et réductions dans une colonne fixe, avec un tri et une remise à zéro.' },
        { title: 'L’achat express', text: 'Au survol d’un article : choisir sa taille et l’ajouter au panier sans quitter la liste.' },
        { title: 'Un méga-menu', text: 'Hauts, bas et sous-vêtements en un seul survol, avec les bonnes affaires du moment.' },
        { title: 'Des promotions lisibles', text: 'Une pastille de réduction et l’ancien prix barré, sur la même grille.' },
      ],
    },
    product: {
      label: 'La fiche produit',
      image: { src: img('fiches-produits.jpg'), label: 'Fiche produit' },
      points: [
        { title: 'Tout pour choisir', text: 'Galerie avec zoom, couleur, taille, quantité et guide des tailles réunis au même endroit.' },
        { title: 'Un seul bouton principal', text: '« Ajouter au panier » se détache ; les favoris restent en second plan.' },
        { title: 'Compléter le look', text: 'Gilet, veste, cravate, boutons de manchette : des suggestions pour composer une tenue.' },
      ],
    },
  },
  screens: {
    chapter: 'Chapitre 2',
    name: 'Tous les écrans',
    title: 'Un site qui suit l’écran',
    lead: 'Ordinateur, tablettes et mobiles, en portrait comme en paysage.',
    text: 'La refonte était responsive : une seule boutique, qui s’adapte à l’ordinateur, à la tablette et au mobile, en portrait comme en paysage.',
    devices: [
      { src: img('tablette-portrait.jpg'), label: 'Tablette, portrait' },
      { src: img('petite-tablette-portrait.jpg'), label: 'Petite tablette, portrait' },
      { src: img('mobile-portrait.jpg'), label: 'Mobile, portrait' },
      { src: img('tablette-paysage.jpg'), label: 'Tablette, paysage' },
      { src: img('mobile-menu.jpg'), label: 'Mobile, menu ouvert' },
      { src: img('mobile-paysage.jpg'), label: 'Mobile, paysage' },
    ],
    steps: [
      { title: 'Un en-tête qui se replie', text: 'De 1 024 à 320 px, les quatre entrées perdent leur libellé et gardent leur icône, à la même place.' },
      { title: 'Une mosaïque qui se recompose', text: 'Trois colonnes sur tablette, deux sur mobile : les visuels de saison restent en tête.' },
      { title: 'Un menu en panneau', text: 'Sur mobile, un volet latéral : catégories, bons plans, aide et inscription à la newsletter.' },
      { title: 'Les mêmes repères partout', text: 'Même logo, mêmes icônes, même ordre : on ne réapprend pas le site en changeant d’écran.' },
    ],
  },
  funnel: {
    chapter: 'Chapitre 3',
    name: 'Le tunnel',
    title: 'Du panier au paiement, en quatre étapes',
    lead: 'Un parcours court, lisible et rassurant.',
    text: 'Le moment où l’on perd le plus de clients. J’ai dessiné un tunnel court, lisible, qui rassure à chaque étape. Passez d’une étape à l’autre :',
    slides: [
      { src: img('tunnel-panier.jpg'), label: '1. Panier', pos: 'center top' },
      { src: img('tunnel-adresse.jpg'), label: '2. Adresse', pos: 'center top' },
      { src: img('tunnel-livraison.jpg'), label: '3. Livraison', pos: 'center top' },
      { src: img('tunnel-paiement.jpg'), label: '4. Paiement', pos: 'center top' },
    ],
    caption: 'L’adresse personnelle visible dans les maquettes est floutée.',
    steps: [
      { title: 'Quatre étapes annoncées', text: 'Panier, adresse, livraison, paiement : une frise en haut de page dit toujours où l’on en est.' },
      { title: 'Un récapitulatif fixe', text: 'Sous-total, code promo, frais de livraison et total restent visibles à droite, à chaque étape.' },
      { title: 'Des adresses enregistrées', text: 'Domicile, bureau : on choisit une adresse déjà connue ou on en crée une, côte à côte.' },
      { title: 'Des transporteurs comparés', text: 'Point relais, domicile ou express : délai, prix et conditions sur une seule carte chacun.' },
    ],
  },
  brand: {
    chapter: 'Chapitre 4',
    name: 'Newsletters et icônes',
    title: 'La marque au-delà du site',
    lead: 'Des e-mails et des icônes cohérents avec la boutique en ligne.',
    newsletters: {
      label: 'Newsletters',
      title: 'Une opération, une newsletter',
      text: 'Chaque temps fort avait son e-mail : soldes, livraison gratuite pour Noël, code promo sur le deuxième t-shirt. Je les préparais avec la personne chargée du secrétariat et du marketing.',
      points: [
        { title: 'Le site en miniature', text: 'Même logo, même menu, même bandeau de réassurance que la boutique en ligne.' },
        { title: 'Une offre lisible en un coup d’œil', text: 'Une date, un avantage, un code : l’essentiel tient dans le premier écran.' },
        { title: 'Des produits prêts à acheter', text: 'Une grille d’articles avec leur prix et un bouton direct vers la fiche.' },
      ],
      note: 'Exemples : février et décembre 2014. Faites défiler les deux aperçus.',
      previews: [
        { src: img('newsletters-bannieres.jpg'), label: 'Code promo, février 2014', width: 645, height: 2254 },
        { src: img('newsletter-noel.jpg'), label: 'Noël, décembre 2014', width: 645, height: 1776 },
      ],
    },
    icons: {
      label: 'Les icônes',
      title: 'Un inventaire pour tout le site',
      text: 'Une planche qui recense chaque icône et son usage (en-tête, compte connecté ou non, bons plans, menu général), avec l’en-tête en 1 024 et en 320 px. Une première forme de design system, avant d’en avoir le nom.',
      image: { src: img('icones.jpg'), label: 'Icônes du site' },
    },
    also: {
      label: 'Et à côté',
      items: ['Affiches', 'Publicités', 'Bannières promotionnelles', 'Retouche des photos produits', 'Maintenance de la base produits'],
    },
  },
  next: { title: 'HeroUI', text: 'Une bibliothèque mise à l’épreuve' },
};

export type DelaveineContent = typeof delaveineFr;
