// HeroUI case study, French (texts of the Claude Design mockup)

const img = (name: string) => `/assets/works/heroui/${name}`;

export const herouiFr = {
  meta: {
    title: 'HeroUI : une bibliothèque mise à l’épreuve',
    description: 'Contributeur bénévole de HeroUI (ex-NextUI) : stress tests, bugs reproduits sur de vrais appareils et trois corrections de documentation fusionnées.',
    image: img('site.jpg'),
  },
  back: 'Toutes les réalisations',
  kicker: { label: 'Open source', tags: ['React', 'Bibliothèque de composants'] },
  title: 'HeroUI, une bibliothèque mise à l’épreuve',
  lead: 'Contributeur bénévole de HeroUI, anciennement NextUI : des stress tests et des échanges avec son fondateur, Junior Garcia, des bugs reproduits sur de vrais appareils et une documentation corrigée là où elle cassait les installations.',
  summary: [
    { label: 'En bref', text: 'Tester une bibliothèque React très utilisée, remonter ses bugs et corriger sa documentation.' },
    { label: 'Le défi', text: 'Trouver ce qui casse là où personne ne regarde : sur de vrais appareils, dans de vrais projets.' },
    { label: 'Ce que ça montre', text: 'De la rigueur dans les tests et des échanges directs avec le fondateur du projet.' },
  ],
  facts: {
    items: [
      { label: 'Rôle', value: 'Contributeur bénévole : tests, retours de bugs, documentation' },
      { label: 'Période', value: '2023 – 2024' },
      { label: 'Projet', value: 'HeroUI, ex-NextUI : bibliothèque de composants React open source' },
    ],
    toolsLabel: 'Contributions',
    tools: ['Stress tests', 'Tests sur appareils réels', '3 PR fusionnées'],
  },
  hero: { src: img('site.jpg'), label: 'heroui.com' },
  project: {
    title: 'Le projet',
    paragraphs: [
      'HeroUI est une bibliothèque de composants pour React, open source, lancée par Junior Garcia sous le nom de NextUI. Elle s’appuie sur React Aria pour l’accessibilité et sur Tailwind CSS pour le style.',
      'Le projet est devenu une entreprise soutenue par Y Combinator, et NextUI a pris le nom de HeroUI en janvier 2025. J’y ai contribué bénévolement, quand il s’appelait encore NextUI.',
    ],
    facts: [
      { label: 'Le fondateur', value: 'Junior Garcia' },
      { label: 'La technique', value: 'React, React Aria, Tailwind CSS' },
      { label: 'Mon statut', value: 'Contributeur, badge « Contributor » sur GitHub' },
      { label: 'Le nom', value: 'NextUI, puis HeroUI depuis janvier 2025' },
    ],
    stats: [
      { value: '31,2 k', label: 'étoiles sur GitHub' },
      { value: '31,8 M', label: 'téléchargements npm par mois, tout l’écosystème' },
      { value: '120+', label: 'composants web et natifs' },
      { value: 'YC', label: 'soutenu par Y Combinator' },
    ],
    statsNote: 'Chiffres affichés sur heroui.com, relevés en novembre 2026.',
  },
  library: {
    chapter: 'Aperçu',
    name: 'Le design system',
    title: 'La bibliothèque en images',
    lead: 'Des couleurs sémantiques plutôt qu’une palette brute, un thème qui se règle une fois et suit sur le web comme sur le mobile, et des composants accessibles construits sur React Aria. C’est ce socle que je mettais à l’épreuve.',
    // Order and layout fixed by the study's gallery (see HerouiStudy)
    images: [
      { src: img('theme-web-mobile.png'), label: 'Un même thème sur le web et le mobile (React et React Native)' },
      { src: img('couleurs-semantiques.png'), label: 'Des couleurs sémantiques, déclinées en clair et en sombre' },
      { src: img('calendrier-couleur.png'), label: 'Calendrier et sélecteur de couleur' },
      { src: img('plage-de-dates.png'), label: 'Sélection d’une plage de dates (RangeCalendar)' },
      { src: img('doc-select.png'), label: 'La page Select de la documentation actuelle. En 2023, j’avais corrigé sa version d’alors (PR #1509)' },
    ],
    source: 'Captures de heroui.com, décembre 2026. Le design system et les composants sont l’œuvre de l’équipe HeroUI ; ma contribution est détaillée dans les chapitres suivants.',
  },
  tests: {
    chapter: 'Chapitre 1',
    name: 'Les tests',
    title: 'Casser les composants avant les utilisateurs',
    lead: 'Stress tests, vrais appareils, et des rapports assez précis pour être corrigés.',
    paragraphs: [
      'Une bibliothèque de composants ne se juge pas sur sa page d’accueil, mais sur ce qui se passe quand des milliers de développeurs l’utilisent dans des conditions que personne n’avait prévues.',
      'Mon apport a surtout été là : pousser les composants dans leurs retranchements, sur de vrais appareils, puis en discuter directement avec Junior Garcia, le fondateur du projet.',
    ],
    // "À compléter" block of the mockup ("les détails arrivent bientôt"): hidden until written
    upcoming: { label: 'À compléter', title: 'Les stress tests avec Junior Garcia', text: 'Composants testés, scénarios, ce qui a cassé et ce qui a changé ensuite : les détails de ces échanges arrivent bientôt.', draft: true },
    android: {
      label: 'Un cas public : le menu déroulant sur Android',
      title: 'Sur téléphone, le menu ne répondait plus au toucher',
      text: 'Plusieurs développeurs signalaient des éléments de menu impossibles à toucher sur Android, alors que tout marchait dans l’émulateur de Chrome. J’ai reproduit le problème sur mon propre téléphone pour isoler la cause.',
      log: [
        { date: '1 sept. 2023', title: 'Le coupable : le fond flouté', text: 'Avec la propriété « backdrop », le composant ne réagit plus au toucher. Le Popover a le même défaut. Testé sur Pixel 6a, Android 13, Chrome 116.' },
        { date: '2 sept. 2023', title: 'La question du fondateur', text: 'Junior Garcia demande si les tests viennent d’un vrai appareil ou des outils de Chrome : c’est toute la différence.' },
        { date: '3 sept. 2023', title: 'Le contre-test', text: 'Même résultat dans le projet de test d’un mainteneur de React Aria, et dans Microsoft Edge.' },
        { date: '6 sept. 2023', title: 'La preuve', text: 'Je partage ce que renvoie l’exemple officiel de React Aria sur mon téléphone, pour séparer les deux problèmes.' },
      ],
      note: 'Le correctif de détection du toucher est sorti dans React Aria, et le fond flouté a été identifié comme un problème à part.',
      link: { label: 'Voir la discussion #1349', href: 'https://github.com/heroui-inc/heroui/issues/1349' },
      image: { src: img('discussion-1349.jpg'), label: 'Discussion #1349 sur GitHub' },
    },
    table: {
      label: 'Un autre cas : le tableau à sélection multiple',
      title: 'Une erreur d’hydratation avec Next.js',
      link: { label: 'Voir la discussion #1729', href: 'https://github.com/heroui-inc/heroui/issues/1729' },
      steps: [
        { title: 'Le diagnostic', text: 'Le serveur et le navigateur ne génèrent pas les mêmes identifiants : la colonne de sélection n’existe que côté navigateur.' },
        { title: 'Le contournement', text: 'Charger le tableau uniquement côté navigateur, avec un import dynamique sans rendu serveur.' },
        { title: 'Sa limite', text: 'Je l’ai signalée aussi : un bref flash blanc avant l’application du thème sombre.' },
      ],
    },
  },
  docs: {
    chapter: 'Chapitre 2',
    name: 'La documentation',
    title: 'Trois corrections, toutes fusionnées',
    lead: 'Quand l’exemple à copier pointe vers un paquet qui n’existe pas.',
    text: 'Dans une bibliothèque, la documentation est le premier code que l’on copie. Une faute dans un exemple, c’est une erreur dans des milliers de projets. Mes trois contributions de code portent là-dessus, toutes fusionnées par Junior Garcia.',
    image: { src: img('pr-1509.jpg'), label: 'PR #1509 : le paquet corrigé' },
    merged: 'Fusionnée',
    linkLabel: 'Voir sur GitHub',
    prs: [
      { id: 'PR #1509', date: '28 août 2023', title: 'Page Select', text: 'La commande d’installation et l’import de l’exemple pointaient vers « use-infinity-scroll », un paquet qui n’existe pas : « use-infinite-scroll ». Et quelques coquilles.', href: 'https://github.com/heroui-inc/heroui/pull/1509' },
      { id: 'PR #1518', date: '29 août 2023', title: 'Pages Listbox et Dropdown', text: 'Coquilles et passages en double dans les deux pages.', href: 'https://github.com/heroui-inc/heroui/pull/1518' },
      { id: 'PR #1520', date: '29 août 2023', title: 'Le suivi', text: 'Une virgule manquante dans un exemple de code du Dropdown, ajoutée à la demande du fondateur.', href: 'https://github.com/heroui-inc/heroui/pull/1520' },
    ],
  },
  lessons: {
    chapter: 'Chapitre 3',
    name: 'Ce que j’en retiens',
    title: 'Ce que ce projet m’a appris',
    lead: 'Et que j’applique depuis sur mes propres interfaces.',
    items: [
      { title: 'Un émulateur n’est pas un téléphone', text: 'Le bug n’existait que sur un vrai appareil. Tester là où sont les utilisateurs, pas seulement là où l’on développe.' },
      { title: 'La documentation, c’est du code', text: 'Un nom de paquet erroné dans un exemple casse l’installation de tous ceux qui le copient.' },
      { title: 'Un bon rapport fait gagner des jours', text: 'Appareil, système, navigateur, versions, contre-tests : assez de précision pour que les mainteneurs n’aient plus qu’à corriger.' },
    ],
  },
  next: { title: 'MajiTV', text: 'Une chaîne Twitch qui a son culte' },
};

export type HerouiContent = typeof herouiFr;
