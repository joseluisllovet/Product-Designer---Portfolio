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
// image [file, alt text] (a screenshot under the text), shots [[file, alt text, title, caption]]
// (several screenshots, one under the other, each with a caption), phones [[file, alt text, title,
// caption]] (phone screens side by side, numbered), tags [[name, line]] (standout
// names in big type, like the regulations a product covers), skills [name] (pills next to the
// section title, as in José's presentation: the skill that section shows; names from SKILLS).
// The skills, with the line each one stands for (José's presentation, "What I want to show you").
// The line shows as a tooltip on the pill.
const SKILLS = {
  Framing: 'How I frame and break down ambiguous problems',
  'Assumptions & risks': 'How I spot assumptions and risks early',
  'Competing needs': 'How I balance user, business and technical needs',
  'Trade-offs': 'Why I chose one path over the others',
  'Systems thinking': 'How I think in systems, not just screens',
  Ambiguity: 'How I move forward without a clear right answer',
};
const STORIES = {
  'aeroguest-ds': {
    read: '12 min',
    lede: 'Three products were built from screenshots and copy-paste. I built one design system for all of them, from scratch, while they kept shipping.',
    meta: [
      ['Company', 'AeroGuest · Hospitality SaaS'],
      ['Role', 'Product Designer, sole owner of the system'],
      ['Team', 'Product and engineering'],
      ['Timeline', '6 months, 2025–2026'],
    ],
    stats: [
      [
        '3',
        'products on one system: AeroGuest’s internal software, the hotels’ software and the guest app',
      ],
      ['6 mo', 'from the first token to a complete library'],
      ['Faster', 'implementation: engineering builds from shared tokens and components'],
      ['3 → 1', 'updates per fix: one change now reaches all three products'],
    ],
    short: [
      [
        'Context',
        'AeroGuest runs on <b>three products</b>: <b>Zest</b>, AeroGuest’s internal software to manage the hotels; <b>Flow</b>, where hotels manage reservations, guests and property settings; and the <b>Web & App</b> guests use to check in, check out and more, in each <b>hotel’s own brand</b>.',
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
        '<b>One system</b> across AeroGuest’s internal software, the software hotels use to manage reservations, and the guest Web & App, with new features like <b>Invoices</b> built straight from it.',
      ],
    ],
    groups: [
      {
        label: 'The problem',
        sections: [
          {
            id: 'problem',
            skills: ['Framing'],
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
            skills: ['Assumptions & risks'],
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
            skills: ['Competing needs'],
            eyebrow: 'Competing needs',
            title: 'Three sets of needs, pulling apart',
            cards: [
              [
                'Users',
                'Hotel staff and guests',
                'Hotel staff managing reservations in Flow need <b>dense, scannable tables</b>. Guests need a <b>short mobile flow</b> in their hotel’s brand.',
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
            skills: ['Trade-offs', 'Ambiguity'],
            decision: true,
            title: 'Build it from scratch, token-first',
            quote: 'The slowest start, because it stays cheap to maintain and fast to scale.',
            p: [
              'I compared three paths. Cleaning up the existing screens was the fastest, but <b>only a short-term fix</b>. Theming an open-source kit was <b>a close call</b>: faster to start, but every product would have needed overrides.',
            ],
            duel: {
              left: [
                'The temptation',
                'Theme an open-source library.',
                'Faster to start, but it fights AeroGuest’s patterns, and every product needs overrides.',
              ],
              right: [
                'My call',
                'A new system from scratch, token-first.',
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
                  '<b>C · Build from scratch</b>',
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
            skills: ['Systems thinking'],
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
            skills: ['Systems thinking'],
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
            skills: ['Systems thinking'],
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
        label: 'The process',
        title:
          'Listen first, design the whole system, then build it page by page with engineering.',
        lede: 'It was my first big project at AeroGuest. I spent my first month finding my feet and seeing how everything worked, so I didn’t start in Figma. I started by asking what could change.',
        sections: [
          {
            id: 'at-a-glance',
            eyebrow: 'At a glance',
            title: 'Six steps, from kickoff to production',
            p: [
              'Every step had <b>the people who would use or build it</b> in the room. Design finished before development started, and nothing shipped until it <b>matched Figma one to one</b>.',
            ],
            table: {
              head: ['Step', 'Who was involved', 'What came out of it'],
              rows: [
                [
                  '<b>1 · Listen</b>',
                  'Designers, product manager, front-end and back-end developers',
                  'The limits: what could change, and what couldn’t',
                ],
                [
                  '<b>2 · Set the scope</b>',
                  'Me, then the designers',
                  'One design system for Zest, Flow and the guest Web & App',
                ],
                [
                  '<b>3 · Components</b>',
                  'Me, within the back-end’s limits',
                  'Every component designed and documented',
                ],
                [
                  '<b>4 · Pages</b>',
                  'Product manager and developers',
                  'Every page redesigned on the system, starting with Zest',
                ],
                [
                  '<b>5 · Build</b>',
                  'Developers, every week',
                  'Pages built one by one, documentation kept up to date',
                ],
                [
                  '<b>6 · Review</b>',
                  'Developers',
                  'Components, then pages, checked against Figma until they matched',
                ],
              ],
            },
          },
          {
            id: 'listen',
            skills: ['Ambiguity'],
            eyebrow: 'Discovery',
            title: 'Find the limits before drawing anything',
            quote: 'A design system engineering can’t build is just a Figma file.',
            p: [
              'My <b>first month</b> went into understanding the product and how the team worked. Before designing a single component, I needed to know <b>how far I could go</b>.',
              'I met the designers and the product manager first, to understand the product. Once I did, I sat down with the <b>front-end and back-end developers</b>: they knew what the code, the data and the processes would allow.',
            ],
            rows: [
              ['Designers', 'How screens were made today, and where they had drifted apart.'],
              [
                'Product manager',
                'What was on the roadmap, and what couldn’t stop for the system.',
              ],
              [
                'Front-end developers',
                'How the screens were built, and <b>how much of their structure could change</b>.',
              ],
              [
                'Back-end developers',
                'What the data and each hotel’s <b>PMS connection</b> allowed, and what had to stay as it was.',
              ],
            ],
          },
          {
            id: 'scope',
            eyebrow: 'Alignment',
            title: 'One system for three products',
            p: [
              'I decided to build <b>one design system for all three products</b>, instead of one per product, and brought the designers on board: <b>one set of tokens, one library, one place to fix things</b>.',
              'That meant one system had to work for very different people:',
            ],
            rows: [
              [
                'Zest',
                'AeroGuest’s <b>internal software</b>: the AeroGuest team uses it to manage the hotels.',
              ],
              [
                'Flow',
                'The <b>hotels’ software</b>: their staff manage reservations, guests and property settings in it.',
              ],
              [
                'Web & App',
                'What <b>guests</b> use to check in, open their room door, order extras and check out, in <b>each hotel’s own brand</b>.',
              ],
            ],
          },
          {
            id: 'components',
            skills: ['Competing needs'],
            eyebrow: 'Components',
            title: 'Designed one by one, documented as they were done',
            p: [
              'With the back-end’s limits clear, I designed the library <b>component by component</b>. Nothing asked for data or behaviour the back-end couldn’t give.',
              'Each component was <b>documented as soon as it was finished</b>, before any page used it, so developers never had to guess from a screenshot.',
            ],
            cards: [
              [
                'Tokens, not values',
                'Built on the semantic layer',
                'Components point to semantic tokens like bg-page, <b>never to a hex code</b>. A colour change never touches the code of a component.',
                'For developers: one token to read, not a value to copy.',
              ],
              [
                'Every state',
                'Designed once',
                'Default, hover, focus, loading and disabled, for every size. <b>No state left to improvise</b> while building.',
                'For developers: no missing states in review.',
              ],
              [
                'Documentation',
                'Written per component',
                'Written when a component was finished, and <b>kept up to date</b> while the team built it.',
                'For developers: one place to check before asking.',
              ],
            ],
          },
          {
            id: 'pages',
            skills: ['Competing needs'],
            eyebrow: 'Pages',
            title: 'Every page, checked with product and engineering',
            p: [
              'Then I redesigned the platform on the new system, <b>starting with Zest</b>, AeroGuest’s internal software, and then the other products.',
              'I went through it <b>page by page with the product manager and the developers</b>. Each page had its own limits. When the ideal design wasn’t possible, I found <b>a solution that worked for users, the roadmap and the code</b>, instead of a design that would be cut later.',
            ],
            steps: [
              ['Design', 'The page, built only from library components.', ''],
              [
                'Check',
                'With the product manager and developers: what this page can and can’t change.',
                '',
              ],
              ['Decide', 'A solution that works for users, the roadmap and the code.', ''],
              [
                'Final design',
                'Ready for development, with its components already documented.',
                '',
              ],
            ],
          },
          {
            id: 'build',
            eyebrow: 'Development',
            title: 'Built page by page, with a weekly check-in',
            p: [
              'Development started <b>once every page was designed</b>, so the team built from a finished picture, not a moving one.',
              'I met the developers <b>every week</b>. They brought their questions, mostly about <b>interactions</b> and how things should behave, and I answered them. When an answer was missing from the documentation, <b>I added it</b>, so the next person didn’t have to ask.',
            ],
            rows: [
              ['Order', 'Page by page, flow by flow, feature by feature.'],
              [
                'Questions',
                'Answered in the weekly meeting, while the work was still in progress.',
              ],
              ['Documentation', 'Updated whenever the team needed more detail.'],
            ],
          },
          {
            id: 'review',
            skills: ['Systems thinking'],
            eyebrow: 'Review',
            title: 'Components first, then pages, until they matched',
            quote: 'A page can only match the design if its components do.',
            p: [
              'When developers told me something was <b>ready for review</b>, I didn’t start with the page. I checked <b>every component against Figma</b> first.',
              'Only when the components matched <b>one to one</b> did I move on to the pages, and I went through them <b>one by one until they looked exactly like the design</b>.',
            ],
            steps: [
              ['Ready for review', 'The developers flag a page or feature as done.', ''],
              ['Components', 'Each one checked against Figma: tokens, sizes and states.', ''],
              ['Pages', 'Reviewed one by one, once every component matches.', ''],
              ['Match', 'Fixed and checked again, until it looks exactly like the design.', ''],
            ],
          },
        ],
      },
      {
        label: 'Results',
        sections: [
          {
            id: 'before-after',
            skills: ['Systems thinking'],
            eyebrow: 'Result',
            title: 'Before and after',
            p: [
              'Flow is the software hotels use to manage reservations, guests and property settings. I rebuilt its pages on the new system, and went further than the visuals: I <b>researched again how hotel teams use it</b>, and from that I <b>renamed Bookings to Reservations</b>.',
              '<b>Details move into tabs and every action sits in one column.</b> The inbox shows the room number and a link to the reservation in its header. In Settings, I <b>redesigned the UX</b>: the horizontal sub-menu is gone, replaced by a new navigation.',
            ],
            reveals: [
              [
                'Reservations',
                'Bookings in the old Flow, renamed Reservations after new research into how hotel teams use it, then rebuilt with the AeroGuest Design System.',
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
                'A UX redesign: the horizontal sub-menu is gone, replaced by a new navigation.',
                '../../images/cases/ds-settings-before.webp',
                '../../images/cases/ds-settings-after.webp',
              ],
            ],
          },
          {
            id: 'invoices',
            skills: ['Systems thinking'],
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
              [
                'Decision',
                'A new system from scratch, token-first, structured with Atomic Design.',
              ],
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
    lede: 'Many guests arrived without pre-checking in, and the hotel couldn’t reach a lot of them. I designed a check-in flow guests start themselves, by scanning a QR code in the lobby or in their room.',
    meta: [
      ['Company', 'AeroGuest · Guest experience'],
      ['Role', 'Product Designer & UX Researcher'],
      ['Method', 'Shape Up'],
      ['Timeline', '3 weeks, 2026'],
      ['Deliverable', 'Concept brief and annotated flows'],
    ],
    stats: [
      ['12', 'guest interviews before any design'],
      ['0 of 12', 'guests knew their booking reference'],
      ['~90%', 'estimated to find their booking at the first step'],
      ['3 weeks', 'from research to a tested flow'],
    ],
    short: [
      [
        'Context',
        'Hotels need every guest to <b>pre-check-in</b> before they arrive, and invite them by email or SMS. When a booking has <b>no email or phone</b>, there is no way to reach the guest. This feature was built for them.',
      ],
      [
        'Problem',
        'Some guests <b>never got the invitation</b>, because the hotel had no email or phone. Others got it and <b>skipped it</b>.',
      ],
      [
        'What I did',
        'I interviewed <b>12 guests</b> and hotel staff, then designed a flow that finds a booking with <b>details guests already know</b>, <span class="rn">in my 3 design weeks of a 6-week Shape Up project</span>.',
      ],
      [
        'Impact',
        'Guests find their booking with <b>two details they already know</b>. Delivered on time, plus a side fix: <b>SMS over Wi-Fi</b> for guests from outside Europe.',
      ],
    ],
    groups: [
      {
        label: 'The problem',
        sections: [
          {
            id: 'problem',
            skills: ['Framing'],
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
            id: 'goal',
            eyebrow: 'Goal',
            title: 'A way in for every guest',
            p: [
              'Give every guest a way into check-in, <b>without asking for details they don’t have</b>, or wouldn’t share in a shared lobby.',
              'The target: <b>a guest finds their reservation in under 30 seconds</b>.',
            ],
          },
          {
            id: 'research',
            skills: ['Framing', 'Assumptions & risks'],
            eyebrow: 'Research',
            title: 'Research came first',
            p: [
              '<span class="rn">The research ran in week 1 of my 3 weeks of design (week by week in The process). These were the questions, and where the answers came from:</span>',
            ],
            rows: [
              [
                'Questions',
                'What details do guests have when they arrive? Why do guests with an invitation skip it? Where would they scan a QR code? What will they share in a shared lobby?',
              ],
              ['Guests', '<b>12 interviews</b> about arriving and what they had to hand.'],
              ['Hotel staff', 'Interviews about check-in at the desk.'],
              ['Competitive audit', 'How other companies solve the same problem.'],
            ],
          },
          {
            id: 'assumptions',
            skills: ['Assumptions & risks'],
            eyebrow: 'Assumptions & risks',
            title: 'What I assumed, and what guests said',
            p: ['The interviews <b>disproved every one of my starting assumptions</b>.'],
            table: {
              head: ['Detail', 'I assumed', 'Interviews showed'],
              rows: [
                [
                  '<b>Booking reference</b>',
                  'Guests would know it.',
                  '<b>0 of 12</b> knew it without searching their email.',
                ],
                [
                  '<b>Last name alone</b>',
                  'It’s enough to find a booking.',
                  '<b>Two Nielsens</b> can arrive the same night.',
                ],
                [
                  '<b>Phone number</b>',
                  'It works for everyone.',
                  '<b>SMS is blocked</b> for many non-EU numbers.',
                ],
                [
                  '<b>Personal documents</b>',
                  'Guests will share whatever it takes.',
                  'Passport or card scans <b>felt unsafe</b> in a shared lobby.',
                ],
              ],
            },
          },
          {
            id: 'risk',
            skills: ['Assumptions & risks'],
            eyebrow: 'Biggest risk',
            title: 'The wrong booking',
            p: [
              'Matching the wrong booking would mean <b>showing one guest another guest’s details</b>. Every decision had to keep that from happening.',
            ],
          },
        ],
      },
      {
        label: 'Key decisions',
        sections: [
          {
            id: 'details',
            skills: ['Competing needs'],
            decision: true,
            title: 'Ask for what guests already have',
            quote: 'Easy details match too many bookings. Unique ones are hard to find.',
            p: [
              'I mapped every detail by <b>friction</b>, the effort it takes a guest to give it, and by <b>match chance</b>, using what the interviews showed.',
            ],
            cards: [
              [
                'Last name',
                'Too loose',
                'Every guest knows it, but two Nielsens can mean two matches.',
                'Effort low · Match chance low',
              ],
              [
                'Last name + check-out date',
                'Sweet spot',
                'Easy to remember, and <b>almost always one booking</b>.',
                'Effort low · Match chance high',
              ],
              [
                'Booking reference',
                'Too strict',
                'Always unique, but 0 of 12 guests knew it.',
                'Effort high · Match chance high',
              ],
            ],
          },
          {
            id: 'progressive',
            skills: ['Trade-offs', 'Ambiguity'],
            decision: true,
            title: 'Ask for more only when needed',
            quote: 'Low friction for most guests, and a safe way out when the match isn’t certain.',
            p: [
              'I compared three strategies for finding a booking. Passport and card details stayed off-limits: <b>that was the privacy line</b>.',
              'Guests type their last name and check-out date, and the flow matches them to the booking <b>in the PMS, behind the scenes</b>. They are asked for more only when the match isn’t unique.',
            ],
            duel: {
              left: [
                'The temptation',
                'Soft match: last name and check-out date, then pick from a list.',
                'Good enough on paper, but a list risks showing one guest other guests’ bookings.',
              ],
              right: [
                'My call',
                'Progressive: one field to start, more only if the match is ambiguous.',
                'Low friction for most guests, and a safe way out when it matters.',
              ],
            },
            table: {
              head: ['Strategy', 'How it works', 'Verdict'],
              rows: [
                [
                  'A · Soft match',
                  'Last name and check-out date, then pick from a list.',
                  'Risk of showing other guests’ bookings.',
                ],
                [
                  'B · Reference first',
                  'Booking reference and name.',
                  'Too strict: most guests don’t know it.',
                ],
                [
                  '<b>C · Progressive</b>',
                  'One field to start, more only if the match is ambiguous.',
                  '<b>Chosen.</b>',
                ],
              ],
            },
            image: [
              '../../images/cases/gij-strategies.webp',
              'A chart of match confidence against friction: soft match with high confidence and low friction, reference first with high confidence and high friction, progressive with low friction that grows only when needed, and passport or card details off-limits as the privacy line',
            ],
            steps: [
              ['Type last name and check-out date', 'A unique match? Done.', '~90%'],
              [
                'Pick from a short list, using nights and room type',
                'Still ambiguous? One step deeper.',
                '~9%',
              ],
              [
                'Enter the booking reference, or go to the desk',
                'A hard fallback, with a staff handoff.',
                '~1%',
              ],
            ],
            note: 'Estimated reach at each step, based on the interviewed sample.',
          },
          {
            id: 'way-out',
            skills: ['Systems thinking'],
            decision: true,
            title: 'Always a way out',
            quote: 'Every dead end leads to the desk, with a code.',
            p: [
              'Lobby and room QR codes open <b>the same link</b>. In the lobby, guests type their last name and check-out date, with the reservation number as the fallback. In the room, their last name and room number, with the check-out date as the fallback.',
              'If there’s still no match, the screen sends them to the desk and <b>staff pick up from a handoff code</b>. Agency guests see a hint first, because they may not have a reservation number.',
            ],
          },
        ],
      },
      {
        label: 'The process',
        review: true,
        title: 'Three weeks to shape it, three weeks to build it.',
        lede: 'The whole project ran for 6 weeks with Shape Up. My part was the first 3: research and design, with the developers involved from day one. In the last 3, the developers built it.',
        sections: [
          {
            id: 'at-a-glance',
            eyebrow: 'At a glance',
            title: 'Six weeks, in two halves',
            p: [
              'The developers were part of it <b>before the first interview</b>: they set the limits at the start, and checked the design while it was still being made. They started building in week 4.',
            ],
            table: {
              head: ['When', 'Who', 'What happened', 'What came out of it'],
              rows: [
                [
                  '<b>Before&nbsp;week&nbsp;1</b>',
                  'Me, with the development and product teams',
                  'Meetings on the back-end’s limits and how to approach the problem within them',
                  'The no-gos: what couldn’t be done',
                ],
                [
                  '<b>Week 1</b>',
                  'Me, with guests and hotel staff',
                  'Planning the questions, testing them, then interviews and meetings',
                  '12 guest interviews, staff meetings and a competitive audit',
                ],
                [
                  '<b>Week 2</b>',
                  'Me',
                  'An affinity map of everything I heard, then the strategies',
                  'The strategy, and the idea of a link',
                ],
                [
                  '<b>Week 3</b>',
                  'Me, with the developers',
                  'Designing and testing the flow, and checking it could be built in 3 weeks',
                  'A concept brief and annotated flows',
                ],
                [
                  '<b>Weeks&nbsp;4–6</b>',
                  'The developers',
                  'Building the flow from the brief and the annotated flows',
                  'The check-in flow',
                ],
              ],
            },
          },
          {
            id: 'shape-up',
            eyebrow: 'The method',
            title: 'What Shape Up is',
            quote: 'Time is fixed. Scope is what gives.',
            p: [
              'Shape Up is a way of building products that came out of Basecamp. Instead of estimating how long something will take, the team decides <b>how much time the problem is worth</b>, and works inside that.',
            ],
            rows: [
              [
                'Appetite',
                'A <b>fixed amount of time</b> for a problem, set up front, instead of an estimate that keeps growing.',
              ],
              [
                'Shaping',
                'Before anything is built, the work is <b>shaped</b>: a rough solution, clear enough to build, loose enough to leave room for decisions.',
              ],
              [
                'Boundaries',
                'What the solution covers, and the <b>no-gos</b>: what it deliberately won’t do.',
              ],
              [
                'Rabbit holes',
                'The risky parts that could eat the time, <b>spotted and solved early</b>.',
              ],
              [
                'Building',
                'The team builds within the fixed time. If something has to give, <b>scope is cut, the deadline isn’t moved</b>.',
              ],
            ],
          },
          {
            id: 'kickoff',
            skills: ['Assumptions & risks'],
            eyebrow: 'Before week 1',
            title: 'Start with the limits',
            p: [
              'Before writing a single question, I met the <b>development and product teams</b>. I needed to know what the <b>back-end</b> could and couldn’t do, and how to approach the problem within those limits.',
              'Those meetings gave me the <b>no-gos</b>: the paths I couldn’t take. Every idea after that started inside them.',
            ],
          },
          {
            id: 'week-1',
            skills: ['Framing'],
            eyebrow: 'Week 1',
            title: 'Ask the right questions, then ask as many people as I could',
            p: [
              'First I planned the research: <b>which questions to ask, and how to open them</b>, to understand guests as well as I could, learn as much as possible from every conversation and find the solution that fit them best.',
              'Then I wrote the questions, <b>for guests and for hotel staff</b>. None of them were closed questions.',
              'In the same week I ran a <b>competitive audit</b>, to see <b>how other companies were trying to solve the same problem</b>: how their products let guests find their own booking. It fed the strategies in week 2.',
            ],
            steps: [
              ['Plan', 'What I needed to learn about guests, and the best way to find it out.', ''],
              [
                'Write',
                'Questions for guests, and open questions for hotel staff, who I met more than I interviewed.',
                '',
              ],
              ['Try', 'I tested the questions first, and saw that they worked.', ''],
              [
                'Ask',
                'Then as many interviews as I could get: 12 guests, plus meetings with hotel staff.',
                '',
              ],
              [
                'Compare',
                'A competitive audit: how other companies tried to solve the same problem.',
                '',
              ],
            ],
          },
          {
            id: 'week-2',
            skills: ['Competing needs'],
            eyebrow: 'Week 2',
            title: 'From what I heard to a strategy',
            p: [
              'Week 2 went into <b>processing everything I heard</b> in the interviews with an <b>affinity map</b>: every finding on its own note, grouped with the ones like it until the patterns showed. I kept the most interesting findings, and <b>set aside the points other studies didn’t back up</b>.',
              'With that, I built the <b>different strategies</b> (see Key decisions), based on the competitive audit and on the back-end’s limits I already knew. That’s where the shape of the solution came from: <b>one link</b> guests open on their own, from the lobby or the room.',
            ],
          },
          {
            id: 'week-3',
            skills: ['Trade-offs'],
            eyebrow: 'Week 3',
            title: 'Design, test, and check it fits in three weeks',
            p: [
              'In week 3 I <b>designed the flow, tested it</b> and kept talking to the developers.',
              'While I was still designing, not at the end, I met the developers to check one thing: <b>could they build it in 3 weeks?</b> This time they could. If they couldn’t, I would have <b>simplified the flow further</b> to fit the time, not moved the deadline.',
            ],
          },
          {
            id: 'handoff',
            eyebrow: 'Weeks 4–6',
            title: 'Handed over to the developers',
            p: [
              'At the end of week 3, the developers got <b>a concept brief and annotated flows</b>, and built the flow in the last 3 weeks.',
              'They started from a <b>shaped problem, not a blank page</b>:',
            ],
            rows: [
              [
                'Concept brief',
                'The problem, the goal and the boundaries: <b>what to build, and what not to</b>.',
              ],
              [
                'Annotated flows',
                'Both paths, every screen, and <b>what happens when there’s no match</b>.',
              ],
              [
                'Matching logic',
                'Last name and check-out date first, <b>more only when the match is ambiguous</b>, and the desk handoff code as the last step.',
              ],
              [
                'Fixed time',
                'Three weeks to build, a size the developers had already confirmed in week 3.',
              ],
            ],
          },
        ],
      },
      {
        label: 'Results',
        sections: [
          {
            id: 'flow',
            skills: ['Systems thinking'],
            eyebrow: 'Final product',
            title: 'The finished flow',
            p: ['Each hotel applies its brand to the <b>same four screens</b>.'],
            phones: [
              [
                '../../images/cases/gij-screen-find.webp',
                'Let’s find your reservation, with two buttons: Find my reservation and Are you in the room?',
                'Find your reservation',
                'Lobby or room: one link, two buttons.',
              ],
              [
                '../../images/cases/gij-screen-last-name.webp',
                'Let’s find your reservation, with one field for the last name',
                'Last name',
                'One field to start.',
              ],
              [
                '../../images/cases/gij-screen-welcome.webp',
                'Welcome, Mr. Llovet, room 304, check-out Thursday, with what the guest can do right now and a Not me link',
                'Welcome',
                'Room and check-out confirm the match. “Not me” undoes a wrong one.',
              ],
              [
                '../../images/cases/gij-screen-checked-in.webp',
                'You’re all checked in. We’ll text you at 15:00, with the digital key, local recommendations, extras and Wi-Fi',
                'Checked in',
                'Key, tips, extras and Wi-Fi.',
              ],
            ],
          },
          {
            id: 'paths',
            skills: ['Systems thinking'],
            eyebrow: 'Prototype',
            title: 'Both paths, prototyped',
            p: [
              'Guests scan a QR code at reception, in the room, on a <b>door hanger</b> or a <b>framed poster</b>, and the journey begins.',
            ],
            rows: [
              [
                'Lobby path',
                'Last name and check-out date, then the reservation number only if needed.',
              ],
              [
                'Room path',
                'Last name and room number, then the check-out date if there’s no match.',
              ],
            ],
            shots: [
              [
                '../../images/cases/gij-flow.webp',
                'The prototype map: the lobby path at the top and the room path at the bottom, from the first screen through match, no match and checked in',
                'Prototype',
                'Lobby path at the top, room path at the bottom.',
              ],
            ],
          },
          {
            id: 'result',
            skills: ['Ambiguity'],
            eyebrow: 'Result',
            title: 'Guests find their booking with what they already know',
            p: [
              '<b>Guests type two details they already know</b>, and the flow finds their booking in the PMS. The reservation number is rarely needed.',
              'Delivered <b>within my 3 weeks</b>: a concept brief and annotated flows<span class="rn">, which the developers built in the last 3</span>.',
              'A side finding, fixed: guests from outside Europe couldn’t get SMS, <span class="rn">so <b>SMS over Wi-Fi was enabled</b></span>.',
            ],
          },
          {
            id: 'learned',
            eyebrow: 'What I learned',
            title: 'Two lessons I keep',
            rows: [
              [
                'Test assumptions before designing',
                'None of my starting assumptions held. Talking to guests first kept me from designing around a booking reference nobody had.',
              ],
              [
                'Ask for what guests already have',
                'A detail guests remember, plus a safe fallback, worked better than the most unique one.',
              ],
            ],
          },
        ],
      },
    ],
  },

  formalize: {
    lede: 'Formalize brings DORA, NIS2, GDPR, ISO 27001 and risk management into one platform. Its interface had grown screen by screen, so I built and owned a design system from the ground up, and the platform was rebuilt on top of it.',
    meta: [
      ['Company', 'Formalize · Compliance SaaS'],
      ['Role', 'Product Designer, sole owner of the design system'],
      [
        'Team',
        '2 product designers, Head of Product Design, Director of Legal & Compliance, CTO, engineering',
      ],
      ['Timeline', '2024–2025'],
    ],
    stats: [
      ['20', 'components in the library'],
      ['3', 'token layers, from raw value to component'],
      ['1', 'platform for DORA, NIS2, GDPR and ISO 27001'],
      ['5M+', 'employees on the platform'],
    ],
    short: [
      [
        'Context',
        'Formalize helps companies manage <b>regulatory compliance and risk</b>: <b>DORA, NIS2, GDPR and ISO 27001</b>, plus risk management, in one platform.',
      ],
      [
        'Problem',
        'The interface had <b>drifted screen by screen</b>, and senior designers spent their time <b>rebuilding components</b> instead of solving problems.',
      ],
      [
        'What I did',
        'As the <b>sole owner of the system</b>, I set up the token architecture, built a <b>library of 20 components</b> and wrote the guidelines the team designs with.',
      ],
      [
        'Impact',
        'A <b>clearer, more consistent and more professional</b> platform, with senior designers back on <b>strategic work</b>.',
      ],
    ],
    groups: [
      {
        label: 'The problem',
        sections: [
          {
            id: 'regulations',
            eyebrow: 'The regulations',
            title: 'Four regulations, one platform',
            p: [
              'Formalize helps companies stay compliant with <b>four regulations</b>, and manage their risk, in one place:',
            ],
            tags: [
              ['DORA', 'Digital operational resilience for financial entities.'],
              ['NIS2', 'Cybersecurity for essential and important entities in the EU.'],
              ['GDPR', 'The protection of personal data.'],
              ['ISO 27001', 'Information security management.'],
            ],
          },
          {
            id: 'problem',
            skills: ['Framing'],
            eyebrow: 'Business problem',
            title: 'One platform, many ways to do the same thing',
            p: [
              'Formalize grew fast, and its interface grew <b>screen by screen</b>. The same action looked and behaved differently from one module to the next, which <b>fragmented the experience</b> and made the product <b>harder to scale and maintain</b>.',
              'Customers noticed it too: features worked differently across the platform, and <b>it came across as unprofessional</b>. For a compliance product, that is a problem of trust.',
              'Behind the screens, the cost was people: <b>senior designers spent much of their time creating and maintaining components</b>, not solving strategic problems.',
            ],
          },
          {
            id: 'challenge',
            skills: ['Competing needs'],
            eyebrow: 'The challenge',
            title: 'Why it was hard',
            p: ['Six things made this more than a clean-up:'],
            // context José confirmed (December 2026), written in our own words
            cards: [
              [
                'History',
                'A failed first attempt',
                'One design system effort had <b>already failed</b>. This one had to stick.',
              ],
              [
                'Speed',
                'Built fast to win',
                'The product was built for speed, and <b>consistency paid the price</b>.',
              ],
              [
                'Domain',
                'Dense and regulatory',
                'DORA, NIS2, GDPR, ISO 27001 and risk management, <b>each with its own rules</b>, in one product.',
              ],
              [
                'Products',
                'Two products, one bar',
                'Formalize and Whistleblower Software had to meet <b>the same standard of craft</b>.',
              ],
              [
                'Team',
                'Seniors on routine work',
                'Creating and fixing components took time <b>away from strategic problems</b>.',
              ],
              [
                'Trust',
                'Professional by default',
                'A compliance tool has to look as <b>clear and reliable</b> as the work it supports.',
              ],
            ],
          },
          {
            id: 'goals',
            eyebrow: 'Goals',
            title: 'What success looked like',
            rows: [
              [
                'A consistent, scalable base',
                'A system built from scratch that keeps the interface consistent, the work efficient and <b>maintenance simple</b> as the product evolves.',
              ],
              [
                'Free up senior designers',
                'Central components and clear guidelines, so senior designers can <b>focus on strategic problems</b>.',
              ],
            ],
          },
        ],
      },
      {
        label: 'Key decisions',
        sections: [
          {
            id: 'approach',
            skills: ['Systems thinking'],
            eyebrow: 'The approach',
            title: 'Real flows first, then the system',
            p: [
              'I owned the system end to end, and agreed every key decision with <b>Mikkel Køster, Head of Product Design</b>. Three principles behind them:',
            ],
            rows: [
              [
                'From real flows to a system',
                'I designed product flows and interfaces first, then <b>turned what repeated into the system</b>, so every component solves a real screen.',
              ],
              [
                'Write it down',
                'Every component comes with guidelines, so the system <b>works without someone explaining it</b>.',
              ],
              [
                'Build it with engineering',
                'Front-end constraints shaped the components from the start, so <b>the coded version matches the design</b>.',
              ],
            ],
          },
          {
            id: 'token-layers',
            skills: ['Systems thinking'],
            decision: true,
            title: 'Three layers of tokens',
            quote: 'Change a value once, and every component that uses it follows.',
            p: [
              'Tokens work in <b>three layers</b>: raw values, <b>global tokens</b> for system-wide choices, and <b>component tokens</b> for how each element applies them.',
              'The raw value #2563EB becomes the global token <b>blue-600</b>, which maps to the component token <b>Button-primary-default</b>. A colour decision now lives in one place, not in every screen.',
            ],
            duel: {
              left: [
                'The temptation',
                'Hard-code the values in each component.',
                'Quick at first, but every change means hunting the value down screen by screen.',
              ],
              right: [
                'My call',
                'Raw values, global tokens, component tokens.',
                'Each layer has one job, so a change happens in one place.',
              ],
            },
            steps: [
              ['Raw value', 'The colour itself: #2563EB.', '1'],
              ['Global token', 'blue-600, a system-wide choice.', '2'],
              ['Component token', 'Button-primary-default, how the button uses it.', '3'],
            ],
          },
          {
            id: 'library',
            skills: ['Systems thinking'],
            decision: true,
            title: 'A library of 20 components',
            quote:
              'Every component with its variants and states, so nobody redraws a button again.',
            p: [
              'On top of the tokens, I built a library of <b>20 components</b>, from buttons and inputs to <b>drawers, modals and navigation</b>, each with its variants and states.',
            ],
            duel: {
              left: [
                'The temptation',
                'Design each screen as it comes.',
                'Fast for one screen, but the same pieces drift apart again.',
              ],
              right: [
                'My call',
                'One shared library, variants and states included.',
                'Designers assemble screens instead of redrawing components.',
              ],
            },
          },
          {
            id: 'guidelines',
            decision: true,
            title: 'Document every component',
            quote: 'Guidelines do the explaining, so senior designers don’t have to.',
            p: [
              'I documented every component with <b>usage guidelines</b>, so the team applied them <b>correctly and consistently</b>.',
              'That took routine design tasks off senior designers and gave them time for <b>complex, strategic work</b>.',
            ],
            duel: {
              left: [
                'The temptation',
                'Let the Figma files speak for themselves.',
                'Everyone reads a component differently, and the same questions keep coming back.',
              ],
              right: [
                'My call',
                'Usage guidelines for every component.',
                'The team uses each one the same way, without asking.',
              ],
            },
          },
          {
            id: 'engineering',
            skills: ['Competing needs'],
            decision: true,
            title: 'Shape it with engineering',
            quote: 'A system only counts once it is built as designed.',
            p: [
              'I worked closely with the engineering team to <b>fit the system to front-end constraints</b> and make sure it was <b>implemented as designed</b>.',
            ],
            duel: {
              left: [
                'The temptation',
                'Hand over the design files.',
                'Front-end limits show up late, and the coded version drifts from the design.',
              ],
              right: [
                'My call',
                'Design it with engineering.',
                'Constraints shape the components early, so code and design match.',
              ],
            },
          },
        ],
      },
      {
        label: 'Results',
        sections: [
          {
            id: 'component-library',
            eyebrow: 'The library',
            title: 'All 20 components, in one place',
            p: [
              'Every screen in the platform is built from these <b>20 components</b>, each with its sizes, variants and states. The button alone covers primary, secondary, tertiary, destructive and disabled, in three sizes and every interaction state.',
            ],
            rows: [
              ['Actions', 'Button, Action bar.'],
              [
                'Inputs',
                'Input, Search input, Checkbox, Radio button, Switch, Segment control, Calendar, File upload, Filter.',
              ],
              ['Navigation', 'Navigation, Tabs, Page header.'],
              ['Containers', 'Cards, Drawer, Modal.'],
              ['Feedback', 'Banner, Badge, Avatar.'],
            ],
            image: [
              '../../images/cases/fz-components.webp',
              'The Formalize component library: 20 components with their variants and states, from buttons and inputs to drawers, modals and navigation',
            ],
          },
          {
            id: 'redesign',
            skills: ['Systems thinking'],
            eyebrow: 'Result',
            title: 'The platform, rebuilt on the system',
            p: [
              'With the system in place, the platform was rebuilt on top of it. <b>Tasks come in three views of the same data</b>, and every module, from risks to automations, is built from the same components. This time, the system stuck.',
            ],
            shots: [
              [
                '../../images/cases/fz-tasks-board.webp',
                'Formalize Tasks as a kanban board, with cards grouped into planned, in progress, under review and completed',
                'Tasks · Board',
                'Every task grouped by status, with its deadline, priority, people and progress on one card.',
              ],
              [
                '../../images/cases/fz-tasks-wheel.webp',
                'Formalize Tasks as an annual wheel, a timeline from January to June with today marked in red',
                'Tasks · Annual wheel',
                'The same tasks across the year, so recurring compliance work is planned, not remembered.',
              ],
              [
                '../../images/cases/fz-content-library.webp',
                'The Formalize content library for DORA: cards for tasks, controls, risks, data reports and policies',
                'Content library',
                'Ready-made tasks, controls, risks and policies for each framework: DORA, NIS 2, ISO 27001 and GDPR.',
              ],
              [
                '../../images/cases/fz-automations.webp',
                'The Formalize automation builder: a start event for a new customer, then an action that creates a questionnaire response',
                'Automations',
                'A workflow builder: a start event, then the actions that follow, like a questionnaire for every new customer.',
              ],
            ],
          },
          {
            id: 'impact',
            eyebrow: 'Impact',
            title: 'Clearer, more consistent, more professional',
            p: [
              'Formalize’s interface is now <b>clearer, more consistent and more professional</b>, and the system keeps it that way as the product evolves.',
              'Senior designers spend their time on <b>strategic problems</b> instead of routine component work.',
            ],
          },
        ],
      },
    ],
  },
};
