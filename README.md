# Product-Designer---Portfolio
This is my personal professional portfolio to show my work, case studies and personal projects.

## Files
Static site: plain HTML, CSS and JavaScript, no build step and no dependencies.

| File | What's in it |
| --- | --- |
| `index.html` | Temporary "under construction" front page, until the portfolio launches |
| `home.html` | The real home page (becomes `index.html` at launch) |
| `case.html`, `case.js`, `case-content.js`, `case.css` | Case study pages |
| `404.html` | Page for broken links |
| `theme.js`, `scroll.js`, `track.js` | Light/dark toggle, smooth scrolling, analytics events |
| `about.html`, `work.html`, `stack.html`, `contact.html` | The other pages |
| `about.css` | Styles for the inner pages |
| `pages.js` | Menu, footer and content for About, Stack and Contact |
| `content.js` | Text for case studies, additional work, testimonials, experience and the stack |
| `styles.css` | All styles. Colours and spacing tokens are at the top, in `:root` |
| `main.js` | Behaviour: rendering, case study overlay, carousels, comparator, menu |
| `images/` | Photos and graphics: hero photo, testimonial photos and favicons |
| `cv-jose-luis-llovet.pdf` | CV (the "Download CV" buttons) |
| `robots.txt`, `sitemap.xml` | For search engines: what to crawl and the list of pages |
| `vercel.json` | Vercel settings: clean URLs without `.html` |
| `CLAUDE.md` | Project context and decisions for Claude Code |

## Dónde cambiar cada texto
- **Hero, About, How I work, Side projects, Beyond the work, footer**: `index.html`. Busca la frase (Cmd + F) y cámbiala entre las etiquetas.
- **Casos de estudio, Additional work, testimonios, experiencia**: `content.js`. Cada texto va entre comillas `'...'`; cambia solo lo de dentro.
- Si un texto lleva un apóstrofo recto (`'`), escríbelo como `\'`, o usa el apóstrofo tipográfico `’`.
- Fotos e imágenes nuevas: guárdalas en la carpeta `images/` y enlázalas como `images/nombre.jpg`.
- Guarda, recarga el navegador y comprueba que todo se ve. Si una sección aparece vacía, casi siempre falta una comilla o una coma en `content.js`.

## Run locally
```bash
python3 -m http.server 8000
```
Then visit http://localhost:8000.

## Deploy
Planned: Vercel (static site, no build settings needed).
