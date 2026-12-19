import type { IdentityContent } from './fr';

// "My identity" project, English translation (same blocks as French)

const img = (name: string) => `/assets/works/identite/${name}`;

export const identityEn: IdentityContent = {
  meta: {
    title: 'My brand, carved like a rune',
    description: 'My personal identity: an AB monogram made only of straight lines, between Nordic runes and video games, a bluish-black palette, a pattern and mountains, from business cards to this website.',
    image: '/assets/works/identite.jpg',
  },
  back: 'All my work',
  kicker: { label: 'Personal project', tags: ['Visual identity'] },
  title: 'My brand, carved like a rune',
  lead: 'My personal identity: an AB monogram drawn only with straight lines, inspired by Nordic runes and video games, a bluish-black palette and black and white mountains. Created for my freelance business, it still signs this website today.',
  summary: [
    { label: 'In short', text: 'My personal identity: a monogram, a palette, a pattern and their materials.' },
    { label: 'The challenge', text: 'Being your own client: summing yourself up in one sign, without falling into a generic logo.' },
    { label: 'What it shows', text: 'A brand built on simple rules, which has held up for years.' },
  ],
  facts: {
    items: [
      { label: 'Role', value: 'Designer, from the monogram idea to the business cards' },
      { label: 'Period', value: 'My freelance years, 2015 – 2018' },
    ],
    toolsLabel: 'Deliverables',
    tools: ['Monogram', 'Logotype', 'Palette', 'Pattern', 'Business cards', 'Website'],
    today: { label: 'Today', value: 'The monogram still signs this website' },
  },
  hero: [
    { src: '/assets/works/identite.jpg', label: 'The monogram' },
    { src: img('grille-construction.jpg'), label: 'The construction grid' },
    { src: img('logotype.jpg'), label: 'The logotype' },
    { src: img('contenants.jpg'), label: 'The containers' },
    { src: img('cartes-de-visite.jpg'), label: 'The business cards' },
  ],
  context: {
    eyebrow: '01 - Context',
    title: 'Being your own client',
    paragraphs: [
      'When I started freelancing, I needed a signature: something to put on a website, a business card, an invoice or a profile picture, that says who I am even before my name.',
      'Self-taught before going to school, I learned computing by taking problems apart, then graphic design at school. I wanted an identity in that image: built, precise, a bit technical, but with a share of imagination.',
    ],
    facts: [
      { label: 'The client', value: 'Myself, the most demanding of all' },
      { label: 'The need', value: 'A signature for my freelance business' },
      { label: 'The materials', value: 'Website, business cards, social media, documents' },
      { label: 'The common thread', value: 'Simple rules, applied everywhere' },
    ],
    chapters: [
      { id: 'idee', chapter: 'Chapter 1', title: 'The idea', text: 'Three sources, one sign' },
      { id: 'construction', chapter: 'Chapter 2', title: 'The construction', text: 'A 45° grid' },
      { id: 'declinaisons', chapter: 'Chapter 3', title: 'The variants', text: 'Containers and logotype' },
      { id: 'couleurs', chapter: 'Chapter 4', title: 'Colors and texture', text: 'Palette, pattern, mountains' },
      { id: 'usage', chapter: 'Chapter 5', title: 'In use', text: 'Cards, website, today' },
    ],
  },
  idea: {
    chapter: 'Chapter 1',
    name: 'The idea',
    title: 'Three sources, a single sign',
    lead: 'My initials, Nordic runes and video games.',
    text: 'I wanted a sign that truly looks like me, not just an “AB” set in a trendy typeface. Three things mattered to me: my initials, my taste for the Nordic world, and video games, which led me to computing.',
    image: { src: img('initiales-runes-jeu.jpg'), label: 'Initials, runes and video games' },
    sources: [
      { title: 'My initials', text: 'The A reads on the left, like a chevron. The B reads on the right, with its two bowls. Both letters share the same vertical stem.' },
      { title: 'Nordic runes', text: 'Signs made only of straight strokes, designed to be carved. The monogram follows the same rule: not a single curve.' },
      { title: 'Video games', text: 'Four branches around a center: a gamepad’s directional cross, as a discreet nod.' },
    ],
  },
  construction: {
    chapter: 'Chapter 2',
    name: 'The construction',
    title: 'One grid, one angle, one thickness',
    lead: 'Simple rules, for a sign that stays sharp at every size.',
    image: { src: img('grille-construction.jpg'), label: '45° construction grid' },
    rules: [
      { title: 'A single angle', text: 'Everything is drawn at 45°, plus a vertical stem and a horizontal bar. A simple grid, easy to redraw and adapt.' },
      { title: 'A single thickness', text: 'The stroke and the gap between two strokes have the same measure, “x”. That is what gives the sign its balance and sharpness.' },
      { title: 'No curve', text: 'Like a rune, the sign could be carved or cut out. It stays sharp on screen, very small as well as very large.' },
    ],
    scaleLabel: 'From large format to favicon',
    scaleNote: 'The real monogram, rendered live: the same drawing, from this website’s header to the browser tab.',
    logoLabel: 'AB logo',
  },
  variants: {
    chapter: 'Chapter 3',
    name: 'The variants',
    title: 'A sign that fits in every frame',
    lead: 'Square, rounded square, round, and the full logotype.',
    text: 'A personal logo mostly lives in small imposed frames: a round profile picture, an app icon, a stamp. So I drew it to fit the three most common shapes, without any retouching.',
    containers: [
      { title: 'Square', text: 'For print, stamps and documents.' },
      { title: 'Rounded square', text: 'For app icons and the favicon.' },
      { title: 'Round', text: 'For avatars on social media and messaging apps.' },
    ],
    images: [
      { src: img('contenants.jpg'), label: 'Three container shapes' },
      { src: img('logotype.jpg'), label: 'The full logotype' },
    ],
    logotype: {
      label: 'The logotype',
      text: 'Next to the monogram, a vertical rule then my name in widely spaced capitals, and my job underneath, thinner. The letter spacing echoes the sign’s width: the block reads as one.',
      uses: [
        { title: 'The monogram alone', text: 'When space is short: avatar, favicon, corner of a document.' },
        { title: 'The full logotype', text: 'When you need to introduce yourself: header, signature, first page.' },
      ],
    },
  },
  colors: {
    chapter: 'Chapter 4',
    name: 'Colors and texture',
    title: 'Bluish black, cold white, and mountains',
    lead: 'A sober palette, a pattern and images for the mood.',
    text: 'A deliberately colorless palette. A portfolio is a setting: the color comes from the projects.',
    palette: [
      { hex: '#101820', name: 'Pantone Black 6 C', cmyk: 'CMYK 82 / 71 / 59 / 75', rgb: 'RGB 16 / 24 / 32', text: 'A bluish black rather than pure black: softer on screen, deeper in print. That of a Nordic night.', dark: true },
      { hex: '#FAFCFF', name: 'Not quite white', cmyk: 'CMYK 1 / 0 / 0 / 0', rgb: 'RGB 250 / 252 / 255', text: 'A hint of blue, to stay in the same cold family as the black.', dark: false },
      { hex: '#E8E9EB', name: 'Light gray', cmyk: 'CMYK 8 / 5 / 5 / 0', rgb: 'RGB 232 / 233 / 235', text: 'To separate areas without adding color.', dark: false },
    ],
    materials: [
      { src: img('motif.jpg'), label: 'The pattern', title: 'The pattern', text: 'The monogram repeated and nested until it forms an interlace, like the knots of Nordic ornaments. Very discreet, tone on tone, it dresses a background without weighing it down.', pos: 'center' },
      { src: img('montagnes.jpg'), label: 'The mountains', title: 'The mountains', text: 'Black and white peaks, for the Nordic world and the idea of progress. The slanted bands that cut my boards echo their ridges.', pos: 'center 40%' },
    ],
  },
  usage: {
    chapter: 'Chapter 5',
    name: 'In use',
    title: 'From business cards to this website',
    lead: 'What the identity became, on paper and on screen.',
    cards: {
      label: 'The business cards',
      image: { src: img('cartes-de-visite.jpg'), label: 'Business cards, front and back' },
      sides: [
        { title: 'The front', text: 'The icon set on the mountains: you recognize the sign before reading the name.' },
        { title: 'The back', text: 'The name, the job and the contacts on the pattern, with the A’s chevron coming out of the corner.' },
      ],
    },
    firstSite: {
      label: 'The first website',
      paragraphs: [
        'A single full-screen page: Home, About, Portfolio and Contact, with a portfolio scrolling horizontally. The title introduced itself simply: “UI/UX Designer, Front-end developer, based in Paris”.',
        'My favorite detail: the menu lit up as you read, section after section, like a progress gauge. I had coded it myself, in HTML, CSS and jQuery.',
      ],
      menuLabel: 'Menu, section 3 of 4',
      menu: ['Home', 'About', 'Portfolio', 'Contact'],
    },
    today: {
      label: 'And today',
      title: 'The website changed, the sign stayed',
      text: 'This portfolio was entirely redone, with a deeper black and a new typeface. The monogram has not moved a single stroke: it signs the header of every page. That is probably the best test for a logo: staying right, years later.',
    },
  },
  next: { title: 'Vocajob', text: 'Three concepts to spark vocations' },
};
