// Case study page (case.html#id=…): header, short version, a sticky menu on the
// left and the story on the right, written as a decision log (STORIES in
// case-content.js). Uses browser, arrows, revealHTML, initReveal and
// initCarousel from main.js.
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
  let observers = [];

  // reading time from the words of the story, like a blog post
  const readTime = (story) => {
    const words = JSON.stringify(story)
      .replace(/<[^>]+>/g, ' ')
      .split(/\s+/).length;
    return `${Math.max(2, Math.round(words / 220))} min`;
  };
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
    const rowsHTML = (rows) =>
      `<dl class="cs-rows">${rows.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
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
      <li><span class="cs-steps__n">${String(i + 1).padStart(2, '0')}</span><div><b>${t}</b><span>${d}</span></div><span class="cs-steps__fig">${fig.length > 2 ? fig : ''}</span></li>`,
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

    let decisionCount = 0;
    const totalDecisions = data.groups.flatMap((g) => g.sections).filter((s) => s.decision).length;
    const sectionHTML = (s) => {
      const eyebrow = s.decision
        ? `Decision ${String(++decisionCount).padStart(2, '0')} of ${String(totalDecisions).padStart(2, '0')}`
        : s.eyebrow;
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

    // reading time from the words on the page, like a blog post
    const read = readTime(data);

    let n = 0;
    const tocHTML = data.groups
      .map(
        (g) => `
      <p class="cs-toc__group">${g.label}</p>
      <ul>${g.sections
        .map(
          (s) =>
            `<li><a href="#${s.id}">${s.decision ? `<span>${String(++n).padStart(2, '0')}</span>` : ''}${s.title}</a></li>`,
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
          ${data.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
          <div><dt>Read</dt><dd>${read}</dd></div>
        </dl>
      </div>
      <div class="ph cs-hero" data-ph="Case image · 16:9">${browser}</div>
      ${
        data.stats.length
          ? `<dl class="cs-stats">${data.stats.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`
          : ''
      }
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
      <div class="cs-more__grid">${CASES.map((_, k) => CASES[(index + 1 + k) % CASES.length])
        .slice(0, CASES.length - 1)
        .map((o) => {
          const company = STORIES[o.id].meta[0][1].split(' · ')[0];
          return `
        <a class="cs-more__card" href="case.html#id=${o.id}">
          <span class="cs-more__top">
            ${logoHTML(company)}
            <span class="cs-more__co">${company}</span>
            <span class="cs-more__read">${readTime(STORIES[o.id])}</span>
            <span class="cs-more__arrow" aria-hidden="true">→</span>
          </span>
          <span class="cs-more__t">${o.title}</span>
        </a>`;
        })
        .join('')}</div>
    </section>`;

    observers.forEach((io) => io.disconnect());
    $$('#case-page [data-carousel]').forEach(initCarousel);
    observers = $$('#case-page .reveal').map((el) => initReveal(el, null));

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
    observers.push(spy);
  }

  render(state());
  // "Next case" only changes the hash, so render again and start at the top
  addEventListener('hashchange', () => {
    if (!/id=/.test(location.hash)) return;
    render(state());
    scrollTo(0, 0);
  });
}
