// Vocajob case study, French (texts of the Claude Design mockup)

const img = (name: string) => `/assets/works/vocajob/${name}`;

export const vocajobFr = {
  meta: {
    title: 'Vocajob : trois pistes pour créer des vocations',
    description: 'Bénévolat pour une association d’orientation : une planche d’inspiration, trois pistes de logo avec leurs palettes, et une relecture critique de chaque piste.',
    image: img('piste1.jpg'),
  },
  back: 'Toutes les réalisations',
  kicker: { label: 'Bénévolat', tags: ['Identité visuelle', 'Orientation'] },
  title: 'Vocajob, trois pistes pour créer des vocations',
  lead: 'Pour une association d’orientation fondée par un ami : une planche d’inspiration, trois pistes de logo avec leurs palettes, et une relecture sans complaisance. Les propositions n’ont pas été retenues, mais la démarche est complète.',
  summary: [
    { label: 'En bref', text: 'Conseils web et trois pistes de logo pour une association d’orientation.' },
    { label: 'Le défi', text: 'Dire « vocation » et « humain » sans retomber dans les silhouettes vues partout.' },
    { label: 'Ce que ça montre', text: 'Une démarche de recherche complète, et un regard critique sur mes propres pistes.' },
  ],
  facts: {
    items: [
      { label: 'Rôle', value: 'Bénévole : conseil sur la présentation web, puis pistes d’identité' },
      { label: 'Période', value: 'Février 2016' },
      { label: 'Association', value: 'Vocajob, orientation professionnelle, à but non lucratif' },
    ],
    toolsLabel: 'Livrables',
    tools: ['Planche d’inspiration', 'Trois pistes de logo', 'Palettes', 'Relecture critique'],
    outcome: { label: 'Issue', value: 'Propositions non retenues' },
  },
  hero: [
    { src: img('piste1.jpg'), label: 'Piste 1 · La vocation' },
    { src: img('piste2.jpg'), label: 'Piste 2 · La multitude de choix' },
    { src: img('piste3.jpg'), label: 'Piste 3 · Trouver son chemin' },
    { src: img('identite-2016.jpg'), label: 'L’identité de 2016' },
  ],
  intro: {
    title: 'Une association d’orientation',
    paragraphs: [
      'Vocajob aide à trouver sa vocation : des professionnels y décrivent leur métier et leur parcours de l’intérieur, dans des fiches métiers et des fiches parcours. L’association existe depuis 2011, à but non lucratif, portée par des bénévoles.',
      'Son fondateur est un ami. Je l’ai d’abord aidé bénévolement sur la présentation du site, puis je lui ai proposé de repenser l’identité à partir d’un logo sur mesure.',
    ],
    facts: [
      { label: 'Le slogan', value: '« Créateur de vocations »' },
      { label: 'Le public', value: 'Étudiants et personnes en reconversion' },
      { label: 'Mon cadre', value: 'Bénévole, pour un ami' },
      { label: 'Le document', value: '« Premières pistes créatives », février 2016' },
    ],
    chapters: [
      { id: 'recherche', chapter: 'Chapitre 1', title: 'La recherche', text: 'Inspiration et point de départ' },
      { id: 'pistes', chapter: 'Chapitre 2', title: 'Trois pistes', text: 'Vocation, choix, chemin' },
      { id: 'suite', chapter: 'Chapitre 3', title: 'La suite', text: 'Non retenu, mais formateur' },
    ],
  },
  research: {
    chapter: 'Chapitre 1',
    name: 'La recherche',
    title: 'Le mouvement allié à l’humain',
    lead: 'Ce que disent les logos du secteur, et d’où partait Vocajob.',
    paragraphs: [
      'Avant de dessiner, j’ai rassemblé une planche de logos du recrutement, de l’orientation et de l’entraide, en annotant ce que chacun dégage : élévation, élan, solidarité, réussite.',
      'Le fil commun ressortait vite : partout, l’impression de mouvement est alliée à l’humain. C’est ce que la marque Vocajob devait porter, sans tomber dans les silhouettes déjà vues.',
    ],
    moodboard: { src: img('planche-inspiration.jpg'), label: 'Planche d’inspiration annotée' },
    start: {
      label: 'Le point de départ',
      title: 'L’identité de l’époque',
      text: 'Un nom en lettres manuscrites vertes, trois silhouettes au-dessus, le slogan « Créateur de vocations » en violet. L’idée humaine était là ; il restait à la rendre plus lisible et plus facile à décliner.',
      image: { src: img('identite-2016.jpg'), label: 'L’identité de 2016' },
    },
  },
  concepts: {
    chapter: 'Chapitre 2',
    name: 'Trois pistes',
    title: 'Trois façons de dire « vocation »',
    lead: 'Chaque piste avec son idée, sa palette et sa relecture.',
    reviewLabel: 'À la relecture',
    tabs: { proposal: 'Proposition', review: 'Relecture' },
    items: [
      {
        number: 'Piste 1',
        name: 'La vocation',
        text: 'Viser juste : une cible remplace le « o » de « job », et le slogan passe sur un bandeau jaune incliné.',
        colors: [
          { hex: '#352E35', role: 'Texte' }, { hex: '#FBF100', role: 'Tonique' }, { hex: '#EC0D5E', role: 'Accent' },
          { hex: '#0F8AC5', role: 'Accent' }, { hex: '#CECDDD', role: 'Clair' },
        ],
        points: [
          { title: 'Une écriture ronde et droite à la fois', text: 'Une égyptienne italique : chaleureuse, mais solide, comme l’image que l’association voulait donner.' },
          { title: 'Un symbole dans le mot', text: 'La cible et sa flèche disent « trouver sa voie » sans ajouter d’élément à côté du nom.' },
        ],
        review: 'Le petit signe sur la boucle du « b » n’apporte rien, et le jaune, censé être la tonique, est mal exploité.',
        images: [img('piste1.jpg'), img('piste1-relecture.jpg')],
      },
      {
        number: 'Piste 2',
        name: 'La multitude de choix',
        text: 'Le « V » se déploie en fiches colorées, comme les fiches métiers et parcours que l’on feuillette sur le site.',
        colors: [
          { hex: '#40374C', role: 'Texte' }, { hex: '#7ED050', role: 'Fiche' }, { hex: '#ED7082', role: 'Fiche' },
          { hex: '#2D5D73', role: 'Fiche' }, { hex: '#F0EEE8', role: 'Fond' }, { hex: '#4F4B5A', role: 'Slogan' },
        ],
        points: [
          { title: 'Le contenu devient le signe', text: 'Les fiches sont le cœur de Vocajob : elles forment la première lettre.' },
          { title: 'Une typographie géométrique', text: 'Simple et très lisible, avec le slogan glissé sous le mot.' },
        ],
        review: 'Aucune couleur ne domine, et en petit les fiches deviennent illisibles. Il faudrait séparer le slogan et prévoir une version minimale du logo.',
        images: [img('piste2.jpg'), img('piste2-relecture.jpg')],
      },
      {
        number: 'Piste 3',
        name: 'Trouver son chemin',
        text: 'Un repère de carte remplace le « o » de « Job », relié au « V » par un chemin en pointillés : de la vocation au métier.',
        colors: [
          { hex: '#423A4F', role: 'Voca' }, { hex: '#211D1E', role: 'Job' }, { hex: '#A9D925', role: 'Tonique' },
          { hex: '#921690', role: 'Chemin' }, { hex: '#A09EB6', role: 'Slogan' },
        ],
        points: [
          { title: 'Deux mots, deux couleurs', text: '« Voca » et « Job » se distinguent, le chemin les relie.' },
          { title: 'Un parcours à lire', text: 'Le pointillé raconte l’orientation : partir de ce qui nous anime pour arriver à un métier.' },
        ],
        review: 'L’idée tient, mais le violet entre en conflit avec le vert, l’interlettrage diffère entre les deux mots, et le slogan se perd dans l’espace.',
        images: [img('piste3.jpg'), img('piste3-relecture.jpg')],
      },
    ],
  },
  next: {
    chapter: 'Chapitre 3',
    name: 'La suite',
    title: 'Non retenu, mais pas perdu',
    lead: 'Ce que cette relecture m’a appris.',
    text: 'Le fondateur, un ami, n’était pas certain de vouloir changer d’identité et a finalement décliné les propositions. Je les montre quand même : c’est un vrai travail de recherche, et la relecture de chaque piste m’a appris ce que j’applique depuis.',
    lessons: [
      { title: 'Séparer le slogan', text: 'Un logo doit tenir seul ; le slogan se pose à côté quand la place le permet.' },
      { title: 'Prévoir le très petit', text: 'Une version minimale, lisible en icône ou en avatar, dès la première piste.' },
      { title: 'Une seule tonique', text: 'Une couleur qui commande, les autres qui accompagnent : sinon rien ne ressort.' },
    ],
    today: {
      label: 'Et aujourd’hui',
      text: 'L’association a gardé le slogan « Créateur de vocations ». Son site et son logo ont évolué depuis, sans reprendre ces pistes.',
      image: { src: img('site-aujourdhui.jpg'), label: 'vocajob.com aujourd’hui' },
    },
  },
  nextStudy: { title: 'Voyages E.Leclerc', text: 'Un site de voyage qui évolue, refonte après refonte' },
};

export type VocajobContent = typeof vocajobFr;
