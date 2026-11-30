// Stack page: one numbered section per tool group, from STACK in content.js.
$('#stack').innerHTML = STACK.map(
  ({ group, tools }, i) => `
  <section class="wrap ab-sec">
    <p class="label ab-sec__label"><span>${pad2(i + 1)}</span> ${group}</p>
    <dl class="stack">
      ${tools
        .map(
          ([name, logo, text, url]) => `
      <div>
        <dt><span class="stack__logo" aria-hidden="true">${logo.endsWith('.svg') ? `<img src="../../images/stack/${logo}" alt="" width="18" height="18" loading="lazy">` : logo}</span>${url ? `<a href="${url}" target="_blank" rel="noopener">${name} <span aria-hidden="true">↗</span></a>` : name}</dt>
        <dd>${text}</dd>
      </div>`,
        )
        .join('')}
    </dl>
  </section>`,
).join('');
