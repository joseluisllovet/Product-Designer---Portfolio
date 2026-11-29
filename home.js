// Home page: selected work, testimonials and their popup, the rotating greeting,
// the loading intro and the hero photo on touch screens.
const html = document.documentElement;

/* Selected work: the first case large, the rest as small cards */
$('#work-list').innerHTML = CASES.map(
  (c, i) => `
  <article class="case${i === 0 ? ' case--feature' : ''}">${caseText(c, { heading: 'h3', link: 'View case' })}
  </article>`,
).join('');

/* Testimonials: a carousel of short quotes; the full text opens in a popup */
const who = (q) =>
  (q.photo
    ? `<img src="${q.photo}" alt="" width="38" height="38" loading="lazy" decoding="async">`
    : '<i></i>') + `<div><b>${q.name}</b><span>${q.role}</span></div>`;

$('#quotes').innerHTML = QUOTES.map(
  (q, i) => `
  <figure class="quote">
    <p>${q.short}</p>
    <button class="link-u" data-quote="${i}">Read the full recommendation</button>
    <figcaption class="who">${who(q)}</figcaption>
  </figure>`,
).join('');
$('#testimonials .carousel__ctrl').insertAdjacentHTML('beforeend', arrows);
initCarousel($('#testimonials'));

const modal = $('#modal');
function openModal(content) {
  $('#modal-body').innerHTML = content;
  if (modal.open) return;
  modal.showModal();
  html.classList.add('locked');
}
function closeModal() {
  if (!modal.open || modal.classList.contains('closing')) return;
  const finish = () => {
    modal.classList.remove('closing');
    modal.close();
  };
  modal.classList.add('closing');
  if (getComputedStyle(modal).animationName === 'none') finish();
  else modal.addEventListener('animationend', finish, { once: true });
}
modal.addEventListener('close', () => html.classList.remove('locked'));
modal.addEventListener('cancel', (e) => {
  e.preventDefault();
  closeModal();
});
modal.addEventListener('click', (e) => {
  const r = modal.getBoundingClientRect();
  const onBackdrop =
    e.target === modal &&
    (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
  if (onBackdrop || e.target.closest('[data-close]')) closeModal();
});
document.addEventListener('click', (e) => {
  const quoteEl = e.target.closest('[data-quote]');
  if (!quoteEl) return;
  const q = QUOTES[+quoteEl.dataset.quote];
  openModal(
    `<p class="label" id="modal-title">Recommendation</p>${q.full.map((p) => `<p>${p}</p>`).join('')}<div class="who">${who(q)}</div>`,
  );
});

/* Hero greeting: Hi, Hey, Hej, Hola, Hallo, Grüezi, one every 5 s (paused while the tab is hidden) */
const hello = $('.hero__hello');
const HELLOS = ['Hi', 'Hey', 'Hej', 'Hola', 'Hallo', 'Grüezi'];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let helloIndex = 0;
setInterval(() => {
  if (document.hidden) return;
  helloIndex = (helloIndex + 1) % HELLOS.length;
  if (still) {
    hello.textContent = HELLOS[helloIndex];
    return;
  }
  hello.classList.add('out');
  setTimeout(() => {
    hello.textContent = HELLOS[helloIndex];
    hello.classList.remove('out');
  }, 200);
}, 5000);

/* Intro: count to 100 while the line fills, then the name flies into the menu
   and becomes the logo, the screen fades and the hero comes in (see .intro in styles.css) */
if (html.classList.contains('intro-on')) {
  const intro = $('.intro');
  const name = $('.intro__name');
  const count = $('#intro-count');
  const t0 = performance.now();
  const fast = html.classList.contains('intro-fast');
  const duration = fast ? 500 : 1400;
  const land = () => {
    // move and shrink the big name onto the menu logo
    const from = name.getBoundingClientRect();
    const to = $('.nav__name > span').getBoundingClientRect();
    const scale = to.width / from.width;
    // line boxes differ in height, so line up the centres of the text, not the tops
    const dy = to.top + to.height / 2 - (from.top + (from.height * scale) / 2);
    name.style.transform = `translate(${to.left - from.left}px, ${dy}px) scale(${scale})`;
    html.classList.add('intro-out');
    name.addEventListener(
      'transitionend',
      () => {
        intro.remove();
        $('.nav__name').style.visibility = 'visible';
        setTimeout(
          () => {
            html.classList.remove('intro-on', 'intro-out', 'intro-fast');
            $('.nav__name').style.visibility = '';
          },
          fast ? 450 : 700,
        );
      },
      { once: true },
    );
  };
  const tick = (now) => {
    const p = Math.min(1, (now - t0) / duration);
    const eased = 1 - (1 - p) ** 3;
    count.textContent = Math.round(eased * 100);
    intro.style.setProperty('--p', eased);
    if (p < 1) return requestAnimationFrame(tick);
    land();
  };
  requestAnimationFrame(tick);
}

// Touch screens have no hover: tapping the photo brings its colour back (and taking it away).
$('.hero__avatar').addEventListener('click', (e) => {
  if (matchMedia('(hover: none)').matches) e.currentTarget.classList.toggle('is-color');
});
