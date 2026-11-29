// All the text that changes between items lives here.
// Keep the quotes around each text. For ’ use the curly apostrophe, or \' inside '...'.

// Selected work. Each case is a card on the page and a full case study when opened.
//   kicker   small line above the title on the card: [company · role, years]
//   sub      line under the title (<strong> = dark part in the case study)
//   meta     Role / Hands-on / Team, shown in the case study
//   details  Industry / Scope / Timeline, shown in the case study
//   slides   carousel: [title, caption]
//   context, challenge, ba (before & after), result: the case study sections
//   h = section heading, m = result metrics [number, label]
const CASES = [
  {
    id: 'aeroguest-ds',
    title: 'How I turned three inconsistent products into one design system',
    kicker: ['AeroGuest · Product Designer & UX Specialist', '2025'],
    sub: '<strong>One system for three products,</strong> built from scratch to replace screenshots and copy-paste.',
    meta: [
      ['Role', 'Product Designer, sole owner of the system'],
      ['Hands-on', 'Tokens, components, templates and documentation'],
      ['Team', 'Product and engineering, while three products kept shipping'],
    ],
    details: [
      ['Industry', 'Hospitality, B2B2C SaaS'],
      ['Scope', 'Zest, Flow and the guest Web & App'],
      ['Timeline', '6 months, 2025'],
    ],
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
    context: {
      label: 'The context',
      h: 'Three products, no source of truth.',
      a: [
        'The product',
        'AeroGuest runs on three products: Zest, the internal software for hotel teams; Flow, where hotels manage guests, reservations and orders; and the Web & App guests use to check in, open doors, order and check out.',
      ],
      b: [
        'My role',
        'Designers built new screens from old ones, without a system. As the sole owner, I built one from scratch in six months, token-first and structured with Atomic Design, while the products kept shipping.',
      ],
    },
    challenge: {
      label: 'The challenge',
      h: 'Every copy drifted a little, and nothing could be changed in one place.',
      from: 'How I broke it down',
      chips: [
        'No written foundations',
        'Every page different',
        'Each product rebuilt the same components',
        'One fix, three manual updates',
      ],
      extra: '+ every hotel’s own brand',
      card: [
        'Our own system, token-first',
        'Primitives hold the values, semantic tokens say where they’re used. Every state designed once, including when things go wrong.',
      ],
    },
    ba: {
      h: 'From copy-paste to one shared library.',
      items: [
        [
          'Reservations',
          'Bookings in the old Flow, then rebuilt with the AeroGuest Design System.',
        ],
        [
          'Detail pages',
          'Details move into tabs and every action sits in one column. Invoices use the same template.',
        ],
      ],
    },
    result: {
      h: 'A complete, scalable and easy-to-maintain system.',
      m: [
        ['3', 'Products on one system: Zest, Flow and Web & App'],
        ['81', 'Button variants, designed once'],
        ['6 mo', 'From first token to a complete library'],
      ],
    },
  },

  {
    id: 'aeroguest-analytics',
    title: 'How I turned raw data into dashboards hotel teams can act on',
    kicker: ['AeroGuest · Product Designer & UX Specialist', '2026'],
    sub: '<strong>From raw numbers to clear decisions.</strong> Analytics dashboards designed from scratch for a hospitality platform.',
    meta: [
      ['Role', 'Product Designer & UX Specialist'],
      ['Hands-on', 'Metrics, data mapping, layout and data visualisation'],
      ['Team', 'With product and engineering'],
    ],
    details: [
      ['Industry', 'Hospitality, B2B2C SaaS'],
      ['Scope', 'Analytics dashboards, built from raw data'],
      ['Timeline', '2026'],
    ],
    slides: [
      ['Overview', 'The numbers that matter, at a glance.'],
      ['Trends', 'How the key metrics move over time.'],
      ['Breakdowns', 'From the big picture down to the detail.'],
      ['Data patterns', 'Charts and tables designed as reusable patterns.'],
    ],
    context: {
      label: 'The context',
      h: 'Plenty of data, very little insight.',
      a: [
        'The product',
        'AeroGuest captures data at every step of the guest journey, from check-in to check-out. It existed only as raw numbers: hard to read, harder to act on.',
      ],
      b: [
        'My role',
        'I designed the dashboards from scratch: deciding which metrics matter, shaping raw data into clear charts and defining the layout and data visualisation patterns behind them.',
      ],
    },
    challenge: {
      label: 'The challenge',
      h: 'Raw data doesn’t answer questions on its own.',
      from: 'What teams had to work with',
      chips: ['Raw data', 'Scattered metrics', 'No overview', 'Hard to compare'],
      extra: '+ every new data source',
      card: [
        'Dashboards built for decisions',
        'The right metrics at the right level of detail, in a layout that answers the team’s questions at a glance.',
      ],
    },
    ba: {
      h: 'From raw numbers to a clear overview.',
      items: [
        ['Overview', 'Raw data on the left, the dashboard on the right.'],
        ['Charts', 'The same numbers before and after visual design.'],
      ],
    },
    result: {
      h: 'Data the team can act on.',
      m: [
        ['0 → 1', 'Dashboards designed from scratch'],
        ['Raw → clear', 'Data shaped into decisions'],
        ['Reusable', 'Chart and table patterns for future views'],
      ],
    },
  },

  {
    id: 'aeroguest-gij',
    title: 'How I let guests the hotel couldn’t reach start check-in on their own',
    kicker: ['AeroGuest · Product Designer & UX Research', '2026'],
    sub: '<strong>One QR code, no booking number.</strong> Guests scan it in the lobby or their room and find their booking with details they already know.',
    meta: [
      ['Role', 'Product Designer & UX Research'],
      ['Hands-on', 'Research, shaping, user flows, prototype and testing'],
      ['Team', 'A 3-week Shape Up cycle with product and engineering'],
    ],
    details: [
      ['Industry', 'Hospitality, B2B2C SaaS'],
      ['Scope', 'Guest check-in from lobby and room QR codes'],
      ['Timeline', '3 weeks'],
    ],
    slides: [
      ['Find your reservation', 'Lobby or room. One link, two buttons.'],
      ['Last name', 'One field to start. More only if the match is ambiguous.'],
      ['Welcome', 'Name, room and check-out confirm the match. “Not me” undoes a wrong one.'],
      ['Checked in', 'Key, tips, extras and Wi-Fi, in the hotel’s own brand.'],
    ],
    context: {
      label: 'The context',
      h: 'Guests arrived without pre-checking in.',
      a: [
        'The problem',
        'Two groups, two problems. For some guests the hotel had no email or phone, so the invitation never reached them. Others got it and skipped it, and I had to find out why.',
      ],
      b: [
        'My role',
        'Product designer and UX researcher in a 3-week Shape Up cycle: 12 guest interviews, hotel staff interviews and a competitive audit, then shaping, sketching the flow, building and testing.',
      ],
    },
    challenge: {
      label: 'The challenge',
      h: 'Which detail should a guest type?',
      from: 'What I assumed, and what 12 interviews showed',
      chips: [
        '0 of 12 knew their booking reference',
        'A last name can match two bookings',
        'SMS blocked for many non-EU numbers',
        'Passport scans felt unsafe in a lobby',
      ],
      extra: '+ never show one guest another’s details',
      card: [
        'Ask for more only when needed',
        'Last name and one detail guests already know. A second field only if the match is ambiguous, and a staff handoff as the way out.',
      ],
    },
    ba: {
      h: 'From an invitation they skipped to a QR code they scan.',
      items: [
        [
          'Lobby path',
          'Last name and check-out date. No match: the reservation number. Still no match: show the screen at the desk.',
        ],
        ['Room path', 'Last name and room number. No match: the check-out date.'],
      ],
    },
    result: {
      h: 'Guests find their booking with what they already know.',
      m: [
        ['~90%', 'Estimated to match at the first step, based on the interviewed sample'],
        ['3 weeks', 'From research to a concept brief and annotated flows'],
        ['SMS over Wi-Fi', 'Side finding, fixed for guests from outside Europe'],
      ],
    },
  },

  {
    id: 'formalize',
    title: 'How I turned dense compliance tools into clear, consistent workflows',
    kicker: ['Formalize · Product Designer', '2024'],
    sub: '<strong>The company’s first design system,</strong> and clear workflows for a compliance SaaS platform.',
    meta: [
      ['Role', 'Product Designer, one of the first'],
      ['Hands-on', 'Design system in Figma, pages and flows'],
      ['Team', 'Hand in hand with the founders'],
    ],
    details: [
      ['Industry', 'Compliance, B2B SaaS'],
      ['Scope', 'Design system, core flows'],
      ['Timeline', '2024'],
    ],
    slides: [
      ['Overview', 'The dashboard teams open first.'],
      ['Workflows', 'Compliance requirements broken into manageable steps.'],
      ['Pages and flows', 'Designed and prototyped end to end.'],
      ['Design system', 'The company’s first, built in Figma.'],
    ],
    context: {
      label: 'The context',
      h: 'Compliance is complex. The product shouldn’t feel that way.',
      a: [
        'The product',
        'Formalize turns complex compliance requirements into manageable, automated workflows for companies.',
      ],
      b: [
        'My role',
        'As one of the first product designers, working directly with the founders, I built the design system from scratch and designed and prototyped full pages and user flows.',
      ],
    },
    challenge: {
      label: 'The challenge',
      h: 'Dense interfaces for an already demanding job.',
      from: 'What users were dealing with',
      chips: ['Complex requirements', 'Dense interfaces', 'Inconsistent UI', 'Manual processes'],
      extra: '+ the next regulation',
      card: [
        'Clear, consistent workflows',
        'Simplified interfaces and realigned flows, built on one reusable, documented component library.',
      ],
    },
    ba: {
      h: 'Simpler screens, same depth.',
      items: [
        ['List view', 'A dense table before, a scannable list after.'],
        ['Detail view', 'The same record, reorganised around the task.'],
      ],
    },
    result: {
      h: 'A consistent product, built faster.',
      m: [
        ['1st', 'Design system in the company’s history'],
        ['0 → 1', 'Built from scratch in Figma'],
        ['Daily', 'Collaboration with engineers, PMs and founders'],
      ],
    },
  },
];

// Additional work tiles. d = text on the tile, long = text in the popup.
const CLIENTS = [
  {
    name: 'Zest',
    tag: 'Internal tool',
    d: 'AeroGuest’s internal tool, rebuilt on the design system.',
    long: 'Zest is the internal tool AeroGuest’s team uses every day. I moved it onto the shared design system so it looks and behaves like the rest of the platform.',
  },
  {
    name: 'Flow',
    tag: 'B2B SaaS',
    d: 'Hotel management for AeroGuest’s hotel and property clients.',
    long: 'Flow is AeroGuest’s hotel management product for hotels and property managers. I designed core staff flows, from research and wireframes to high-fidelity UI and developer handoff.',
  },
  {
    name: 'Web Check-in',
    tag: 'Guest app',
    d: 'Guests check in from their phone before they arrive.',
    long: 'Web Check-in lets guests check in before they arrive. I designed core guest flows and brought the product onto the shared design system.',
  },
  {
    name: 'NDB Technology',
    tag: 'B2B Energy tech',
    d: 'Website redesign and UX research, Tallinn.',
    long: 'Product Designer Intern in Tallinn, Estonia (Jan – May 2023). I supported a full website redesign, improving information architecture and user flow, applied UX research to a live energy-tech product, and created marketing and social media assets in an international team.',
  },
  {
    name: 'Borrads',
    tag: 'B2B',
    d: 'Custom interfaces designed and built end to end.',
    long: 'Web Designer, remote from Barcelona (Sep 2022 – May 2023). I led design and development end to end for client projects, managing full client cycles and building custom interfaces with WordPress, HTML, CSS and JavaScript.',
  },
  {
    name: 'Freelance',
    tag: 'Freelance',
    d: 'Digital products and branding for small businesses in Jerez.',
    long: 'Web Designer in Jerez, Spain (Apr 2020 – Jan 2023). I designed and built digital products with WordPress and front-end technologies for small businesses, managing full client cycles including branding, digital strategy and content marketing.',
  },
  {
    name: 'UOC',
    tag: 'Education',
    d: 'Master’s in Interaction and UX Design.',
    long: 'Master’s in Interaction and User Experience Design (UI/UX) at Universitat Oberta de Catalunya, 2024 – 2025. Key areas: UX research, information architecture, interaction design, interface design, usability testing and UX strategy.',
  },
  {
    name: 'University of Cádiz',
    tag: 'Education',
    d: 'Bachelor’s in Advertising and Public Relations.',
    long: 'Bachelor’s in Advertising and Public Relations at the University of Cádiz, 2019 – 2023. Relevant coursework: graphic design, visual communication and branding.',
  },
];

// Testimonials: name, role, the short text on the card, the full text in the popup,
// and an optional photo (a square black-and-white file in images/).
// Those without text show placeholder copy until the real recommendation arrives.
const QUOTES = [
  { name: 'Kasper Tikær', role: 'Head of Design, AeroGuest', photo: 'images/kasper-tikaer.jpg' },
  {
    name: 'Mikkel Køster',
    role: 'Head of Product Design, Formalize',
    photo: 'images/mikkel-koster.jpg',
    short:
      'José is an invaluable product designer within our Product Team at Formalize. He built our design system from scratch and owned its ongoing maintenance.',
    full: [
      'José is an invaluable product designer within our Product Team at Formalize, with a strong commitment and a positive impact on our team’s efficiency. He built our design system from scratch and owned its ongoing maintenance, while also designing new components and end-to-end pages and flows.',
      'José possesses a strong eye for UI, is highly proficient in Figma, and is highly proactive and self-driven. I wholeheartedly recommend José.',
    ],
  },
  {
    name: 'Morten Becker Grønning',
    role: 'Chief Product Officer, AeroGuest',
    photo: 'images/morten-becker-gronning.jpg',
  },
  {
    name: 'Toni Borras',
    role: 'Founder & CEO, Borrads',
    photo: 'images/toni-borras.jpg',
    short:
      'He faces challenges with enthusiasm and finds sensible and practical solutions. The results of his work always maintained a high standard of quality, even under changing requirements and adverse conditions.',
    full: [
      'José Luis was employed as WordPress Web Designer and Developer in our company, planning, designing and developing websites using WordPress, HTML, CSS and JavaScript, and maintaining over 30 websites. José possesses exceptionally comprehensive and outstanding specialized knowledge, which he employs with confidence and success in all of his activities.',
      'He faces challenges with enthusiasm and finds sensible and practical solutions. The results of his work always maintained a high standard of quality, even under changing requirements and adverse conditions.',
      'We would like to thank José for his consistently excellent performance. We are convinced that he will continue to achieve extraordinary successes in the future.',
    ],
  },
].map((q) => ({
  short:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
  full: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  ],
  ...q,
}));

// Experience, newest first: [company, dates, role, tag, description].
const EXPERIENCE = [
  [
    'AeroGuest',
    'Sep 2025 – Now',
    'Product Designer & UX Specialist',
    'B2B2C SaaS',
    'Lead UX for key product areas, from problem framing to shipped feature. I built the Design System from the ground up, apply Shape Up to complex user problems, designed connected experiences like digital keys where the app and physical door locks must work seamlessly together, and run usability tests that keep improving the product.',
  ],
  [
    'Formalize',
    'Oct 2024 – Sep 2025',
    'Product Designer',
    'B2B SaaS',
    'Created the company’s first design system from scratch in Figma, designed and prototyped full pages and user flows, and simplified dense interfaces to better match user needs and business goals.',
  ],
  [
    'NDB Technology',
    'Jan 2023 – May 2023',
    'Product Designer Intern',
    'B2B Energy tech',
    'In Tallinn, Estonia. Supported a full website redesign, improving information architecture and user flow, and created digital assets for marketing and social media in an international, cross-functional team.',
  ],
  [
    'Borrads',
    'Sep 2022 – May 2023',
    'Web Designer',
    'B2B',
    'Remote, Barcelona. Led design and development end to end for client projects and built custom interfaces with WordPress, HTML, CSS and JavaScript.',
  ],
  [
    'Freelance',
    'Apr 2020 – Jan 2023',
    'Web Designer',
    'Freelance',
    'Jerez, Spain. Designed digital products for small businesses and managed full client cycles including branding, digital strategy and content marketing.',
  ],
];

// How many roles show before "Show all experience".
const EXP_VISIBLE = 4;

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
