import type { MajitvContent } from './fr';

// MajiTV case study, English translation (same blocks as French)

const img = (name: string) => `/assets/works/majitv/${name}`;

const pillars = (prefix: string) => [
  { src: img(`${prefix}-couleurs.jpg`), label: 'Colors' },
  { src: img(`${prefix}-formes.jpg`), label: 'Shapes' },
  { src: img(`${prefix}-typographie.jpg`), label: 'Typography' },
  { src: img(`${prefix}-ambiance.jpg`), label: 'Mood' },
];

export const majitvEn: MajitvContent = {
  meta: {
    title: 'MajiTV: a Twitch channel with its own cult',
    description: 'Visual identity advice for a Twitch channel: a trendboard to set the visual style, then feedback on every design by the graphic designers and pixel artists.',
    image: img('en-jeu.jpg'),
  },
  back: 'All my work',
  kicker: { label: 'Collaboration', tags: ['Streaming', 'Visual identity'] },
  title: 'MajiTV, a Twitch channel with its own cult',
  lead: 'I helped a streamer, who converts his viewers to indie games, find the visual style of his new Twitch channel: a trendboard to lay the foundations, then my feedback on every design by the graphic designers and pixel artists who dressed it, from overlays to badges.',
  summary: [
    { label: 'In short', text: 'Helping a new Twitch channel find its visual style, then stick to it.' },
    { label: 'The challenge', text: 'Standing out on a platform where every channel shows the same things.' },
    { label: 'What it shows', text: 'Being able to guide an identity, even outside my field: here, pixel art.' },
  ],
  facts: {
    items: [
      { label: 'Role', value: 'Visual identity and art direction advice' },
      { label: 'Period', value: 'April – August 2023' },
      { label: 'Client', value: 'MajiTV, a Twitch channel being launched' },
    ],
    toolsLabel: 'My part',
    tools: ['Trendboard', 'Visual style', 'Feedback on the designs'],
    followedLabel: 'Designs followed',
    followed: ['Overlays', 'Panels', 'Badges', 'Offline screen', 'Schedule'],
  },
  hero: [
    { src: img('en-jeu.jpg'), label: 'In game' },
    { src: img('ecran-discussion.jpg'), label: 'Chat screen' },
    { src: img('hero-panneaux.jpg'), label: 'Channel panels' },
    { src: img('hero-hors-ligne.jpg'), label: 'Offline screen' },
    { src: img('hero-planning.jpg'), label: 'Weekly schedule' },
  ],
  intro: {
    title: 'A channel to bring to life',
    paragraphs: [
      'Maji was launching his Twitch channel. On a platform where thousands of streams look alike, he wanted an image of his own, consistent from the logo down to the smallest banner, that makes people want to stay and come back.',
      'His character was already there: a “self-proclaimed master of video games”, come to convert his viewers to indie games, gravedigger of the big AAA titles. His favorite games were dark, red and black, a bit occult, often in pixel art. What remained was turning this character and these tastes into rules.',
      'Pixel art is not my field of choice. My role was elsewhere: helping him know which identity suited him, then making sure it was respected. Maji asked for my opinion on most of the designs made by independent graphic designers and pixel artists.',
    ],
    facts: [
      { label: 'The client', value: 'Maji, a streamer, launching his channel' },
      { label: 'The medium', value: 'Twitch: the live stream, its screens and alerts' },
      { label: 'My role', value: 'The trendboard, the visual style, and feedback on every design' },
      { label: 'The tastes', value: 'Persona 5, Cult of the Lamb, Hyper Light Drifter' },
      { label: 'The common thread', value: 'A fictional cult converting people to indie games' },
    ],
    chapters: [
      { id: 'trendboard', chapter: 'Chapter 1', title: 'The trendboard', text: 'Three games, one grid' },
      { id: 'culte', chapter: 'Chapter 2', title: 'The cult live', text: 'Overlays and vocabulary' },
      { id: 'chaine', chapter: 'Chapter 3', title: 'The channel', text: 'Panels, badges, offline' },
      { id: 'planning', chapter: 'Chapter 4', title: 'The schedule', text: 'Pixel art for everyday use' },
    ],
  },
  trendboard: {
    chapter: 'Chapter 1',
    name: 'The trendboard',
    title: 'Three games, one reading grid',
    lead: 'Colors, shapes, typography, mood: from intuition to decisions.',
    paragraphs: [
      'Before ordering a single design, I put together a 24-page trendboard. Three games Maji loves, three very distinctive worlds, scrutinized with the same grid: colors, shapes, typography, mood.',
      'The goal: moving from “I like this style” to precise choices, which Maji could pass on to every designer and defend everywhere.',
    ],
    cover: { src: img('trendboard-couverture.jpg'), label: 'Trendboard, cover' },
    keptLabel: 'What we kept',
    references: [
      {
        number: 'Reference 1',
        name: 'Persona 5',
        colors: [
          { hex: '#A41916', role: 'Dominant' },
          { hex: '#020000', role: 'Supporting' },
          { hex: '#F2C865', role: 'Accent' },
        ],
        points: [
          { title: 'Colors', text: 'Only two reds, lots of gradients, and a golden yellow for accents.' },
          { title: 'Shapes and typography', text: 'Halftones, stripes, torn edges; letters cut out and mixed like a ransom note.' },
        ],
        kept: 'The energy and the red and black contrast, but not the cut-out letters: too hard to read in a live banner.',
        slides: pillars('persona5'),
      },
      {
        number: 'Reference 2',
        name: 'Cult of the Lamb',
        colors: [
          { hex: '#292626', role: 'Dominant' },
          { hex: '#FB273A', role: 'Accent' },
          { hex: '#F2EEDA', role: 'Texts' },
        ],
        points: [
          { title: 'Colors', text: 'A very dark gray rather than black, four levels of red, a cream kept for text areas.' },
          { title: 'Shapes and typography', text: 'Brush strokes, occult symbols, crosses; gothic titles and serif texts.' },
        ],
        kept: 'Almost everything: the brush strokes, the crosses, the red serif for usernames, and above all the idea of the cult, which becomes the channel’s vocabulary.',
        slides: pillars('cotl'),
      },
      {
        number: 'Reference 3',
        name: 'Hyper Light Drifter',
        colors: [
          { hex: '#E61C54', role: 'Dominant' },
          { hex: '#4D32B8', role: 'Dominant 2' },
          { hex: '#010101', role: 'Black' },
          { hex: '#F6D2E6', role: 'Light' },
        ],
        points: [
          { title: 'Colors', text: 'Duller tones, lots of gradients, several levels of blacks and saturated whites.' },
          { title: 'Shapes and typography', text: 'Pixel art, geometric flat shapes, angular glyphs that look engraved.' },
        ],
        kept: 'Pixel art, for lighter materials like the weekly schedule.',
        slides: pillars('hld'),
      },
    ],
    conclusion: {
      label: 'The conclusion',
      title: 'All three games speak red and black. Everything else sets them apart.',
      text: 'The same color family, but shapes and typefaces that have nothing in common. That is what gives them their personality, and so that is where MajiTV’s had to be found: a red and black base, and a writing all its own.',
      image: { src: img('trendboard-conclusion.jpg'), label: 'Trendboard, conclusion' },
    },
  },
  cult: {
    chapter: 'Chapter 2',
    name: 'The cult live',
    title: 'Followers rather than subscribers',
    lead: 'The live screens and their vocabulary.',
    text: 'Maji converts people to indie games: his community therefore becomes a cult, entirely fictional and embraced as the channel’s folklore. On Twitch, everyone shows the same things: a goal, the latest donations, the latest subscribers. At MajiTV, these words take on the cult’s tone: viewers become followers, and every support an offering.',
    words: [
      { before: 'Subscriber goal', after: 'Goal' },
      { before: 'Biggest donation', after: 'Top offering' },
      { before: 'Latest donation', after: 'Latest offering' },
      { before: 'Latest subscriber', after: 'Latest follower' },
    ],
    roleLabel: 'My role',
    role: 'These screens were made by independent graphic designers and pixel artists. Maji submitted them to me: I checked that they stayed true to the style, readable live, and left room for the game.',
    live: { src: img('en-jeu.jpg'), label: 'In game' },
    livePoints: [
      { title: 'The seal', text: 'The logo, set in an ink stain at the top left: present without stealing the show from the game.' },
      { title: 'The banner', text: 'Alerts slide in at the bottom, on a shadow edge that sets them apart from any image.' },
      { title: 'Room for the game', text: 'Nothing in the center: the camera and the info stay in the corners, the game breathes.' },
    ],
    chat: {
      label: 'The chat screen',
      image: { src: img('ecran-discussion.jpg'), label: 'Chat screen' },
      text: 'For moments without a game, a screen where the camera and the chat take all the space.',
      points: [
        { title: 'At the top', text: 'The cult’s four counters, separated by brush-drawn crosses.' },
        { title: 'On the right', text: 'The chat, in a red frame with ragged edges, like a torn page.' },
        { title: 'At the bottom', text: 'A scrolling message for announcements, with the date and time.' },
      ],
    },
  },
  channel: {
    chapter: 'Chapter 3',
    name: 'The channel',
    title: 'The cult, even off air',
    lead: 'The channel page, its panels, its badges and its offline screen.',
    text: 'A Twitch channel is also everything you see outside the live stream: its page, its presentation panels, the screen shown when the live is off, the subscribers’ badges. Everywhere, the same language.',
    role: 'As with the overlays, these designs come from specialized designers. My job: keeping things consistent from one medium to another and giving my opinion on each version.',
    panels: { src: img('panneaux.jpg'), label: 'Channel panels' },
    panelPoints: [
      { title: 'Hanging signs', text: 'Eight panels on the same template: a brick wall, chains, a red glow. An icon, a title, a subtitle in red.' },
      { title: 'The guru’s voice', text: 'The guide introduces himself, the chat rules recall that the cult is fictional and that spoilers are forbidden. The keywords stand out in red.' },
      { title: 'Every channel', text: 'The Discord becomes “Le Culte de Maji”; YouTube brings together three channels: the live, the replays and cartomancy.' },
    ],
    badges: {
      label: 'Subscriber badges',
      title: 'The longer you stay, the more sacred the object',
      text: 'On Twitch, a subscriber’s badge changes with their seniority. Here, each tier is an object of the cult: a scroll at one month, then a pentagram, a candle, a dagger, a heart, and the coffin after a year.',
      quote: 'The subscription itself is presented in the same tone: “there is the good follower and the bad follower”.',
      image: { src: img('badges.jpg'), label: 'Subscriber badges' },
    },
    offline: {
      label: 'When the live is off',
      text: 'The offline screen, in pixel art: two hooded followers clean up in front of the cathedral, while a phone displays “OFFLINE”. Even absent, the cult goes on.',
      image: { src: img('hors-ligne.jpg'), label: 'Offline screen' },
    },
  },
  planning: {
    chapter: 'Chapter 4',
    name: 'The schedule',
    title: 'Pixel art for everyday use',
    lead: 'The week’s appointment, to share on social media.',
    label: 'The schedule',
    image: { src: img('planning.jpg'), label: 'Weekly schedule' },
    text: 'The weekly schedule, published on social media, carries on the trendboard’s pixel art legacy: a graveyard setting, a throne, candles, and always red and black.',
    note: 'Pixel art is not my specialty. But it was by spotting it in the trendboard that Maji found the style that suited him, and that is where we steered the designs.',
    points: [
      { title: 'A fixed grid', text: 'Seven days, two slots per evening: just change the time, the image and the title.' },
      { title: 'Useful links', text: 'Twitch, Twitter and the YouTube replays, lined up to the right of the title.' },
    ],
  },
  next: { title: 'My brand, carved like a rune', text: 'My personal visual identity' },
};
