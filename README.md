# Product-Designer---Portfolio
This is my personal professional portfolio to show my work, case studies and personal projects.

Live at [josellovet.com](https://josellovet.com).

## Files
Static site: plain HTML, CSS and JavaScript, no build step and no dependencies.

### Pages
| File | Page |
| --- | --- |
| `index.html` | Temporary "under construction" front page, until the portfolio launches |
| `home.html` | The real home page (becomes `index.html` at launch) |
| `work.html` | Case studies, plus the side project at the end |
| `case.html` | One case study (`case.html#id=…`) |
| `about.html`, `stack.html`, `contact.html` | About, tools and contact |
| `404.html` | Page for broken links |

### Styles
| File | What's in it |
| --- | --- |
| `styles.css` | Shared styles. Colour and spacing tokens are at the top, in `:root` |
| `about.css` | Inner pages: About, Work, Stack, Contact, 404 and under construction |
| `case.css` | Case study pages |

### Scripts
Every page loads `track.js`, `theme.js` and `site.js`; then only what it needs.

| File | What it does | Loaded on |
| --- | --- | --- |
| `site.js` | Shared helpers, menu, footer year and easter eggs | Every page |
| `theme.js` | Light/dark toggle | Every page |
| `scroll.js` | Smooth scrolling | Every page but the front page |
| `track.js` | Analytics events (CV opens) | Every page |
| `components.js` | Placeholder screens, carousel, case card text | Home, Work, Case |
| `home.js` | Selected work, testimonials, greeting, intro | Home |
| `work.js` | Case study cards | Work |
| `case.js` | Case study page and the before/after comparator | Case |
| `about.js`, `stack.js` | Experience list, tool list | About, Stack |

### Content
| File | What's in it |
| --- | --- |
| `content.js` | Text for case cards, testimonials, experience and the stack |
| `case-content.js` | The full story of each case study |
| `images/` | Photos and graphics: hero photo, testimonial photos, stack logos and favicons |
| `cv-jose-luis-llovet.pdf` | CV (the "See CV" buttons) |

### Settings
| File | What's in it |
| --- | --- |
| `robots.txt`, `sitemap.xml` | For search engines: what to crawl and the list of pages |
| `vercel.json` | Vercel settings: clean URLs without `.html` |
| `CLAUDE.md` | Project context and decisions for Claude Code |

## Where to change each text
- **Hero, the home's About section, footer**: `home.html`. Find the sentence (Cmd + F) and change it between the tags. Other pages: in their own `.html`.
- **Case cards, testimonials, experience and stack**: `content.js`. **Each case's full story**: `case-content.js`. Every text sits between quotes `'...'`; only change what's inside.
- If a text has a straight apostrophe (`'`), write it as `\'`, or use the typographic apostrophe `’`.
- New photos and images: save them in `images/` and link them as `images/name.jpg`.
- Save, reload the browser and check everything shows. If a section appears empty, a quote or a comma is almost always missing in `content.js`.

## Run locally
```bash
python3 -m http.server 8000
```
Then visit http://localhost:8000.

## Deploy
Published on Vercel: every push to `main` updates josellovet.com (static site, no build settings needed).
