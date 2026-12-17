// Case study page (/case/#id=…): header, short version, a sticky menu on the
// left and the story on the right, written as a decision log (STORIES in
// case-content.js). Uses browser, arrows and initCarousel from components.js.

/* Before / after comparator */
const oldScreen =
  '<div class="scr scr--old"><div class="scr__side"></div><div class="scr__main"></div></div>';
const newScreen =
  '<div class="scr scr--new"><div class="scr__side"><i></i><i></i><i></i><i></i><i></i></div><div class="scr__main"><div class="scr__bar"><i></i><i></i><i></i></div><div class="scr__kpi"><i></i><i></i><i></i></div><div class="scr__rows"></div></div></div>';
// A real screenshot when there is one (images/cases/…), the grey mockup until then
const shot = (src, mockup) =>
  src ? `<img src="${src}" alt="" loading="lazy" decoding="async">` : mockup;
const revealHTML = (title, text, before, after) => `<figure>
    <div class="reveal">
      <div class="reveal__layer reveal__before">${shot(before, oldScreen)}</div>
      <div class="reveal__layer reveal__after">${shot(after, newScreen)}</div>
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
  // Which case: its own address on the published site (/formalize/), or the hash where the files
  // are served as they are (/pages/case/index.html#id=formalize); ?id= still works too.
  const state = () => {
    const hash = new URLSearchParams(location.hash.slice(1));
    const query = new URLSearchParams(location.search);
    const slug = location.pathname.split('/').filter(Boolean)[0];
    const id = hash.get('id') || query.get('id') || CASES.find((x) => x.slug === slug)?.id;
    return Math.max(
      0,
      CASES.findIndex((x) => x.id === id),
    );
  };
  let cleanups = [];

  // Key decisions: on larger screens the full reasoning is always open (its toggle is hidden in
  // case.css); on a phone it folds away behind "Read the full reasoning".
  const wide = matchMedia('(min-width: 861px)');
  const unfoldReasoning = () => $$('.csb-more--reasoning').forEach((d) => (d.open = wide.matches));
  wide.addEventListener('change', unfoldReasoning);

  // reading time: the story's own `read`, or worked out from its words like a blog post (once)
  const READ = Object.fromEntries(
    Object.entries(STORIES).map(([id, story]) => {
      const words = JSON.stringify(story)
        .replace(/<[^>]+>/g, ' ')
        .split(/\s+/).length;
      return [id, story.read || `${Math.max(2, Math.round(words / 220))} min`];
    }),
  );
  // company name for the "More case studies" cards, from the first fact of each story
  const company = (id) => STORIES[id].meta[0][1].split(' · ')[0];
  // company logos, shown small and on their own (no tile): add a file to images/logos/ and its
  // path here (a company without one shows its initial in a dark tile). Both are SVGs in ink,
  // inverted in dark mode
  const LOGOS = {
    AeroGuest: '../../images/logos/aeroguest.svg',
    Formalize: '../../images/logos/formalize.svg',
  };
  const logoHTML = (company) =>
    LOGOS[company]
      ? `<img class="cs-more__mark cs-more__mark--${company.toLowerCase()}" src="${LOGOS[company]}" alt="" aria-hidden="true">`
      : `<span class="cs-more__logo" aria-hidden="true">${company[0]}</span>`;

  function render(index) {
    const c = CASES[index];

    const data = STORIES[c.id];

    /* Blocks */
    const paras = (list) => list.map((t) => `<p>${t}</p>`).join('');
    const pairs = (rows) => rows.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');
    const rowsHTML = (rows) => `<dl class="cs-rows">${pairs(rows)}</dl>`;
    // standout names (e.g. the regulations a product covers): [name, one line]
    // skill pills, as in José's presentation: each section is tagged with the skill it shows
    const skillsHTML = (s) =>
      s.skills
        ? `<ul class="cs-skills" aria-label="Skills this shows">${s.skills
            .map((k) => `<li title="${SKILLS[k] || ''}">${k}</li>`)
            .join('')}</ul>`
        : '';
    // a heading with its skill pills on the right (they wrap under it on narrow screens)
    const withSkills = (s, heading) =>
      s.skills ? `<div class="cs-skillrow">${heading}${skillsHTML(s)}</div>` : heading;
    const tagsHTML = (tags) =>
      `<ul class="cs-tags">${tags.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join('')}</ul>`;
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
    // a screenshot with a caption: [file, alt text, title, text]
    const shotHTML = ([src, alt, t, d]) => `
    <figure class="cs-shot"><img src="${src}" alt="${alt}" loading="lazy" decoding="async"><figcaption><b>${t}</b>${d}</figcaption></figure>`;
    // phone screens side by side (two per row on phones): [file, alt text, title, text]
    const phonesHTML = (list) => `
    <ol class="cs-phones">${list
      .map(
        ([src, alt, t, d], i) => `
      <li><img src="${src}" alt="${alt}" width="750" height="1624" loading="lazy" decoding="async"><p><b>${i + 1} · ${t}</b>${d}</p></li>`,
      )
      .join('')}</ol>`;
    const imageHTML = ([src, alt]) =>
      `<figure class="cs-shot"><img src="${src}" alt="${alt}" loading="lazy" decoding="async"></figure>`;
    const screensHTML = () => `
    <div class="cs-carousel">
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
        ${withSkills(s, `<p class="label cs-section__eyebrow">${eyebrow}</p>`)}
        <h2 class="cs-section__title">${s.title}</h2>
        ${s.pending ? `<p class="pending">${s.pending}</p>` : ''}
        ${s.decision && s.quote ? `<p class="cs-quote">${s.quote}</p>` : ''}
        ${s.p ? `<div class="cs-text">${paras(s.p)}</div>` : ''}
        ${!s.decision && s.quote ? `<p class="cs-quote">${s.quote}</p>` : ''}
        ${s.tags ? tagsHTML(s.tags) : ''}
        ${s.rows ? rowsHTML(s.rows) : ''}
        ${s.duel ? duelHTML(s.duel) : ''}
        ${s.table ? tableHTML(s.table) : ''}
        ${s.cards ? cardsHTML(s.cards) : ''}
        ${s.steps ? stepsHTML(s.steps, s.note) : ''}
        ${s.image ? imageHTML(s.image) : ''}
        ${s.phones ? phonesHTML(s.phones) : ''}
        ${s.shots ? s.shots.map(shotHTML).join('') : ''}
        ${s.reveals ? `<div class="ba__list">${s.reveals.map((r) => revealHTML(...r)).join('')}</div>` : ''}
        ${s.screens ? screensHTML() : ''}
      </section>`;
    };

    /* The story, in the same order as Ben's case studies: the problem, the key decisions,
       (optionally the process), then results and impact. On phones each decision's full reasoning folds away. */
    const short = Object.fromEntries(data.short);
    // a section as a card with all its detail shown (no "Read more", as José asked)
    const condensed = (s) => {
      const [first, ...rest] = s.p || [];
      const more = [
        s.tags ? tagsHTML(s.tags) : '',
        rest.length ? `<div class="cs-text">${paras(rest)}</div>` : '',
        s.quote ? `<p class="cs-quote">${s.quote}</p>` : '',
        s.rows ? rowsHTML(s.rows) : '',
        s.table ? tableHTML(s.table) : '',
        s.cards ? cardsHTML(s.cards) : '',
      ].join('');
      return `
      <article class="csb-card" id="${s.id}">
        ${withSkills(s, `<h3 class="csb-card__t">${s.title}</h3>`)}
        ${s.pending ? `<p class="pending">${s.pending}</p>` : ''}
        ${first ? `<p>${first}</p>` : ''}
        ${more.trim() ? `<div class="csb-card__more">${more}</div>` : ''}
      </article>`;
    };
    const decisionStep = (s) => {
      const more = [
        s.p ? `<div class="cs-text">${paras(s.p)}</div>` : '',
        s.table ? tableHTML(s.table) : '',
        s.cards ? cardsHTML(s.cards) : '',
        s.image ? imageHTML(s.image) : '',
        s.steps ? stepsHTML(s.steps, s.note) : '',
      ].join('');
      return `
      <li class="csb-step" id="${s.id}">
        <span class="csb-step__n">${num(s)}</span>
        <div>
          ${withSkills(s, `<h3 class="csb-step__t">${s.title}</h3>`)}
          ${s.quote ? `<p class="csb-step__q">${s.quote}</p>` : ''}
          ${
            s.duel
              ? `<dl class="csb-choice">
            <div><dt>Instead of</dt><dd>${s.duel.left[1]}</dd></div>
            <div class="csb-choice__call"><dt>I chose</dt><dd>${s.duel.right[1]}</dd></div>
          </dl>`
              : ''
          }
          ${more.trim() ? `<details class="csb-more csb-more--reasoning"><summary>Read the full reasoning</summary>${more}</details>` : ''}
        </div>
      </li>`;
    };
    const group = (label) => data.groups.find((g) => g.label === label)?.sections || [];
    const results = group('Results');
    // optional chapter between Key decisions and Results: how the work was done. `review: true`
    // underlines it in sky blue while José reviews it (remove before merging to main)
    const processGroup = data.groups.find((g) => g.label === 'The process');
    const processes = processGroup?.sections || [];
    const problem = group('The problem');
    const context = group('Key decisions').filter((s) => !s.decision);
    const tocGroup = (label, items) => `
        <p class="cs-toc__group">${label}</p>
        <ul>${items.map(([id, t, n]) => `<li><a href="#${id}">${n ? `<span>${n}</span>` : ''}${t}</a></li>`).join('')}</ul>`;
    // same order as Ben's case studies: the problem, the key decisions, then results and impact
    const toc = [
      tocGroup(
        'The problem',
        problem.map((x) => [x.id, x.title]),
      ),
      tocGroup('Key decisions', [
        ...context.map((x) => [x.id, x.title]),
        ...decisions.map((x) => [x.id, x.title, num(x)]),
      ]),
      ...(processes.length
        ? [
            `<div class="${processGroup.review ? 'review-new' : ''}">${tocGroup(
              'The process',
              processes.map((x) => [x.id, x.title]),
            )}</div>`,
          ]
        : []),
      tocGroup(
        'Results and impact',
        results.map((x) => [x.id, x.title]),
      ),
    ].join('');
    const storyHTML = `
    <section class="wrap csb-head">
      <a class="cs-back" href="../work/index.html"><span aria-hidden="true">←</span> All work</a>
      ${kickerHTML(c.kicker, 'label csb-kicker', ' · ')}
      <h1 class="cs-title csb-title">${c.title}</h1>
      <p class="cs-lede">${data.lede}</p>
      <dl class="csb-facts">
        ${pairs(data.meta)}
        <div><dt>Read</dt><dd>${READ[c.id]}</dd></div>
      </dl>
      ${caseImage(c, 'cs-hero', 'Case image · 16:9', {
        lazy: false,
        sizes: '(max-width: 1280px) 100vw, 1216px',
      })}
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

    <div class="wrap cs-body csb-body">
      <nav class="cs-toc csb-toc" aria-label="On this page">
        ${toc}
      </nav>
      <div class="csb-main">
        <section class="csb-chapter" id="problem">
          <p class="label csb-chapter__n"><span>01</span> The problem</p>
          ${short.Problem ? `<h2 class="csb-chapter__title">${short.Problem}</h2>` : ''}
          ${short.Context ? `<p class="csb-chapter__lede">${short.Context}</p>` : ''}
          <div class="csb-cards">${problem.map(condensed).join('')}</div>
        </section>

        <section class="csb-chapter" id="decisions">
          <p class="label csb-chapter__n"><span>02</span> Key decisions</p>
          ${short['What I did'] ? `<h2 class="csb-chapter__title">${short['What I did']}</h2>` : ''}
          ${context.length ? `<div class="csb-cards">${context.map(condensed).join('')}</div>` : ''}
          <ol class="csb-steps">${decisions.map(decisionStep).join('')}</ol>
        </section>

        ${
          processes.length
            ? `<section class="csb-chapter${processGroup.review ? ' review-new' : ''}" id="process">
          <p class="label csb-chapter__n"><span>03</span> The process</p>
          ${processGroup.title ? `<h2 class="csb-chapter__title">${processGroup.title}</h2>` : ''}
          ${processGroup.lede ? `<p class="csb-chapter__lede">${processGroup.lede}</p>` : ''}
          <div class="csb-results">${processes.map(sectionHTML).join('')}</div>
        </section>`
            : ''
        }

        <section class="csb-chapter" id="results">
          <p class="label csb-chapter__n"><span>${processes.length ? '04' : '03'}</span> Results and impact</p>
          ${short.Impact ? `<h2 class="csb-chapter__title">${short.Impact}</h2>` : ''}
          <div class="csb-results">${results.map(sectionHTML).join('')}</div>
        </section>
      </div>
    </div>`;

    document.title = `${c.title} · José Llovet`;
    $('meta[name="description"]')?.setAttribute('content', data.lede);
    $('#case-page').innerHTML =
      storyHTML +
      `
    <section class="section" id="testimonials"></section>

    <section class="wrap cs-more">
      <p class="label">More case studies</p>
      <div class="cs-more__grid">${[...CASES.slice(index + 1), ...CASES.slice(0, index)]
        .map(
          (o) => `
        <a class="cs-more__card" href="${caseHref(o)}">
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
    $$('#case-page .cs-carousel').forEach(initCarousel);
    renderTestimonials($('#testimonials'));
    fitKickers();
    unfoldReasoning();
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
    tocLinks
      .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
      .filter(Boolean)
      .forEach((target) => spy.observe(target));
    cleanups.push(() => spy.disconnect());
  }

  render(state());
  // old links (/case/#id=…) take the case's own address, which sits at the same depth
  if (cleanUrls && /^\/case\/?$/.test(location.pathname))
    history.replaceState(null, '', `/${CASES[state()].slug}/`);
  // locally the "More case studies" cards only change the hash, so render again and start at the top
  addEventListener('hashchange', () => {
    if (!/id=/.test(location.hash)) return;
    render(state());
    scrollTo(0, 0);
  });
}
