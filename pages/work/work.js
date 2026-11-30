// Work page: every case as a large card (image side alternating) with its facts, then the testimonials.
$('#work-page').innerHTML = CASES.map(
  (c, i) => `
  <article class="case case--feature case--big${i % 2 ? ' case--flip' : ''}">${caseText(c, {
    heading: 'h2',
    link: 'View case study',
    extra: `
      <p class="case__more">${c.product}</p>
      <dl class="case__facts">
        <div><dt>Role</dt><dd>${c.role}</dd></div>
        <div><dt>Industry</dt><dd>${c.industry}</dd></div>
        <div><dt>Timeline</dt><dd>${c.timeline}</dd></div>
      </dl>`,
  })}
  </article>`,
).join('');

renderTestimonials($('#testimonials'));
