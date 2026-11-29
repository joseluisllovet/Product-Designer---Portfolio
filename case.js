// Case study page (case.html#id=…): header, short version, a sticky menu on the
// left and the story on the right, written as a decision log (STORIES in
// case-content.js). Uses browser, arrows and initCarousel from components.js.

/* Before / after comparator */
const oldScreen =
  '<div class="scr scr--old"><div class="scr__side"></div><div class="scr__main"></div></div>';
const newScreen =
  '<div class="scr scr--new"><div class="scr__side"><i></i><i></i><i></i><i></i><i></i></div><div class="scr__main"><div class="scr__bar"><i></i><i></i><i></i></div><div class="scr__kpi"><i></i><i></i><i></i></div><div class="scr__rows"></div></div></div>';
const revealHTML = (title, text) => `<figure>
    <div class="reveal">
      <div class="reveal__layer reveal__before">${oldScreen}</div>
      <div class="reveal__layer reveal__after">${newScreen}</div>
      <span class="reveal__tag reveal__tag--a">Before</span>
      <span class="reveal__tag reveal__tag--b">After</span>
      <div class="reveal__line"></div>
      <div class="reveal__handle" role="slider" tabindex="0" aria-label="Compare before and after: ${title}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 5 2 10l5 5M13 5l5 5-5 5"/></svg>
      </div>
    </div>
    <figcaption><b>${title}</b>${text}</figcaption>
  </figure>`;

// Until the first interaction the handle sweeps 18% ↔ 82% (6 s period) while on screen.
function initReveal(el) {
  const handle = $('.reveal__handle', el);
  let x = 50,
    auto = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false,
    raf = 0,
    last = 0,
    phase = 0,
    touchStart = null,
    dragging = false;

  const set = (v) => {
    x = Math.max(0, Math.min(100, v));
    el.style.setProperty('--x', x + '%');
    // screen readers only hear the value change when it moves a whole step
    if (+handle.getAttribute('aria-valuenow') !== Math.round(x))
      handle.setAttribute('aria-valuenow', Math.round(x));
  };
  const stopAuto = () => {
    auto = false;
    cancelAnimationFrame(raf);
  };
  const moveTo = (e) => {
    const r = el.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  };
  const startDrag = (e) => {
    stopAuto();
    dragging = true;
    el.setPointerCapture(e.pointerId);
    moveTo(e);
  };

  const loop = (now) => {
    if (!auto || !visible) return;
    if (last) phase += (now - last) / 1000;
    last = now;
    set(50 + 32 * Math.sin((phase * Math.PI) / 3));
    raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible && auto) {
        cancelAnimationFrame(raf);
        last = 0;
        raf = requestAnimationFrame(loop);
      }
    },
    { threshold: 0.35 },
  );
  io.observe(el);

  // On touch, only a mostly horizontal move grabs the handle, so scrolling past doesn't.
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') startDrag(e);
    else touchStart = { x: e.clientX, y: e.clientY };
  });
  el.addEventListener('pointermove', (e) => {
    if (dragging) return moveTo(e);
    if (!touchStart) return;
    const dx = Math.abs(e.clientX - touchStart.x),
      dy = Math.abs(e.clientY - touchStart.y);
    if (dx > 6 && dx > dy) startDrag(e);
  });
  el.addEventListener('pointerup', (e) => {
    if (touchStart && !dragging) {
      stopAuto();
      moveTo(e);
    } // tap
    dragging = false;
    touchStart = null;
  });
  el.addEventListener('pointercancel', () => {
    dragging = false;
    touchStart = null;
  });

  handle.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 10 : 2;
    const to = {
      ArrowLeft: x - step,
      ArrowDown: x - step,
      ArrowRight: x + step,
      ArrowUp: x + step,
      Home: 0,
      End: 100,
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    stopAuto();
    set(to);
  });
  // called when the page re-renders another case: stop the sweep and the observer
  return () => {
    stopAuto();
    io.disconnect();
  };
}

{
  // The case lives in the hash (case.html#id=formalize), which survives every
  // host; ?id= in the query still works too.
  const state = () => {
    const hash = new URLSearchParams(location.hash.slice(1));
    const query = new URLSearchParams(location.search);
    const id = hash.get('id') || query.get('id');
    return Math.max(
      0,
      CASES.findIndex((x) => x.id === id),
    );
  };
  let cleanups = [];

  // reading time from the words of each story, like a blog post (worked out once)
  const READ = Object.fromEntries(
    Object.entries(STORIES).map(([id, story]) => {
      const words = JSON.stringify(story)
        .replace(/<[^>]+>/g, ' ')
        .split(/\s+/).length;
      return [id, `${Math.max(2, Math.round(words / 220))} min`];
    }),
  );
  // company name for the "More case studies" cards, from the first fact of each story
  const company = (id) => STORIES[id].meta[0][1].split(' · ')[0];
  // company logos: add a file to images/logos/ and its path here; until then
  // the card shows the company's initial in the same tile
  const LOGOS = {};
  const logoHTML = (company) =>
    `<span class="cs-more__logo" aria-hidden="true">${
      LOGOS[company] ? `<img src="${LOGOS[company]}" alt="" width="22" height="22">` : company[0]
    }</span>`;

  function render(index) {
    const c = CASES[index];

    const data = STORIES[c.id];

    /* Blocks */
    const paras = (list) => list.map((t) => `<p>${t}</p>`).join('');
    const pairs = (rows) => rows.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
    const rowsHTML = (rows) => `<dl class="cs-rows">${pairs(rows)}</dl>`;
    const tableHTML = ({ head, rows }) => `
    <div class="cs-table" role="region" tabindex="0" aria-label="Table">
      <table>
        <thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
        <tbody>${rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>`;
    const cardsHTML = (cards) => `
    <div class="cs-cards">${cards
      .map(
        ([t, tag, text, note]) => `
      <div class="cs-card">
        <p class="cs-card__t">${t}</p>
        <p class="cs-card__tag">${tag}</p>
        <p>${text}</p>
        ${note ? `<p class="cs-card__note">${note}</p>` : ''}
      </div>`,
      )
      .join('')}</div>`;
    const duelHTML = ({ left, right }) => `
    <div class="cs-duel">
      ${[left, right]
        .map(
          ([label, t, d], i) => `
        <div class="cs-duel__card${i ? ' cs-duel__card--call' : ''}">
          <p class="cs-duel__label">${label}</p>
          <p class="cs-duel__t">${t}</p>
          <p>${d}</p>
        </div>`,
        )
        .join('')}
    </div>`;
    const stepsHTML = (steps, note) => `
    <ol class="cs-steps">${steps
      .map(
        ([t, d, fig], i) => `
      <li><span class="cs-steps__n">${pad2(i + 1)}</span><div><b>${t}</b><span>${d}</span></div><span class="cs-steps__fig">${fig.length > 2 ? fig : ''}</span></li>`,
      )
      .join('')}</ol>${note ? `<p class="cs-note">${note}</p>` : ''}`;
    const screensHTML = () => `
    <div data-carousel class="cs-carousel">
      <div class="track">${c.slides
        .map(
          ([t, d]) => `
        <div class="slide"><div class="ph" data-ph="Screen · 16:10">${browser}</div><b>${t}</b><span>${d}</span></div>`,
        )
        .join('')}</div>
      <div class="carousel__ctrl"><div class="dots"></div>${arrows}</div>
    </div>`;

    // number the decisions once: the sections and the left-hand menu both use it
    const decisions = data.groups.flatMap((g) => g.sections).filter((s) => s.decision);
    const num = (s) => pad2(decisions.indexOf(s) + 1);
    const sectionHTML = (s) => {
      const eyebrow = s.decision ? `Decision ${num(s)} of ${pad2(decisions.length)}` : s.eyebrow;
      return `
      <section class="cs-section" id="${s.id}">
        <p class="label cs-section__eyebrow">${eyebrow}</p>
        <h2 class="cs-section__title">${s.title}</h2>
        ${s.pending ? `<p class="pending">${s.pending}</p>` : ''}
        ${s.decision && s.quote ? `<p class="cs-quote">${s.quote}</p>` : ''}
        ${s.p ? `<div class="cs-text">${paras(s.p)}</div>` : ''}
        ${!s.decision && s.quote ? `<p class="cs-quote">${s.quote}</p>` : ''}
        ${s.rows ? rowsHTML(s.rows) : ''}
        ${s.duel ? duelHTML(s.duel) : ''}
        ${s.table ? tableHTML(s.table) : ''}
        ${s.cards ? cardsHTML(s.cards) : ''}
        ${s.steps ? stepsHTML(s.steps, s.note) : ''}
        ${s.reveals ? `<div class="ba__list">${s.reveals.map(([t, d]) => revealHTML(t, d)).join('')}</div>` : ''}
        ${s.screens ? screensHTML() : ''}
      </section>`;
    };

    const tocHTML = data.groups
      .map(
        (g) => `
      <p class="cs-toc__group">${g.label}</p>
      <ul>${g.sections
        .map(
          (s) =>
            `<li><a href="#${s.id}">${s.decision ? `<span>${num(s)}</span>` : ''}${s.title}</a></li>`,
        )
        .join('')}</ul>`,
      )
      .join('');

    document.title = `${c.title} · José Llovet`;
    $('meta[name="description"]')?.setAttribute('content', data.lede);
    $('#case-page').innerHTML = `
    <section class="wrap cs-head">
      <a class="cs-back" href="work.html"><span aria-hidden="true">←</span> All work</a>
      <div class="cs-head__grid">
        <div>
          <h1 class="cs-title">${c.title}</h1>
          <p class="cs-lede">${data.lede}</p>
        </div>
        <dl class="cs-meta">
          ${pairs(data.meta)}
          <div><dt>Read</dt><dd>${READ[c.id]}</dd></div>
        </dl>
      </div>
      <div class="ph cs-hero" data-ph="Case image · 16:9">${browser}</div>
      ${data.stats.length ? `<dl class="cs-stats">${pairs(data.stats)}</dl>` : ''}
    </section>

    ${
      data.short.length
        ? `<section class="cs-short">
      <div class="wrap">
        <h2 class="cs-short__title">The short version</h2>
        <div class="cs-short__grid">${data.short
          .map(([k, v]) => `<div class="cs-short__card"><p class="label">${k}</p><p>${v}</p></div>`)
          .join('')}</div>
      </div>
    </section>`
        : ''
    }

    <div class="wrap cs-body cs-body--story">
      <nav class="cs-toc" aria-label="On this page">${tocHTML}</nav>
      <div class="cs-content">${data.groups.map((g) => g.sections.map(sectionHTML).join('')).join('')}</div>
    </div>

    <section class="wrap cs-more">
      <p class="label">More case studies</p>
      <div class="cs-more__grid">${[...CASES.slice(index + 1), ...CASES.slice(0, index)]
        .map(
          (o) => `
        <a class="cs-more__card" href="case.html#id=${o.id}">
          <span class="cs-more__top">
            ${logoHTML(company(o.id))}
            <span class="cs-more__co">${company(o.id)}</span>
            <span class="cs-more__read">${READ[o.id]}</span>
            <span class="cs-more__arrow" aria-hidden="true">→</span>
          </span>
          <span class="cs-more__t">${o.title}</span>
        </a>`,
        )
        .join('')}</div>
    </section>`;

    cleanups.forEach((stop) => stop());
    $$('#case-page [data-carousel]').forEach(initCarousel);
    cleanups = $$('#case-page .reveal').map(initReveal);

    // highlight the section being read in the left-hand menu
    const tocLinks = $$('.cs-toc a');
    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          tocLinks.forEach((a) =>
            a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id),
          );
        }),
      { rootMargin: '-30% 0px -60% 0px' },
    );
    $$('.cs-section').forEach((sec) => spy.observe(sec));
    cleanups.push(() => spy.disconnect());
  }

  render(state());
  // "Next case" only changes the hash, so render again and start at the top
  addEventListener('hashchange', () => {
    if (!/id=/.test(location.hash)) return;
    render(state());
    scrollTo(0, 0);
  });
}
