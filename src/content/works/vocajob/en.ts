import type { VocajobContent } from './fr';

// Vocajob case study, English translation (same blocks as French)

const img = (name: string) => `/assets/works/vocajob/${name}`;

export const vocajobEn: VocajobContent = {
  meta: {
    title: 'Vocajob: three concepts to spark vocations',
    description: 'Volunteering for a career guidance association: a mood board, three logo concepts with their palettes, and a critical review of each concept.',
    image: img('piste1.jpg'),
  },
  back: 'All my work',
  kicker: { label: 'Volunteering', tags: ['Visual identity', 'Career guidance'] },
  title: 'Vocajob, three concepts to spark vocations',
  lead: 'For a career guidance association founded by a friend: a mood board, three logo concepts with their palettes, and an unsparing review. The proposals were not adopted, but the process is complete.',
  summary: [
    { label: 'In short', text: 'Web advice and three logo concepts for a career guidance association.' },
    { label: 'The challenge', text: 'Saying “vocation” and “human” without falling back on the silhouettes seen everywhere.' },
    { label: 'What it shows', text: 'A complete research process, and a critical eye on my own concepts.' },
  ],
  facts: {
    items: [
      { label: 'Role', value: 'Volunteer: advice on the web presentation, then identity concepts' },
      { label: 'Period', value: 'February 2016' },
      { label: 'Association', value: 'Vocajob, career guidance, non-profit' },
    ],
    toolsLabel: 'Deliverables',
    tools: ['Mood board', 'Three logo concepts', 'Palettes', 'Critical review'],
    outcome: { label: 'Outcome', value: 'Proposals not adopted' },
  },
  hero: [
    { src: img('piste1.jpg'), label: 'Concept 1 · The vocation' },
    { src: img('piste2.jpg'), label: 'Concept 2 · The wealth of choices' },
    { src: img('piste3.jpg'), label: 'Concept 3 · Finding your path' },
    { src: img('identite-2016.jpg'), label: 'The 2016 identity' },
  ],
  intro: {
    title: 'A career guidance association',
    paragraphs: [
      'Vocajob helps people find their vocation: professionals describe their job and career path from the inside, in job sheets and career sheets. The association has existed since 2011, non-profit, run by volunteers.',
      'Its founder is a friend. I first helped him as a volunteer with the website’s presentation, then suggested rethinking the identity starting from a custom logo.',
    ],
    facts: [
      { label: 'The slogan', value: '“Créateur de vocations” (creator of vocations)' },
      { label: 'The audience', value: 'Students and people changing careers' },
      { label: 'My setting', value: 'Volunteer, for a friend' },
      { label: 'The document', value: '“First creative concepts”, February 2016' },
    ],
    chapters: [
      { id: 'recherche', chapter: 'Chapter 1', title: 'The research', text: 'Inspiration and starting point' },
      { id: 'pistes', chapter: 'Chapter 2', title: 'Three concepts', text: 'Vocation, choice, path' },
      { id: 'suite', chapter: 'Chapter 3', title: 'What came next', text: 'Not adopted, but formative' },
    ],
  },
  research: {
    chapter: 'Chapter 1',
    name: 'The research',
    title: 'Movement combined with the human',
    lead: 'What the sector’s logos say, and where Vocajob started from.',
    paragraphs: [
      'Before drawing, I gathered a board of recruitment, career guidance and mutual aid logos, noting what each one conveys: elevation, momentum, solidarity, success.',
      'The common thread quickly stood out: everywhere, the impression of movement is combined with the human. That is what the Vocajob brand had to carry, without falling into silhouettes already seen.',
    ],
    moodboard: { src: img('planche-inspiration.jpg'), label: 'Annotated mood board' },
    start: {
      label: 'The starting point',
      title: 'The identity at the time',
      text: 'A name in green handwritten letters, three silhouettes above it, the slogan “Créateur de vocations” in purple. The human idea was there; it remained to make it more readable and easier to adapt.',
      image: { src: img('identite-2016.jpg'), label: 'The 2016 identity' },
    },
  },
  concepts: {
    chapter: 'Chapter 2',
    name: 'Three concepts',
    title: 'Three ways of saying “vocation”',
    lead: 'Each concept with its idea, its palette and its review.',
    reviewLabel: 'On review',
    tabs: { proposal: 'Proposal', review: 'Review' },
    items: [
      {
        number: 'Concept 1',
        name: 'The vocation',
        text: 'Aiming true: a target replaces the “o” in “job”, and the slogan moves onto a slanted yellow banner.',
        colors: [
          { hex: '#352E35', role: 'Text' }, { hex: '#FBF100', role: 'Accent' }, { hex: '#EC0D5E', role: 'Highlight' },
          { hex: '#0F8AC5', role: 'Highlight' }, { hex: '#CECDDD', role: 'Light' },
        ],
        points: [
          { title: 'A lettering both round and upright', text: 'An italic slab serif: warm, yet solid, like the image the association wanted to give.' },
          { title: 'A symbol inside the word', text: 'The target and its arrow say “finding your way” without adding anything next to the name.' },
        ],
        review: 'The little mark on the bowl of the “b” adds nothing, and the yellow, meant to be the accent, is poorly used.',
        images: [img('piste1.jpg'), img('piste1-relecture.jpg')],
      },
      {
        number: 'Concept 2',
        name: 'The wealth of choices',
        text: 'The “V” unfolds into colored sheets, like the job and career sheets you browse on the website.',
        colors: [
          { hex: '#40374C', role: 'Text' }, { hex: '#7ED050', role: 'Sheet' }, { hex: '#ED7082', role: 'Sheet' },
          { hex: '#2D5D73', role: 'Sheet' }, { hex: '#F0EEE8', role: 'Background' }, { hex: '#4F4B5A', role: 'Slogan' },
        ],
        points: [
          { title: 'The content becomes the sign', text: 'The sheets are the heart of Vocajob: they form the first letter.' },
          { title: 'A geometric typeface', text: 'Simple and very readable, with the slogan tucked under the word.' },
        ],
        review: 'No color dominates, and at small sizes the sheets become unreadable. The slogan should be separated and a minimal version of the logo planned.',
        images: [img('piste2.jpg'), img('piste2-relecture.jpg')],
      },
      {
        number: 'Concept 3',
        name: 'Finding your path',
        text: 'A map pin replaces the “o” in “Job”, linked to the “V” by a dotted path: from vocation to job.',
        colors: [
          { hex: '#423A4F', role: 'Voca' }, { hex: '#211D1E', role: 'Job' }, { hex: '#A9D925', role: 'Accent' },
          { hex: '#921690', role: 'Path' }, { hex: '#A09EB6', role: 'Slogan' },
        ],
        points: [
          { title: 'Two words, two colors', text: '“Voca” and “Job” stand apart, the path links them.' },
          { title: 'A journey to read', text: 'The dotted line tells the story of career guidance: starting from what drives us to reach a job.' },
        ],
        review: 'The idea holds, but the purple clashes with the green, the letter spacing differs between the two words, and the slogan gets lost in the space.',
        images: [img('piste3.jpg'), img('piste3-relecture.jpg')],
      },
    ],
  },
  next: {
    chapter: 'Chapter 3',
    name: 'What came next',
    title: 'Not adopted, but not lost',
    lead: 'What this review taught me.',
    text: 'The founder, a friend, was not sure he wanted to change identity and finally declined the proposals. I show them anyway: it is real research work, and reviewing each concept taught me what I have applied ever since.',
    lessons: [
      { title: 'Separating the slogan', text: 'A logo must stand on its own; the slogan sits beside it when space allows.' },
      { title: 'Planning for the very small', text: 'A minimal version, readable as an icon or an avatar, from the very first concept.' },
      { title: 'A single accent', text: 'One color that leads, the others that follow: otherwise nothing stands out.' },
    ],
    today: {
      label: 'And today',
      text: 'The association kept the slogan “Créateur de vocations”. Its website and logo have evolved since, without using these concepts.',
      image: { src: img('site-aujourdhui.jpg'), label: 'vocajob.com today' },
    },
  },
  nextStudy: { title: 'Voyages E.Leclerc', text: 'A travel website that evolves, redesign after redesign' },
};
