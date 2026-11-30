// Case study pages, version A: written like a decision log (inspired by the way
// benroachdesign.com tells its stories). Only facts José gave or that are in his
// presentation; anything missing is marked with a `pending` note.
//
// Each story: lede, meta (label/value), stats [number, label], short (the short
// version cards) and groups of sections for the left-hand menu. Optional read: the reading
// time shown in the facts and the "More case studies" cards (worked out from the words if missing).
// Section blocks: p (paragraphs, <b> = highlighted), quote, rows [title, text],
// table {head, rows}, cards [title, tag, text, note], duel {left, right},
// steps [title, text, figure], reveals [title, text, before image, after image]
// (images are optional: without them the grey mockup shows), screens, pending,
// image [file, alt text] (a screenshot under the text).
const STORIES = {
  'aeroguest-ds': {
    read: '9 min',
    lede: 'Three products were built from screenshots and copy-paste. I built one design system for all of them, from scratch, while they kept shipping.',
    meta: [
      ['Company', 'AeroGuest · Hospitality SaaS'],
      ['Role', 'Product Designer, sole owner of the system'],
      ['Team', 'Product and engineering'],
      ['Timeline', '6 months, 2025'],
    ],
    stats: [
      ['3', 'products on one system: Zest, Flow and Web & App'],
      ['6 mo', 'from the first token to a complete library'],
      ['Faster', 'implementation: engineering builds from shared tokens and components'],
      ['3 → 1', 'updates per fix: one change now reaches all three products'],
    ],
    short: [
      [
        'Context',
        'AeroGuest runs on <b>three products</b>: Zest for hotel teams, Flow for guests and reservations, and the Web & App guests use in each <b>hotel’s own brand</b>.',
      ],
      [
        'Problem',
        'Designers built new screens <b>from old ones</b>. Every copy drifted a little, and <b>one fix meant three manual updates</b>.',
      ],
      [
        'What I did',
        'As the <b>sole owner</b>, I built a <b>token-first system</b> structured with Atomic Design, without pausing the roadmap.',
      ],
      [
        'Impact',
        '<b>One system</b> across Zest, Flow and Web & App, and new features like <b>Invoices</b> built straight from it.',
      ],
    ],
    groups: [
      {
        label: 'The problem',
        sections: [
          {
            id: 'problem',
            eyebrow: 'Business problem',
            title: 'Three products, no source of truth',
            p: [
              'Designers built new screens from old ones, <b>without a system</b>. Every copy drifted a little, and <b>nothing could be changed in one place</b>.',
              'I broke it down into three problems:',
            ],
            rows: [
              ['No written foundations', 'Colour, type and spacing were never defined.'],
              ['Every page was different', 'Each product rebuilt the same components.'],
              ['No system', 'One fix meant three manual updates.'],
            ],
          },
          {
            id: 'assumptions',
            eyebrow: 'Assumptions & risks',
            title: 'What had to be true',
            table: {
              head: ['Assumption', 'Risk, and what I did about it'],
              rows: [
                [
                  'One system can serve three different products.',
                  'Web & App carry each hotel’s brand. <b>Shared foundations, with a brand layer on top.</b>',
                ],
                [
                  'Engineering will build from tokens, not hard-coded values.',
                  'Products keep shipping while I build. <b>Start with the components used most.</b>',
                ],
                [
                  'A one-person design team can keep it up to date.',
                  'One owner means one point of failure. <b>Document every component.</b>',
                ],
              ],
            },
          },
        ],
      },
      {
        label: 'Key decisions',
        sections: [
          {
            id: 'tensions',
            eyebrow: 'Competing needs',
            title: 'Three sets of needs, pulling apart',
            cards: [
              [
                'Users',
                'Hotel staff and guests',
                'Hotel staff in Flow need <b>dense, scannable tables</b>. Guests need a <b>short mobile flow</b> in their hotel’s brand.',
                'If I only focused here: two systems to maintain.',
              ],
              [
                'Business',
                'Keep shipping',
                'Three products kept releasing features. The system <b>couldn’t pause the roadmap</b>.',
                'If I only focused here: a system that never gets finished.',
              ],
              [
                'Technical',
                'Existing code and integrations',
                'Screens had to move over gradually, <b>without breaking each hotel’s PMS connection</b> or changing the backend.',
                'If I only focused here: old inconsistencies carried forward.',
              ],
            ],
          },
          {
            id: 'build-our-own',
            decision: true,
            title: 'Build our own, token-first',
            quote: 'The slowest start, because it stays cheap to maintain and fast to scale.',
            p: [
              'I compared three paths. Cleaning up the screens we had was the fastest, but <b>only a short-term fix</b>. Theming an open-source kit was <b>a close call</b>: faster to start, but every product would have needed overrides.',
            ],
            duel: {
              left: [
                'The temptation',
                'Theme an open-source library.',
                'Faster to start, but it fights our patterns, and every product needs overrides.',
              ],
              right: [
                'My call',
                'Our own system, token-first.',
                'Slowest to start, with hotel branding built in and low effort to maintain.',
              ],
            },
            table: {
              head: [
                'Option',
                'Time to start',
                'Fit for 3 products',
                'Effort to maintain',
                'Hotel branding',
              ],
              rows: [
                ['A · Clean up the screens', 'Fastest', 'Low', 'High', 'None'],
                ['B · Theme a library', 'Fast', 'Medium', 'Medium', 'Limited'],
                [
                  '<b>C · Build our own</b>',
                  'Slowest',
                  '<b>High</b>',
                  '<b>Low</b>',
                  '<b>Built in</b>',
                ],
              ],
            },
          },
          {
            id: 'tokens',
            decision: true,
            title: 'Two layers of tokens',
            quote: 'Values can change without touching a single component.',
            p: [
              '<b>Primitives hold the values</b>: 9 hues × 10 steps, named by hue and step, like brand-600 or neutral-100.',
              '<b>Semantic tokens say where each value is used</b>, in 6 groups. bg-page points to neutral-100 today, and can point somewhere else tomorrow without anyone touching a component.',
            ],
          },
          {
            id: 'states',
            decision: true,
            title: 'Every state, designed once',
            quote: 'Default, hover, focus, loading and disabled, for every component and size.',
            p: [
              'I structured the library with <b>Atomic Design</b>, and tested every level in real pages. The button alone has <b>81 variants</b>: 3 types × 3 sizes × 9 states, in solid and ghost styles.',
              'Checkbox and radio share one set of states, and with a label and helper text they become one reusable <b>Control + Label</b> molecule.',
            ],
            steps: [
              ['Atoms', 'Colour tokens, buttons, checkboxes.', '1'],
              ['Molecules', 'Control + label, navigation item.', '2'],
              ['Organisms', 'Navigation bar, reservations table.', '3'],
              ['Templates', 'Detail page, shared by reservations and invoices.', '4'],
              ['Pages', 'Reservations in Flow, with real data.', '5'],
            ],
          },
          {
            id: 'edge-cases',
            decision: true,
            title: 'Design for when things go wrong',
            quote:
              'Mobile, collapsed and error states are part of the component, not an afterthought.',
            p: [
              'Navigation is <b>one organism with four layouts</b>: profile tab, navigation item, navigation bar and mobile.',
              'It covers the edge cases too: a shadow when text overlaps the body, a warning <b>when the PMS connection is down</b>, and every property status in the hotel switcher: live, on hold, disabled, demo or onboarding.',
            ],
          },
        ],
      },
      {
        label: 'Results',
        sections: [
          {
            id: 'before-after',
            eyebrow: 'Result',
            title: 'Before and after',
            p: [
              'Bookings in the old Flow, rebuilt as Reservations. <b>Details move into tabs and every action sits in one column.</b> The inbox shows the room number and a link to the reservation in its header, and settings move from two rows of tabs to one side menu.',
            ],
            reveals: [
              [
                'Reservations',
                'Bookings in the old Flow, then rebuilt with the AeroGuest Design System.',
                '../../images/cases/ds-reservations-before.webp',
                '../../images/cases/ds-reservations-after.webp',
              ],
              [
                'Detail page',
                'The same reservation, with details in tabs and actions in one column.',
                '../../images/cases/ds-detail-before.webp',
                '../../images/cases/ds-detail-after.webp',
              ],
              [
                'Inbox',
                'The room number and a link to the reservation now sit in the conversation header.',
                '../../images/cases/ds-inbox-before.webp',
                '../../images/cases/ds-inbox-after.webp',
              ],
              [
                'Settings',
                'Two rows of tabs became one grouped side menu.',
                '../../images/cases/ds-settings-before.webp',
                '../../images/cases/ds-settings-after.webp',
              ],
            ],
          },
          {
            id: 'invoices',
            eyebrow: 'New feature',
            title: 'Invoices, built from the system',
            p: [
              'The old Flow had <b>no invoice page</b>. I built it from the detail page template, with the same tokens and components.',
              'Hotels can see the total and status, download a PDF, send it by email or print it.',
            ],
            image: [
              '../../images/cases/ds-invoices.webp',
              'An invoice in AeroGuest Flow: the document, its total and status, and buttons to download, email or print it',
            ],
          },
          {
            id: 'in-short',
            eyebrow: 'In short',
            title: 'Impact of the work',
            rows: [
              ['Problem', 'Three products built from screenshots and copy-paste.'],
              ['Decision', 'Our own system, token-first, structured with Atomic Design.'],
              ['Result', 'A complete, scalable and easy-to-maintain system for three products.'],
            ],
          },
        ],
      },
    ],
  },

  'aeroguest-analytics': {
    lede: 'AeroGuest captured data at every step of the guest journey, but it only existed as raw numbers. I designed the dashboards that turn it into decisions, from scratch.',
    meta: [
      ['Company', 'AeroGuest · Hospitality SaaS'],
      ['Role', 'Product Designer & UX Specialist'],
      ['Team', 'Product and engineering'],
      ['Timeline', '2026'],
    ],
    stats: [],
    short: [
      ['Context', 'AeroGuest captures data <b>from check-in to check-out</b>.'],
      ['Problem', 'It only existed as <b>raw numbers</b>: hard to read, and harder to act on.'],
      [
        'What I did',
        'I designed the dashboards <b>from scratch</b>: which metrics matter, how to chart them, and the data patterns behind them.',
      ],
      ['Impact', '<b>Reusable</b> chart and table patterns, ready for every future view.'],
    ],
    groups: [
      {
        label: 'The problem',
        sections: [
          {
            id: 'problem',
            eyebrow: 'Business problem',
            title: 'Plenty of data, very little insight',
            pending:
              'Missing: who the dashboards are for, the decisions you made, real metrics and results. The text in this case is a placeholder.',
            p: [
              'AeroGuest captures data at every step of the guest journey. It existed only as <b>raw numbers</b>: scattered metrics, no overview and nothing easy to compare.',
            ],
          },
        ],
      },
      {
        label: 'Key decisions',
        sections: [
          {
            id: 'metrics',
            decision: true,
            title: 'Decide which metrics matter',
            quote: 'Raw data doesn’t answer questions on its own.',
            p: [
              'Before any chart, I worked out <b>which numbers the team actually needs</b> to make a decision, and at what level of detail.',
            ],
          },
          {
            id: 'charts',
            decision: true,
            title: 'Shape raw data into clear charts',
            quote: 'The right metrics, in a layout that answers questions at a glance.',
            p: [
              'I mapped the raw data to <b>clear charts and tables</b>: an overview first, then trends over time, then the breakdowns behind them.',
            ],
          },
          {
            id: 'patterns',
            decision: true,
            title: 'Design reusable data patterns',
            quote: 'Solve a chart once, reuse it in every view.',
            p: [
              'I defined the <b>layout and data visualisation patterns</b> behind the dashboards, so every new view starts from the same building blocks.',
            ],
          },
        ],
      },
      {
        label: 'Results',
        sections: [
          {
            id: 'before-after',
            eyebrow: 'Result',
            title: 'From raw numbers to a clear overview',
            reveals: [
              ['Overview', 'Raw data on the left, the dashboard on the right.'],
              ['Charts', 'The same numbers before and after visual design.'],
            ],
          },
          { id: 'screens', eyebrow: 'Final product', title: 'The dashboards', screens: true },
        ],
      },
    ],
  },

  'aeroguest-gij': {
    lede: 'Guests were arriving without pre-checking in, and the hotel couldn’t reach many of them. I helped them start check-in on their own, from a QR code in the lobby or their room.',
    meta: [
      ['Company', 'AeroGuest · Guest experience'],
      ['Role', 'Product Designer & UX Research'],
      ['Team', 'A Shape Up cycle with product and engineering'],
      ['Timeline', '3 weeks, 2026'],
    ],
    stats: [
      ['12', 'guest interviews before any design'],
      ['0 of 12', 'guests knew their booking reference'],
      ['~90%', 'estimated to find their booking at the first step'],
      ['3 weeks', 'from research to concept brief'],
    ],
    short: [
      [
        'Context',
        'Hotels invite guests to <b>pre-check-in</b> before they arrive, by email or SMS.',
      ],
      [
        'Problem',
        'Some guests <b>never got the invitation</b>, because the hotel had no contact details. Others got it and <b>skipped it</b>.',
      ],
      [
        'What I did',
        'I ran <b>12 guest interviews</b> in a 3-week Shape Up cycle and designed a flow that finds a booking with <b>details guests already know</b>.',
      ],
      [
        'Impact',
        'A concept brief and annotated flows, <b>on time</b>, plus a side fix: <b>SMS over Wi-Fi</b> for guests from outside Europe.',
      ],
    ],
    groups: [
      {
        label: 'The problem',
        sections: [
          {
            id: 'problem',
            eyebrow: 'Business problem',
            title: 'Two groups, two problems',
            p: [
              '<b>Guests with no contact details</b>: the hotel had no email or phone, so the invitation never reached them.',
              '<b>Guests with contact details</b>: they got the invitation and skipped it. I had to find out why.',
            ],
            quote:
              'The reframe: let guests start the journey themselves, from the lobby or the room, through the same link.',
          },
          {
            id: 'research',
            eyebrow: 'Research',
            title: 'Research came first',
            p: [
              'Shape Up gave me <b>a fixed time, 3 weeks, and a flexible scope</b>, in four phases: research, shaping, sketching the flow, then building and testing.',
            ],
            rows: [
              [
                'Questions',
                'What details do guests have when they arrive? Why do guests with an invitation skip it? Where would they scan a QR code? What will they share in a shared lobby?',
              ],
              ['Guests', '<b>12 interviews</b> about arriving and what they had to hand.'],
              ['Hotel staff', 'Interviews about check-in at the desk.'],
              ['Competitive audit', 'How other companies try to solve the same problem.'],
            ],
          },
          {
            id: 'assumptions',
            eyebrow: 'Assumptions & risks',
            title: 'What I assumed, and what guests said',
            table: {
              head: ['I assumed', 'Interviews showed'],
              rows: [
                [
                  'Guests could know their booking reference.',
                  '<b>0 of 12</b> knew it without digging through email.',
                ],
                [
                  'Last name is enough to find a booking.',
                  'Not alone: <b>two Nielsens</b> can arrive the same night.',
                ],
                [
                  'A phone number works for everyone.',
                  '<b>SMS is blocked</b> for many non-EU numbers.',
                ],
                [
                  'Guests will share whatever it takes.',
                  'Passport or card scans <b>felt unsafe</b> in a shared lobby.',
                ],
              ],
            },
            p: [
              'The biggest risk: <b>matching the wrong booking</b>, and showing one guest another guest’s details.',
            ],
          },
        ],
      },
      {
        label: 'Key decisions',
        sections: [
          {
            id: 'details',
            decision: true,
            title: 'Pick the details guests already know',
            quote: 'Easy details match too many bookings. Unique ones are hard to find.',
            p: [
              'Friction is the effort it takes a guest to give a detail. I placed every detail <b>using what the interviews showed</b>.',
            ],
            cards: [
              [
                'Last name',
                'Too loose',
                'Every guest knows it, but two Garcías can mean two matches.',
                'Effort low · Match chance low',
              ],
              [
                'Last name + arrival date',
                'Sweet spot',
                'Easy to remember, and <b>almost always one booking</b>.',
                'Effort low · Match chance high',
              ],
              [
                'Reservation number',
                'Too strict',
                'Always unique, but 0 of 12 guests knew it.',
                'Effort high · Match chance high',
              ],
            ],
          },
          {
            id: 'progressive',
            decision: true,
            title: 'Ask for more only when needed',
            quote: 'Low friction for most guests, and a safe way out when the match isn’t certain.',
            p: [
              'I compared three strategies against four constraints: friction, confidence, agency bookings and privacy in the lobby. Passport and card details stayed off-limits: <b>that was the privacy line</b>.',
            ],
            duel: {
              left: [
                'The temptation',
                'Soft match: last name and date, then pick your booking from a list.',
                'Good enough on paper, but a list risks showing one guest another guest’s booking.',
              ],
              right: [
                'My call',
                'Progressive: one field to start, more only if the match is ambiguous.',
                'Low friction for most guests, and a safe way out when it matters.',
              ],
            },
            steps: [
              ['Last name and arrival date', 'A unique match? Done.', '~90%'],
              [
                'Pick from a short list: nights and room type',
                'Still ambiguous? One step deeper.',
                '~9%',
              ],
              ['Booking reference, or the desk', 'A hard fallback, with a staff handoff.', '~1%'],
            ],
            note: 'Estimated reach at each step, based on the interviewed sample.',
          },
          {
            id: 'way-out',
            decision: true,
            title: 'Always a way out',
            quote: 'Every dead end leads to the desk, with a code.',
            p: [
              'Lobby and room QR codes open <b>the same link</b>. In the lobby, guests type their last name and check-out date; in the room, their last name and room number. One more detail only if there’s no match.',
              'If there’s still no match, the screen sends them to the desk and <b>staff pick up from a handoff code</b>. Agency guests see a hint first, because they may not have a reservation number.',
            ],
          },
        ],
      },
      {
        label: 'Results',
        sections: [
          {
            id: 'flow',
            eyebrow: 'Final product',
            title: 'The finished flow',
            p: ['Each hotel puts its brand on the <b>same four screens</b>.'],
            screens: true,
          },
          {
            id: 'result',
            eyebrow: 'Result',
            title: 'Guests find their booking with what they already know',
            p: [
              '<b>Guests type two details they already know</b>, and the flow finds their booking in the PMS. The reservation number is only a last resort.',
              'Delivered <b>on time</b>: a concept brief and annotated flows, in 3 weeks.',
              'A side finding, fixed: guests from outside Europe couldn’t get SMS, so <b>we enabled SMS over Wi-Fi</b>.',
            ],
          },
          {
            id: 'before-after',
            eyebrow: 'Where it starts',
            title: 'From an invitation they skipped to a QR code they scan',
            p: [
              'Guests scan a QR code on a <b>door hanger</b> or a <b>framed poster</b>, and the journey begins.',
            ],
            reveals: [
              [
                'Lobby path',
                'Last name and check-out date, then the reservation number only if needed.',
              ],
              [
                'Room path',
                'Last name and room number, then the check-out date if there’s no match.',
              ],
            ],
          },
        ],
      },
    ],
  },

  formalize: {
    lede: 'Formalize turns complex compliance requirements into automated workflows. As one of its first product designers, I built the company’s first design system and redesigned its workflows.',
    meta: [
      ['Company', 'Formalize · Compliance SaaS'],
      ['Role', 'Product Designer, one of the first'],
      ['Team', 'Hand in hand with the founders'],
      ['Timeline', '2024'],
    ],
    stats: [
      ['5M+', 'employees on the platform'],
      ['1st', 'design system in the company’s history'],
      ['0 → 1', 'built from scratch in Figma'],
    ],
    short: [
      [
        'Context',
        'Formalize is a <b>hyper-growth compliance startup</b> that turns complex requirements into manageable, automated workflows.',
      ],
      [
        'Problem',
        '<b>Dense interfaces</b> for an already demanding job, and no shared design foundation.',
      ],
      [
        'What I did',
        'I built the <b>company’s first design system</b> from scratch in Figma, and designed and prototyped <b>full pages and user flows</b>.',
      ],
      [
        'Impact',
        '<b>Every workflow redesigned</b>, on one consistent and reusable component library.',
      ],
    ],
    groups: [
      {
        label: 'The problem',
        sections: [
          {
            id: 'problem',
            eyebrow: 'Business problem',
            title: 'Compliance is complex. The product shouldn’t feel that way.',
            pending:
              'Missing: details for this case (decisions, research, results). Send the Formalize material and it will be expanded like the AeroGuest cases.',
            rows: [
              ['Complex requirements', 'Regulations turned into long, manual processes.'],
              ['Dense interfaces', 'Screens that asked too much of an already demanding job.'],
              ['Inconsistent UI', 'No shared foundation for a product growing fast.'],
            ],
          },
        ],
      },
      {
        label: 'Key decisions',
        sections: [
          {
            id: 'design-system',
            decision: true,
            title: 'A design system from 0',
            quote: 'A consistent, scalable foundation for a product growing this fast.',
            p: [
              'I created the company’s <b>first design system from scratch in Figma</b>, as one of its first product designers.',
            ],
          },
          {
            id: 'workflows',
            decision: true,
            title: 'Redesign every workflow',
            quote: 'Turn complex compliance requirements into clear, manageable steps.',
            p: [
              'I designed and prototyped <b>full pages and user flows</b>, simplified dense interfaces and realigned key flows to <b>match user needs and business goals</b>.',
            ],
          },
        ],
      },
      {
        label: 'Results',
        sections: [
          {
            id: 'before-after',
            eyebrow: 'Result',
            title: 'Simpler screens, same depth',
            reveals: [
              ['List view', 'A dense table before, a scannable list after.'],
              ['Detail view', 'The same record, reorganised around the task.'],
            ],
          },
          { id: 'screens', eyebrow: 'Final product', title: 'Pages and flows', screens: true },
        ],
      },
    ],
  },
};
