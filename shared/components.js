// Pieces shared by Home, Work and the case study pages: placeholder screens,
// carousel arrows and behaviour, the text block of a case card and the testimonials.

// Grey browser mock-up, a stand-in until the real screenshots arrive
const browser =
  '<div class="mock-browser"><div class="mock-browser__bar"><i></i><i></i><i></i></div><div class="mock-browser__body"><div class="mock-side"></div><div class="mock-main"><div class="mock-kpis"><i></i><i></i><i></i></div><div class="mock-chart"></div></div></div></div>';

const arrows =
  '<div class="arrows"><button class="icon-btn" data-dir="-1" aria-label="Previous"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 3 5 8l5 5"/></svg></button><button class="icon-btn" data-dir="1" aria-label="Next"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m6 3 5 5-5 5"/></svg></button></div>';

// The case's screen video, behind a device image whose screen is see-through (image[3] says where
// the screen is). It loops silently; with reduced motion it stays on its still image.
const screenVideo = (c, [left, top, width, height]) =>
  `<video class="ph__screen" style="left: ${left}%; top: ${top}%; width: ${width}%; height: ${height}%" src="${c.screen[0]}" poster="${c.screen[1]}" muted loop playsinline${matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : ' autoplay'} preload="metadata" aria-hidden="true" tabindex="-1"></video>`;

// A case's main image (full-size file and a 1200 px one for small screens) or the grey mockup
const caseImage = (
  c,
  cls,
  label,
  { lazy = true, sizes = '(max-width: 860px) 100vw, 600px' } = {},
) =>
  c.image
    ? `<div class="ph ph--img ${cls}">${c.screen && c.image[3] ? screenVideo(c, c.image[3]) : ''}<img src="${c.image[0]}" srcset="${c.image[0].replace('.webp', '-1200.webp')} 1200w, ${c.image[0]} ${c.image[2] || 2000}w" sizes="${sizes}" alt="${c.image[1]}"${lazy ? ' loading="lazy"' : ''} decoding="async"></div>`
    : `<div class="ph ${cls}" data-ph="${label}">${browser}</div>`;

// A case's address: its own clean URL on the published site (/design-system/); where the files are
// served as they are (locally, Claude's preview: paths with /pages/) the case page with #id=.
const cleanUrls = !location.pathname.includes('/pages/');
const caseHref = (c) => (cleanUrls ? `../${c.slug}/` : `../case/index.html#id=${c.id}`);

// A case's kicker: company · role, then the year, always the FULL text (José). It stays on one
// line by getting a little smaller, down to 10 px; only if that isn't enough does it wrap
// (fitKickers, after every render and resize).
const kickerHTML = ([who, year], cls, sep = '') =>
  `<p class="${cls} kicker">${who}<span class="kicker__year">${sep}${year}</span></p>`;
function fitKickers() {
  $$('.kicker').forEach((k) => {
    k.style.fontSize = k.style.letterSpacing = '';
    k.classList.remove('kicker--wrap');
    if (k.scrollWidth <= k.clientWidth + 1) return;
    const css = getComputedStyle(k);
    const scale = k.clientWidth / k.scrollWidth;
    const size = parseFloat(css.fontSize) * scale;
    if (size < 10) return k.classList.add('kicker--wrap');
    k.style.fontSize = `${size}px`;
    k.style.letterSpacing = `${parseFloat(css.letterSpacing) * scale}px`;
  });
}
addEventListener('resize', () => requestAnimationFrame(fitKickers));
document.fonts?.ready.then(fitKickers);

// Kicker, title and line under it, as on every case card, then its image. `extra` goes before the link.
const caseText = (c, { heading, link, extra = '' }) => `
    <div class="case__text">
      ${kickerHTML(c.kicker, 'case__kicker')}
      <${heading} class="case__title">${c.title}</${heading}>
      <p class="case__sub">${c.sub}</p>${extra}
      <a class="case__link" href="${caseHref(c)}" aria-label="${link}: ${c.title}">${link} <span aria-hidden="true">→</span></a>
    </div>
    ${caseImage(c, 'case__media', 'Case image · 16:10')}`;

// Horizontal carousel: a .track of slides, .dots and the arrows above
function initCarousel(root) {
  const track = $('.track', root),
    items = [...track.children],
    dots = $('.dots', root);
  const [prev, next] = $$('.arrows button', root);
  dots.innerHTML = items.map((_, i) => `<button aria-label="Go to ${i + 1}"></button>`).join('');
  const dotBtns = [...dots.children];
  const offset = (item) => item.offsetLeft - items[0].offsetLeft;
  const atEnd = () => track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  let index = 0,
    timer;

  const paint = () => {
    dotBtns.forEach((d, i) => d.classList.toggle('on', i === index));
    prev.disabled = index === 0;
    next.disabled = index === items.length - 1 || atEnd();
  };
  const go = (i) => {
    index = Math.max(0, Math.min(items.length - 1, i));
    track.scrollTo({ left: offset(items[index]), behavior: 'smooth' });
    paint();
  };
  prev.onclick = () => go(index - 1);
  next.onclick = () => go(index + 1);
  dotBtns.forEach((d, i) => (d.onclick = () => go(i)));

  // Once scrolling settles, mark the closest slide. The last few slides can't
  // reach the start edge, so at the end of the track a later index is kept.
  track.addEventListener(
    'scroll',
    () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const dist = (item) => Math.abs(offset(item) - track.scrollLeft);
        const closest = items.reduce(
          (best, item, i) => (dist(item) < dist(items[best]) ? i : best),
          0,
        );
        index = atEnd() ? Math.max(closest, index) : closest;
        paint();
      }, 80);
    },
    { passive: true },
  );
  paint();
}

// Testimonials ("What people say"), on Home, Work and at the end of every case study:
// a carousel of short quotes; the full text opens in a popup.
const who = (q) =>
  (q.photo
    ? `<img src="${q.photo}" alt="" width="38" height="38" loading="lazy" decoding="async">`
    : '<i></i>') + `<div><b>${q.name}</b><span>${q.role}</span></div>`;

const testimonialsHTML = () => `
    <div class="wrap">
      <p class="label">What people say</p>
      <h2 class="h2">In their words.</h2>
    </div>
    <div class="track">${QUOTES.map(
      (q, i) => `
      <figure class="quote">
        ${
          q.short
            ? `<p>${q.short}</p>
        <button class="link-u" data-quote="${i}">Read the full recommendation</button>`
            : '<p class="quote__soon">Recommendation coming soon.</p>'
        }
        <figcaption class="who">${who(q)}</figcaption>
      </figure>`,
    ).join('')}
    </div>
    <div class="wrap carousel__ctrl">
      <div class="dots"></div>${arrows}
    </div>`;

// Fills an empty <section id="testimonials"> and starts its carousel
function renderTestimonials(section) {
  section.innerHTML = testimonialsHTML();
  initCarousel(section);
  initQuotePopup();
}

// The popup with a full recommendation (added to the page once)
function initQuotePopup() {
  if ($('#modal')) return;
  document.body.insertAdjacentHTML(
    'beforeend',
    `<dialog class="modal" id="modal" aria-labelledby="modal-title">
  <button class="icon-btn modal__close" data-close aria-label="Close"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m4 4 8 8M12 4l-8 8"/></svg></button>
  <div id="modal-body"></div>
</dialog>`,
  );
  const modal = $('#modal');
  const page = document.documentElement;
  const close = () => {
    if (!modal.open || modal.classList.contains('closing')) return;
    const finish = () => {
      modal.classList.remove('closing');
      modal.close();
    };
    modal.classList.add('closing');
    if (getComputedStyle(modal).animationName === 'none') finish();
    else modal.addEventListener('animationend', finish, { once: true });
  };
  modal.addEventListener('close', () => page.classList.remove('locked'));
  modal.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  modal.addEventListener('click', (e) => {
    const r = modal.getBoundingClientRect();
    const onBackdrop =
      e.target === modal &&
      (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
    if (onBackdrop || e.target.closest('[data-close]')) close();
  });
  document.addEventListener('click', (e) => {
    const quoteEl = e.target.closest('[data-quote]');
    if (!quoteEl) return;
    const q = QUOTES[+quoteEl.dataset.quote];
    $('#modal-body').innerHTML =
      `<p class="label" id="modal-title">Recommendation</p>${q.full.map((p) => `<p>${p}</p>`).join('')}<div class="who">${who(q)}</div>`;
    if (modal.open) return;
    modal.showModal();
    page.classList.add('locked');
  });
}

// Cases still being written (SOON in content.js): one small line under the case list, no link
const soonHTML = () =>
  SOON.map((c) => `<p class="soon"><span class="soon__tag">Coming soon</span>${c.title}</p>`).join(
    '',
  );
