// All the text that changes between items lives here.
// Keep the quotes around each text. For ’ use the curly apostrophe, or \' inside '...'.

// Case studies. Each case is a card on Home and Work, and a full case study page
// (the story itself lives in STORIES, in case-content.js).
//   slug      the case's own address on the site: josellovet.com/<slug>/ (add it to vercel.json too)
//   kicker    small line above the title: [company · role, year]
//   sub       one line under the title
//   role, industry, timeline   the facts on the Work page cards
//   product   what the product is (not shown since José made the Work cards 15% shorter; kept for later)
//   slides    screens carousel in the case study: [title, caption]
//   image     optional main image: [file, alt text, width if not 2000], shown in the case header and on
//             the Home and Work cards (until then, the grey mockup). It can end with where its device
//             screen is, [left, top, width, height] in % of the image (tools/cutout.py --hole prints
//             it); then `screen` plays inside it.
//   screen    optional looping video for the device screens: [mp4 file, still image]
//   hidden    true keeps a case off the site (cards, case pages, More case studies) until it's ready
const CASES = [
  {
    id: 'aeroguest-ds',
    slug: 'design-system',
    title: 'How I turned three inconsistent products into one design system',
    kicker: ['AeroGuest · Product Designer & UX Specialist', '2025–2026'],
    sub: 'One system for three products, built from scratch to replace screenshots and copy-paste.',
    role: 'Product Designer, sole owner of the system',
    industry: 'Hospitality, B2B2C SaaS',
    timeline: '6 months, 2025–2026',
    image: [
      '../../images/cases/ds-hero.webp',
      'A laptop showing the Reservations screen in AeroGuest Flow, rebuilt on the new design system',
      1600,
      [9.875, 5.623, 80.812, 78.444],
    ],
    screen: [
      '../../images/cases/ds-reservations-demo.mp4',
      '../../images/cases/ds-reservations-poster.webp',
    ],
    product:
      'AeroGuest runs on three products: Zest, our internal software to manage the hotels; Flow, where hotels manage reservations, guests and property settings; and the Web & App guests use to check in, check out and more, in each hotel’s own brand.',
    slides: [
      [
        'Foundations',
        'Colour in two layers: 9 hues × 10 steps of raw values, then semantic tokens in 6 groups.',
      ],
      [
        'Button',
        '81 variants, designed once: 3 types × 3 sizes × 9 states, in solid and ghost styles.',
      ],
      ['Navigation', 'One organism, four layouts, with edge cases like a lost PMS connection.'],
      [
        'Invoices',
        'A new feature built from the detail page template, with the same tokens and components.',
      ],
    ],
  },
  {
    id: 'aeroguest-analytics',
    slug: 'dashboards',
    hidden: true, // waiting for José's content: not listed anywhere, /dashboards/ goes to Work
    title: 'From raw data to dashboards hotel teams act on',
    kicker: ['AeroGuest · Product Designer & UX Specialist', '2026'],
    sub: 'From raw numbers to clear decisions. Analytics dashboards designed from scratch for a hospitality platform.',
    role: 'Product Designer & UX Specialist',
    industry: 'Hospitality, B2B2C SaaS',
    timeline: '2026',
    product:
      'AeroGuest captures data at every step of the guest journey, from check-in to check-out. It existed only as raw numbers: hard to read, harder to act on.',
    slides: [
      ['Overview', 'The numbers that matter, at a glance.'],
      ['Trends', 'How the key metrics move over time.'],
      ['Breakdowns', 'From the big picture down to the detail.'],
      ['Data patterns', 'Charts and tables designed as reusable patterns.'],
    ],
  },
  {
    id: 'aeroguest-gij',
    slug: 'guest-check-in',
    title: 'Guests the hotel couldn’t reach, now checking in on their own',
    kicker: ['AeroGuest · Product Designer & UX Researcher', '2026'],
    sub: 'One QR code, no booking number. Guests scan it in the lobby or their room and find their booking with details they already know.',
    role: 'Product Designer & UX Researcher',
    industry: 'Hospitality, B2B2C SaaS',
    timeline: '3 weeks',
    image: [
      '../../images/cases/gij-hero.webp',
      'Three phones with the guest check-in flow in a hotel’s brand: Let’s find your reservation, the last name field, and Welcome, Mr. Llovet',
      1722,
    ],
    product:
      'Two groups, two problems. For some guests the hotel had no email or phone, so the invitation never reached them. Others got it and skipped it, and I had to find out why.',
    slides: [
      ['Find your reservation', 'Lobby or room. One link, two buttons.'],
      ['Last name', 'One field to start. More only if the match is ambiguous.'],
      ['Welcome', 'Name, room and check-out confirm the match. “Not me” undoes a wrong one.'],
      ['Checked in', 'Key, tips, extras and Wi-Fi, in the hotel’s own brand.'],
    ],
  },
  {
    id: 'formalize',
    slug: 'formalize',
    title: 'How I made dense compliance tools feel simple',
    kicker: ['Formalize · Product Designer', '2024–2025'],
    sub: 'A design system built from the ground up, and a clearer, more professional platform on top of it.',
    role: 'Product Designer, sole owner of the design system',
    industry: 'Compliance, B2B SaaS',
    timeline: '2024–2025',
    image: [
      '../../images/cases/fz-hero.webp',
      'A laptop showing the Tasks board in Formalize, rebuilt on the new design system',
      1600,
    ],
    product:
      'Formalize helps companies manage regulatory compliance and risk, with DORA, NIS2, GDPR, ISO 27001 and risk management in one platform.',
    slides: [
      ['Tasks', 'List, board and annual wheel: three views of the same tasks.'],
      ['Risks', 'Heat map and risk register.'],
      ['Analytics', 'DORA register data checks.'],
      ['Automations', 'The workflow builder.'],
    ],
  },
];
// cases still being written: listed as "Coming soon" on Home and Work (see soonHTML in components.js)
const SOON = CASES.filter((c) => c.hidden);
CASES.splice(0, CASES.length, ...CASES.filter((c) => !c.hidden));

// Testimonials: name, role, the short text on the card, the full text in the popup,
// and an optional photo (a square black-and-white file in images/).
// Those without text show "Recommendation coming soon" until the real one arrives.
const QUOTES = [
  {
    name: 'Morten Becker Grønning',
    role: 'Chief Product Officer, AeroGuest',
    photo: '../../images/morten-becker-gronning.jpg',
    short:
      'He involved developers from the planning stage, broke the work into pieces they could build and ship, and agreed on priorities and trade-offs. He knows enough frontend to discuss implementation on the developers’ terms, and he stayed close during the build, so questions got solved quickly.',
    full: [
      'As a CPO, I value designers I can hand a messy problem to and trust that it will move forward. José is one of them.',
      'At AeroGuest he owned the UX for key product areas. He was part of building our design system from scratch, and since then our teams implement and ship new screens noticeably faster, with a consistent and unified language. He then put it to work in the redesign of our platform, rethinking complex, data-heavy screens and keeping them consistent while the product continued to evolve. He also defined our new customer-facing dashboards to provide our users with new and actionable insights.',
      'He involved developers from the planning stage, broke the work into pieces they could build and ship, and agreed on priorities and trade-offs. He knows enough frontend to discuss implementation on the developers’ terms, and he stayed close during the build, so questions got solved quickly.',
      'He communicates clearly, raises blockers early, and delivers on time.',
      'If you need a product designer who owns the outcome and not just the Figma file, talk to José.',
    ],
  },
  {
    name: 'Kasper Tikær',
    role: 'Head of Design, AeroGuest',
    photo: '../../images/kasper-tikaer.jpg',
    short:
      'José took full responsibility for bringing our design system to completion. […] On top of the UI work, he has shown a real interest in UX research. José wants to understand how people actually use what we build, and he brings that understanding back into his designs.',
    full: [
      'José took full responsibility for bringing our design system to completion. He drove the work, handled the input from the rest of the team, and made sure it ended up as something complete that the rest of us can actually use.',
      'He then applied that same design system in the team’s redesign of our client-facing GMS, and played an important part in making sure it held up in practice.',
      'On top of the UI work, he has shown a real interest in UX research. José wants to understand how people actually use what we build, and he brings that understanding back into his designs. It has made his design decisions better grounded, and it gives him a broader skill set than the visual side alone.',
      'As a colleague, José is hard-working, dedicated and easy-going. I can warmly recommend José.',
    ],
  },
  {
    name: 'Mikkel Køster',
    role: 'Head of Product Design, Formalize',
    photo: '../../images/mikkel-koster.jpg',
    short:
      'José is an invaluable product designer within our Product Team at Formalize. He built our design system from scratch and owned its ongoing maintenance.',
    full: [
      'José is an invaluable product designer within our Product Team at Formalize, with a strong commitment and a positive impact on our team’s efficiency. He built our design system from scratch and owned its ongoing maintenance, while also designing new components and end-to-end pages and flows.',
      'José possesses a strong eye for UI, is highly proficient in Figma, and is highly proactive and self-driven. I wholeheartedly recommend José.',
    ],
  },
  {
    name: 'Toni Borras',
    role: 'Founder & CEO, Borrads',
    photo: '../../images/toni-borras.jpg',
    short:
      'He faces challenges with enthusiasm and finds sensible and practical solutions. The results of his work always maintained a high standard of quality, even under changing requirements and adverse conditions.',
    full: [
      'José Luis was employed as WordPress Web Designer and Developer in our company, planning, designing and developing websites using WordPress, HTML, CSS and JavaScript, and maintaining over 30 websites. José possesses exceptionally comprehensive and outstanding specialized knowledge, which he employs with confidence and success in all of his activities.',
      'He faces challenges with enthusiasm and finds sensible and practical solutions. The results of his work always maintained a high standard of quality, even under changing requirements and adverse conditions.',
      'We would like to thank José for his consistently excellent performance. We are convinced that he will continue to achieve extraordinary successes in the future.',
    ],
  },
];

// Experience on the About page, newest first: [company, dates, role, description,
// optional link shown under it: [text, href]].
const EXPERIENCE = [
  [
    'AeroGuest',
    'Sep 2025 – Now',
    'Product Designer & UX Specialist',
    'I own UX across AeroGuest’s products, from problem framing to shipped feature: I built the design system from the ground up, turn heavy data and stats into dashboards hotel teams can act on, solve complex UX problems with Shape Up, like letting guests the hotel couldn’t reach check in on their own, and run usability tests that keep improving the product.',
    ['See the case studies', '../work/index.html'],
  ],
  [
    'Formalize',
    'Oct 2024 – Sep 2025',
    'Product Designer',
    'I designed Formalize’s first design system from scratch for its compliance platform: three token layers, 20 components and the guidelines engineers build from. Beyond the system, I designed and prototyped end-to-end pages and flows, from tasks and risk registers to automations, and simplified dense compliance interfaces to match user needs and business goals.',
    ['See the case study', '../case/index.html#id=formalize'],
  ],
  [
    'NDB Technology',
    'Jan 2023 – May 2023',
    'Product Designer Intern',
    'In Tallinn, Estonia. Supported a full website & platform redesign, improving information architecture and user flow, and created digital assets for marketing and social media in an international, cross-functional team.',
  ],
  [
    'Borrads',
    'Sep 2022 – May 2023',
    'Web Designer',
    'Remote, Barcelona. Led design and development end to end for client projects and built custom interfaces with WordPress, HTML, CSS and JavaScript.',
  ],
];

// Stack page: tool groups, each tool as [name, logo, what I use it for, optional link].
// logo: an SVG file in images/stack/ (from Simple Icons, CC0), or two letters
// shown in a small tile when the brand has no free logo.
const STACK = [
  {
    group: 'Design',
    tools: [
      [
        'Figma',
        'figma.svg',
        'Where every screen, flow and design system lives, from first exploration to developer handoff.',
      ],
      [
        'FigJam',
        'figma.svg',
        'Workshops, user flows and early thinking, right next to the design files.',
      ],
      ['Mobbin', 'Mb', 'Patterns from real, shipped products when I research a flow.'],
      ['Photoshop', 'Ps', 'Image editing and quick visual assets.'],
      ['Illustrator', 'Ai', 'Icons, vectors and illustration.'],
    ],
  },
  {
    group: 'AI',
    tools: [
      [
        'Claude',
        'claude.svg',
        'Thinking partner for research synthesis, writing and exploring ideas.',
      ],
      [
        'Claude Code',
        'claudecode.svg',
        'AI coding agent. This portfolio was designed and built with it.',
      ],
      ['Cursor', 'cursor.svg', 'AI-assisted coding for prototypes.'],
      ['Google Gemini & Stitch', 'googlegemini.svg', 'Exploring and generating UI ideas with AI.'],
      ['Lovable', 'Lv', 'Turning ideas into working prototypes in hours, not weeks.'],
    ],
  },
  {
    group: 'Development',
    tools: [
      ['VS Code', 'VS', 'Code editor for prototypes and this site.'],
      ['Warp', 'warp.svg', 'My terminal for Claude Code, Git and local previews.'],
      [
        'GitHub',
        'github.svg',
        'Version control for this portfolio’s code.',
        'https://github.com/joseluisllovet',
      ],
      ['Vercel', 'vercel.svg', 'Hosting and deploys for prototypes and side projects.'],
      ['Framer', 'framer.svg', 'Interactive prototypes that feel like the real thing.'],
    ],
  },
  {
    group: 'Productivity & collaboration',
    tools: [
      ['Notion', 'notion.svg', 'Docs, research notes and planning.'],
      ['Notion Calendar', 'notion.svg', 'One calendar for work and life.'],
      ['Jira', 'jira.svg', 'Planning and tracking work with product and engineering.'],
    ],
  },
  {
    group: 'Analytics',
    tools: [
      [
        'Google Analytics',
        'googleanalytics.svg',
        'Understanding how people actually use a product.',
      ],
    ],
  },
];
