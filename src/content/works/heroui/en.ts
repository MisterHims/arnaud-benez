import type { HerouiContent } from './fr';

// HeroUI case study, English translation (same blocks as French)

const img = (name: string) => `/assets/works/heroui/${name}`;

export const herouiEn: HerouiContent = {
  meta: {
    title: 'HeroUI: a component library put to the test',
    description: 'Volunteer contributor to HeroUI (formerly NextUI): stress tests, bugs reproduced on real devices and three merged documentation fixes.',
    image: img('site.jpg'),
  },
  back: 'All my work',
  kicker: { label: 'Open source', tags: ['React', 'Component library'] },
  title: 'HeroUI, a component library put to the test',
  lead: 'Volunteer contributor to HeroUI, formerly NextUI: stress tests and exchanges with its founder, Junior Garcia, bugs reproduced on real devices, and documentation fixed where it broke installations.',
  summary: [
    { label: 'In short', text: 'Testing a widely used React library, reporting its bugs and fixing its documentation.' },
    { label: 'The challenge', text: 'Finding what breaks where nobody looks: on real devices, in real projects.' },
    { label: 'What it shows', text: 'Rigor in testing and direct exchanges with the project’s founder.' },
  ],
  facts: {
    items: [
      { label: 'Role', value: 'Volunteer contributor: tests, bug reports, documentation' },
      { label: 'Period', value: '2023 – 2024' },
      { label: 'Project', value: 'HeroUI, formerly NextUI: open source React component library' },
    ],
    toolsLabel: 'Contributions',
    tools: ['Stress tests', 'Real-device testing', '3 merged PRs'],
  },
  hero: { src: img('site.jpg'), label: 'heroui.com' },
  project: {
    title: 'The project',
    paragraphs: [
      'HeroUI is an open source component library for React, launched by Junior Garcia under the name NextUI. It relies on React Aria for accessibility and on Tailwind CSS for styling.',
      'The project became a company backed by Y Combinator, and NextUI was renamed HeroUI in January 2025. I contributed as a volunteer, when it was still called NextUI.',
    ],
    facts: [
      { label: 'The founder', value: 'Junior Garcia' },
      { label: 'The tech', value: 'React, React Aria, Tailwind CSS' },
      { label: 'My status', value: 'Contributor, “Contributor” badge on GitHub' },
      { label: 'The name', value: 'NextUI, then HeroUI since January 2025' },
    ],
    stats: [
      { value: '31.2k', label: 'stars on GitHub' },
      { value: '31.8M', label: 'npm downloads per month, whole ecosystem' },
      { value: '120+', label: 'web and native components' },
      { value: 'YC', label: 'backed by Y Combinator' },
    ],
    statsNote: 'Figures shown on heroui.com, taken in November 2026.',
  },
  library: {
    chapter: 'Overview',
    name: 'The design system',
    title: 'The library in pictures',
    lead: 'Semantic colors rather than a raw palette, a theme you set once that follows on the web as on mobile, and accessible components built on React Aria. That is the foundation I was putting to the test.',
    images: [
      { src: img('theme-web-mobile.png'), label: 'One theme on the web and on mobile (React and React Native)' },
      { src: img('couleurs-semantiques.png'), label: 'Semantic colors, in light and dark' },
      { src: img('calendrier-couleur.png'), label: 'Calendar and color picker' },
      { src: img('plage-de-dates.png'), label: 'Selecting a date range (RangeCalendar)' },
      { src: img('doc-select.png'), label: 'The Select page of the current documentation. In 2023, I had fixed its earlier version (PR #1509)' },
    ],
    source: 'Screenshots from heroui.com, December 2026. The design system and the components are the work of the HeroUI team; my contribution is detailed in the following chapters.',
  },
  tests: {
    chapter: 'Chapter 1',
    name: 'The tests',
    title: 'Breaking the components before users do',
    lead: 'Stress tests, real devices, and reports precise enough to be fixed.',
    paragraphs: [
      'A component library is not judged by its home page, but by what happens when thousands of developers use it in conditions nobody had anticipated.',
      'That is mostly where I contributed: pushing the components to their limits, on real devices, then discussing it directly with Junior Garcia, the project’s founder.',
    ],
    upcoming: { label: 'To be completed', title: 'The stress tests with Junior Garcia', text: 'Components tested, scenarios, what broke and what changed next: the details of these exchanges are coming soon.', draft: true },
    android: {
      label: 'A public case: the dropdown menu on Android',
      title: 'On phones, the menu no longer responded to touch',
      text: 'Several developers reported menu items impossible to tap on Android, while everything worked in Chrome’s emulator. I reproduced the problem on my own phone to isolate the cause.',
      log: [
        { date: 'Sept. 1, 2023', title: 'The culprit: the blurred backdrop', text: 'With the “backdrop” property, the component no longer responds to touch. The Popover has the same flaw. Tested on a Pixel 6a, Android 13, Chrome 116.' },
        { date: 'Sept. 2, 2023', title: 'The founder’s question', text: 'Junior Garcia asks whether the tests come from a real device or from Chrome’s tools: that makes all the difference.' },
        { date: 'Sept. 3, 2023', title: 'The counter-test', text: 'Same result in a React Aria maintainer’s test project, and in Microsoft Edge.' },
        { date: 'Sept. 6, 2023', title: 'The proof', text: 'I share what React Aria’s official example returns on my phone, to separate the two problems.' },
      ],
      note: 'The touch detection fix shipped in React Aria, and the blurred backdrop was identified as a separate problem.',
      link: { label: 'See discussion #1349', href: 'https://github.com/heroui-inc/heroui/issues/1349' },
      image: { src: img('discussion-1349.jpg'), label: 'Discussion #1349 on GitHub' },
    },
    table: {
      label: 'Another case: the multi-select table',
      title: 'A hydration error with Next.js',
      link: { label: 'See discussion #1729', href: 'https://github.com/heroui-inc/heroui/issues/1729' },
      steps: [
        { title: 'The diagnosis', text: 'The server and the browser do not generate the same IDs: the selection column only exists in the browser.' },
        { title: 'The workaround', text: 'Loading the table in the browser only, with a dynamic import without server rendering.' },
        { title: 'Its limit', text: 'I reported it too: a brief white flash before the dark theme applies.' },
      ],
    },
  },
  docs: {
    chapter: 'Chapter 2',
    name: 'The documentation',
    title: 'Three fixes, all merged',
    lead: 'When the example to copy points to a package that does not exist.',
    text: 'In a library, the documentation is the first code people copy. A mistake in an example is an error in thousands of projects. My three code contributions are about that, all merged by Junior Garcia.',
    image: { src: img('pr-1509.jpg'), label: 'PR #1509: the package fixed' },
    merged: 'Merged',
    linkLabel: 'See on GitHub',
    prs: [
      { id: 'PR #1509', date: 'Aug. 28, 2023', title: 'Select page', text: 'The install command and the example’s import pointed to “use-infinity-scroll”, a package that does not exist: “use-infinite-scroll”. And a few typos.', href: 'https://github.com/heroui-inc/heroui/pull/1509' },
      { id: 'PR #1518', date: 'Aug. 29, 2023', title: 'Listbox and Dropdown pages', text: 'Typos and duplicated passages in both pages.', href: 'https://github.com/heroui-inc/heroui/pull/1518' },
      { id: 'PR #1520', date: 'Aug. 29, 2023', title: 'The follow-up', text: 'A missing comma in a Dropdown code example, added at the founder’s request.', href: 'https://github.com/heroui-inc/heroui/pull/1520' },
    ],
  },
  lessons: {
    chapter: 'Chapter 3',
    name: 'What I keep from it',
    title: 'What this project taught me',
    lead: 'And what I have applied to my own interfaces ever since.',
    items: [
      { title: 'An emulator is not a phone', text: 'The bug only existed on a real device. Test where the users are, not only where you develop.' },
      { title: 'Documentation is code', text: 'A wrong package name in an example breaks the installation for everyone who copies it.' },
      { title: 'A good report saves days', text: 'Device, system, browser, versions, counter-tests: precise enough that the maintainers only have to fix it.' },
    ],
  },
  next: { title: 'MajiTV', text: 'A Twitch channel with its own cult' },
};
