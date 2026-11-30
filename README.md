# Product-Designer---Portfolio
This is my personal professional portfolio to show my work, case studies and personal projects.

Live at [josellovet.com](https://josellovet.com).

## Files
Static site: plain HTML, CSS and JavaScript, no build step and no dependencies.
Every page has its own folder in `pages/` with its HTML, CSS and JS; what several pages share lives in `shared/`.

```
index.html           temporary "under construction" front page (served at /)
404.html             page for broken links
pages/
  home/              index.html, home.css, home.js        → /home/
  work/              index.html, work.css, work.js        → /work/
  case/              index.html, case.css, case.js,       → /case/#id=…
                     case-content.js
  about/             index.html, about.css, about.js      → /about/
  stack/             index.html, stack.css, stack.js      → /stack/
  contact/           index.html, contact.css              → /contact/
shared/              styles.css, inner.css, site.js, theme.js, scroll.js,
                     track.js, components.js, content.js
images/              photos, case images, logos, favicons
```

### Pages
| Folder | Page |
| --- | --- |
| `index.html` | Temporary "under construction" front page, until the portfolio launches |
| `pages/home/` | The real home page |
| `pages/work/` | Case studies, testimonials and the side project at the end |
| `pages/case/` | One case study (`/case/#id=…`); `case-content.js` holds each case's full story |
| `pages/about/`, `pages/stack/`, `pages/contact/` | About, tools and contact |
| `404.html` | Page for broken links |

### Shared files (`shared/`)
| File | What's in it | Loaded on |
| --- | --- | --- |
| `styles.css` | Shared styles. Colour and spacing tokens are at the top, in `:root` | Every page |
| `inner.css` | Inner pages' header, numbered sections and photo frames; under construction and 404 | About, Work, Stack, Contact, 404, front page |
| `site.js` | Shared helpers, menu, footer year and easter eggs | Every page |
| `theme.js` | Light/dark toggle | Every page |
| `scroll.js` | Smooth scrolling | Every page but the front page |
| `track.js` | Analytics events (CV opens) | Every page |
| `components.js` | Placeholder screens, carousel, case card text, screen video, testimonials | Home, Work, Case |
| `content.js` | Text for case cards, testimonials, experience and the stack | Home, Work, Case, About, Stack |

Each page's own CSS and JS (in its folder) load after the shared ones.

### Other files
| File | What's in it |
| --- | --- |
| `images/` | Photos and graphics: hero photo, testimonial photos, case images, stack logos and favicons |
| `cv-jose-luis-llovet.pdf` | CV (the "See CV" buttons) |
| `robots.txt`, `sitemap.xml` | For search engines: what to crawl and the list of pages |
| `vercel.json` | Vercel settings: clean URLs with a final slash (/about/), served from `pages/` |
| `tools/` | Image helper for the case mockups (not published) |
| `CLAUDE.md` | Project context and decisions for Claude Code |

## Where to change each text
- **Hero, the home's About section, footer**: `pages/home/index.html`. Find the sentence (Cmd + F) and change it between the tags. Other pages: in their own `pages/<page>/index.html`.
- **Case cards, testimonials, experience and stack**: `shared/content.js`. **Each case's full story**: `pages/case/case-content.js`. Every text sits between quotes `'...'`; only change what's inside.
- If a text has a straight apostrophe (`'`), write it as `\'`, or use the typographic apostrophe `’`.
- New photos and images: save them in `images/` and link them as `../../images/name.jpg` (from a page or from `content.js`).
- Save, reload the browser and check everything shows. If a section appears empty, a quote or a comma is almost always missing in `content.js`.

## Run locally
```bash
python3 -m http.server 8000
```
Then visit http://localhost:8000/pages/home/index.html (http://localhost:8000 shows the under construction front page).

## Deploy
Published on Vercel: every push to `main` updates josellovet.com (static site, no build settings needed).
