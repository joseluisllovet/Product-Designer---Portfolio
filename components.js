// Pieces shared by Home, Work and the case study pages: placeholder screens,
// carousel arrows and behaviour, and the text block of a case card.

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

// Kicker, title and line under it, as on every case card. `extra` goes before the link;
// the card shows `cardImage` when the case has one, otherwise its main image.
const caseText = (c, { heading, link, extra = '', image = c.cardImage || c.image }) => `
    <div class="case__text">
      <p class="case__kicker">${c.kicker[0]}<span>${c.kicker[1]}</span></p>
      <${heading} class="case__title">${c.title}</${heading}>
      <p class="case__sub">${c.sub}</p>${extra}
      <a class="case__link" href="case.html#id=${c.id}" aria-label="${link}: ${c.title}">${link} <span aria-hidden="true">→</span></a>
    </div>
    ${caseImage({ ...c, image }, 'case__media', 'Case image · 16:10')}`;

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
