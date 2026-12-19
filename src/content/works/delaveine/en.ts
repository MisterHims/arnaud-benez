import type { DelaveineContent } from './fr';

// Delaveine case study, English translation (same blocks as French)

const img = (name: string) => `/assets/works/delaveine/${name}`;

export const delaveineEn: DelaveineContent = {
  meta: {
    title: 'Delaveine: a fashion store, on every screen',
    description: 'My first job: the responsive redesign of the e-commerce website of Delaveine, a Parisian menswear brand, from the home page to payment, with newsletters and icons.',
    image: img('accueil.jpg'),
  },
  back: 'All my work',
  kicker: { label: 'Case study', tag: 'Delaveine - Fashion e-commerce' },
  title: 'A fashion store, on every screen',
  lead: 'For Delaveine, I rethought the e-commerce website, working with an external developer: an editorial home page, a catalog where you buy in one move, a four-step checkout, and a responsive version for tablet and mobile.',
  aside: {
    label: 'A project apart',
    title: 'Why I still show it',
    paragraphs: [
      'Delaveine was my first job: where it all began. Looking back, the design bears the mark of its time and of my beginnings: lots of typefaces, effects I would no longer use today. An honest result, but a beginner’s.',
      'Yet it is the project that taught me the job: thinking a store through from start to finish, from the home page to payment and on every screen, at a time when responsive design was not yet a given. I keep it here out of attachment, and for how far I have come since.',
    ],
  },
  summary: [
    { label: 'In short', text: 'My first job: the web profile of a Parisian menswear brand.' },
    { label: 'The challenge', text: 'Growing the online sales of a brand known for its stores, with a website designed before mobile arrived.' },
    { label: 'What it shows', text: 'My beginnings: an e-commerce website already thought through end to end, from the home page to payment, on desktop, tablet and mobile.' },
  ],
  facts: {
    role: { label: 'Role', value: 'Graphic and web designer' },
    details: [
      { title: 'Web', text: 'responsive redesign, maintenance and evolutions of the website' },
      { title: 'Communication', text: 'newsletters, posters, ads, banners' },
      { title: 'Content', text: 'product photo retouching and compositing' },
    ],
    items: [
      { label: 'Period', value: 'February 2013 – June 2015' },
      { label: 'Team', value: 'Two product managers, admin and marketing, orders, two stylists, a photographer, and an external developer for the back-end' },
    ],
    toolsLabel: 'Tools',
    tools: ['Photoshop', 'HTML', 'CSS'],
  },
  hero: [
    { src: img('accueil.jpg'), label: 'Home page', pos: 'center top' },
    { src: img('tablette-paysage.jpg'), label: 'Tablet, landscape' },
    { src: img('fiches-produits.jpg'), label: 'Product page', pos: 'center top' },
    { src: img('catalogue.jpg'), label: 'Catalog', pos: 'center top' },
    { src: img('tunnel-panier.jpg'), label: 'Cart', pos: 'center top' },
  ],
  context: {
    eyebrow: '01 - Context',
    title: 'A Parisian brand since 1963',
    paragraphs: [
      'Delaveine is a Parisian menswear and accessories brand, founded in 1963, with stores in the heart of Paris. For a long time, the brand mostly relied on its shops and posters to make itself known.',
      'I started there as the only in-house web profile: the website, but also the newsletters, the promotional visuals and the product photos. An external developer backed me up, especially for most of the back-end development.',
      'Around me: two product managers, a person in charge of admin and marketing (with whom I prepared the newsletters), a person in charge of orders, two stylists and a photographer.',
    ],
    facts: [
      { label: 'The brand', value: 'Menswear and accessories, in Paris since 1963' },
      { label: 'The website', value: 'Online since 2006' },
      { label: 'My job', value: 'First job, only in-house web profile' },
      { label: 'Development', value: 'An external developer, mostly for the back-end' },
    ],
    chapters: [
      { id: 'site', chapter: 'Chapter 1', title: 'The website', text: 'Home page, catalog, product page' },
      { id: 'ecrans', chapter: 'Chapter 2', title: 'Every screen', text: 'Desktop, tablet, mobile' },
      { id: 'tunnel', chapter: 'Chapter 3', title: 'The checkout', text: 'From cart to payment' },
      { id: 'newsletters', chapter: 'Chapter 4', title: 'Newsletters and icons', text: 'The brand beyond the website' },
    ],
  },
  site: {
    chapter: 'Chapter 1',
    name: 'The website',
    title: 'An online store that makes people want to buy',
    lead: 'Showing the products, telling the season’s story, and selling without detours.',
    text: 'The website had existed since 2006. I suggested rethinking it entirely, to show the products better, gain readability and follow customers on every screen.',
    home: { src: img('accueil.jpg'), label: 'Home page, 1,400 px', width: 1400, height: 2551 },
    homePoints: [
      { title: 'A header in four moves', text: 'Navigation, My account, Search, My cart: four big entries, always in the same place, from desktop to mobile.' },
      { title: 'A home page that tells the season’s story', text: 'An editorial mosaic (autumn knitwear, new shirt collection, look book) before the week’s selection.' },
      { title: 'Reassurance in the right place', text: 'Secure payment, shipping within 24 h, free delivery, satisfied or refunded: recalled at the bottom of every page.' },
    ],
    catalogue: {
      label: 'The catalog',
      text: 'Hundreds of items to browse: people had to find things fast, and buy without detours.',
      slides: [
        { src: img('catalogue.jpg'), label: 'Catalog', pos: 'center top' },
        { src: img('mega-menu.jpg'), label: 'Mega menu', pos: 'center top' },
        { src: img('promotions.jpg'), label: 'Promotions', pos: 'center top' },
      ],
      steps: [
        { title: 'Filters always in sight', text: 'Products, colors, sizes and discounts in a fixed column, with sorting and a reset.' },
        { title: 'Express buying', text: 'On hovering an item: choose your size and add it to the cart without leaving the list.' },
        { title: 'A mega menu', text: 'Tops, bottoms and underwear in a single hover, with the current deals.' },
        { title: 'Readable promotions', text: 'A discount badge and the old price struck through, on the same grid.' },
      ],
    },
    product: {
      label: 'The product page',
      image: { src: img('fiches-produits.jpg'), label: 'Product page' },
      points: [
        { title: 'Everything to choose', text: 'Gallery with zoom, color, size, quantity and size guide gathered in one place.' },
        { title: 'A single main button', text: '“Add to cart” stands out; favorites stay in the background.' },
        { title: 'Completing the look', text: 'Waistcoat, jacket, tie, cufflinks: suggestions to put an outfit together.' },
      ],
    },
  },
  screens: {
    chapter: 'Chapter 2',
    name: 'Every screen',
    title: 'A website that follows the screen',
    lead: 'Desktop, tablets and mobiles, in portrait as in landscape.',
    text: 'The redesign was responsive: a single store that adapts to desktop, tablet and mobile, in portrait as in landscape.',
    devices: [
      { src: img('tablette-portrait.jpg'), label: 'Tablet, portrait' },
      { src: img('petite-tablette-portrait.jpg'), label: 'Small tablet, portrait' },
      { src: img('mobile-portrait.jpg'), label: 'Mobile, portrait' },
      { src: img('tablette-paysage.jpg'), label: 'Tablet, landscape' },
      { src: img('mobile-menu.jpg'), label: 'Mobile, menu open' },
      { src: img('mobile-paysage.jpg'), label: 'Mobile, landscape' },
    ],
    steps: [
      { title: 'A header that folds', text: 'From 1,024 to 320 px, the four entries lose their label and keep their icon, in the same place.' },
      { title: 'A mosaic that rearranges', text: 'Three columns on tablet, two on mobile: the seasonal visuals stay on top.' },
      { title: 'A panel menu', text: 'On mobile, a side drawer: categories, deals, help and newsletter sign-up.' },
      { title: 'The same landmarks everywhere', text: 'Same logo, same icons, same order: no relearning the website when changing screens.' },
    ],
  },
  funnel: {
    chapter: 'Chapter 3',
    name: 'The checkout',
    title: 'From cart to payment, in four steps',
    lead: 'A short, readable and reassuring journey.',
    text: 'The moment you lose the most customers. I designed a short, readable checkout that reassures at every step. Move from one step to the next:',
    slides: [
      { src: img('tunnel-panier.jpg'), label: '1. Cart', pos: 'center top' },
      { src: img('tunnel-adresse.jpg'), label: '2. Address', pos: 'center top' },
      { src: img('tunnel-livraison.jpg'), label: '3. Delivery', pos: 'center top' },
      { src: img('tunnel-paiement.jpg'), label: '4. Payment', pos: 'center top' },
    ],
    caption: 'The personal address visible in the mockups is blurred.',
    steps: [
      { title: 'Four announced steps', text: 'Cart, address, delivery, payment: a progress bar at the top always says where you are.' },
      { title: 'A fixed summary', text: 'Subtotal, promo code, delivery fees and total stay visible on the right, at every step.' },
      { title: 'Saved addresses', text: 'Home, office: you pick a known address or create a new one, side by side.' },
      { title: 'Carriers compared', text: 'Pickup point, home or express: delay, price and conditions on one card each.' },
    ],
  },
  brand: {
    chapter: 'Chapter 4',
    name: 'Newsletters and icons',
    title: 'The brand beyond the website',
    lead: 'Emails and icons consistent with the online store.',
    newsletters: {
      label: 'Newsletters',
      title: 'One operation, one newsletter',
      text: 'Each highlight had its email: sales, free delivery for Christmas, a promo code on the second t-shirt. I prepared them with the person in charge of admin and marketing.',
      points: [
        { title: 'The website in miniature', text: 'Same logo, same menu, same reassurance banner as the online store.' },
        { title: 'An offer readable at a glance', text: 'A date, a benefit, a code: the essentials fit in the first screen.' },
        { title: 'Products ready to buy', text: 'A grid of items with their price and a direct button to the product page.' },
      ],
      note: 'Examples: February and December 2014. Scroll through both previews.',
      previews: [
        { src: img('newsletters-bannieres.jpg'), label: 'Promo code, February 2014', width: 645, height: 2254 },
        { src: img('newsletter-noel.jpg'), label: 'Christmas, December 2014', width: 645, height: 1776 },
      ],
    },
    icons: {
      label: 'The icons',
      title: 'An inventory for the whole website',
      text: 'A board listing each icon and its use (header, signed-in account or not, deals, main menu), with the header at 1,024 and 320 px. An early form of design system, before it had the name.',
      image: { src: img('icones.jpg'), label: 'Website icons' },
    },
    also: {
      label: 'And alongside',
      items: ['Posters', 'Ads', 'Promotional banners', 'Product photo retouching', 'Product database maintenance'],
    },
  },
  next: { title: 'HeroUI', text: 'A component library put to the test' },
};
