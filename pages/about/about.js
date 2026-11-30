// About page: the experience list, from EXPERIENCE in content.js.
$('#ab-exp').innerHTML = EXPERIENCE.map(
  ([co, date, role, text, link]) => `
  <div class="ab-exp">
    <div class="ab-exp__side"><p class="ab-meta">${role}</p><p class="ab-meta ab-exp__date">${date}</p></div>
    <div>
      <h3 class="ab-exp__co">${co}${/now/i.test(date) ? ' <span class="ab-now">Now</span>' : ''}</h3>
      <p class="ab-exp__d">${text}</p>
      ${link ? `<a class="link-u ab-exp__more" href="${link[1]}">${link[0]} <span aria-hidden="true">→</span></a>` : ''}
    </div>
  </div>`,
).join('');
