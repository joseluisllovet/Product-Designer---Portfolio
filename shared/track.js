// Analytics events for Google Tag Manager. Every time someone opens the CV, push
// a "cv_open" event with where they clicked it (in GTM: a Custom Event trigger
// on cv_open, sent to GA4 as an event).
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href*="cv-jose-luis-llovet.pdf"]');
  if (!link) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'cv_open',
    cv_link_text: link.textContent.trim().replace(/\s+/g, ' '),
    cv_link_place: link.closest('footer')
      ? 'footer'
      : link.closest('nav, .nav__sheet')
        ? 'menu'
        : 'page',
    page_path: location.pathname,
  });
});
