// Smooth scrolling on every page: the mouse wheel and in-page links glide to
// their target instead of jumping. Touch, keys, dialogs, carousels and reduced
// motion keep the browser's own scrolling.
{
  const html = document.documentElement;

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const EASE = 0.12; // share of the remaining distance covered each frame
    let target = scrollY;
    let current = scrollY;
    let raf = 0;
    const maxScroll = () => html.scrollHeight - innerHeight;
    const step = () => {
      current += (target - current) * EASE;
      if (Math.abs(target - current) < 0.5) current = target;
      scrollTo(0, current);
      raf = current === target ? 0 : requestAnimationFrame(step);
    };
    const glideTo = (y) => {
      if (!raf) current = scrollY;
      target = Math.max(0, Math.min(maxScroll(), y));
      if (!raf) raf = requestAnimationFrame(step);
    };
    addEventListener(
      'wheel',
      (e) => {
        const busy = html.classList.contains('locked') || html.classList.contains('intro-on');
        if (e.ctrlKey || busy || e.target.closest('dialog, .track, .nav__sheet')) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        e.preventDefault();
        glideTo((raf ? target : scrollY) + e.deltaY * (e.deltaMode === 1 ? 40 : 1));
      },
      { passive: false },
    );
    // scrolling some other way (keys, scrollbar, touch) resets the glide
    addEventListener(
      'scroll',
      () => {
        if (!raf) target = current = scrollY;
      },
      { passive: true },
    );
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      const section = hash.length > 1 && hash !== '#top' ? document.querySelector(hash) : null;
      if (hash.length > 1 && hash !== '#top' && !section) return;
      e.preventDefault();
      const offset = section ? parseFloat(getComputedStyle(section).scrollMarginTop) || 0 : 0;
      glideTo(section ? section.getBoundingClientRect().top + scrollY - offset : 0);
    });
  }
}
