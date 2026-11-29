// Shared script for the inner pages (About, Work, Stack, Contact): menu, footer,
// and the About page's experience list (from content.js).
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

const expList = $('#ab-exp');
if (expList)
  expList.innerHTML = EXPERIENCE.filter(([co]) => co !== 'Freelance') // José: no freelance on the About page
    .map(
      ([co, date, role, , text]) => `
  <div class="ab-exp">
    <div class="ab-exp__side"><p class="ab-meta">${role}</p><p class="ab-meta ab-exp__date">${date}</p></div>
    <div>
      <h3 class="ab-exp__co">${co}${/now/i.test(date) ? ' <span class="ab-now">Now</span>' : ''}</h3>
      <p class="ab-exp__d">${text}</p>
    </div>
  </div>`,
    )
    .join('');

const stack = $('#stack');
if (stack)
  stack.innerHTML = STACK.map(
    ({ group, tools }, i) => `
  <section class="wrap ab-sec">
    <p class="label ab-sec__label"><span>${String(i + 1).padStart(2, '0')}</span> ${group}</p>
    <dl class="stack">
      ${tools
        .map(
          ([name, logo, text, url]) => `
      <div>
        <dt><span class="stack__logo" aria-hidden="true">${logo.endsWith('.svg') ? `<img src="images/stack/${logo}" alt="" width="18" height="18">` : logo}</span>${url ? `<a href="${url}" target="_blank" rel="noopener">${name} <span aria-hidden="true">↗</span></a>` : name}</dt>
        <dd>${text}</dd>
      </div>`,
        )
        .join('')}
    </dl>
  </section>`,
  ).join('');

/* Contact: copy the email, and send the form through the visitor's email app
   (a static site has no server to receive messages) */
const copyBtn = $('#contact-copy');
if (copyBtn)
  copyBtn.addEventListener('click', async () => {
    const email = $('#contact-email').textContent;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      getSelection().selectAllChildren($('#contact-email'));
    }
    copyBtn.firstChild.textContent = 'Copied ';
    setTimeout(() => (copyBtn.firstChild.textContent = 'Copy '), 2000);
  });
const form = $('#contact-form');
if (form)
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = `Hello from ${data.get('name')}`;
    const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
    location.href = `mailto:hello@josellovet.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

/* Nav */
const nav = $('#nav'),
  navSheet = $('#nav-sheet'),
  menu = $('#nav-menu');
const menuOpen = () => navSheet.classList.contains('open');
const setMenu = (open) => {
  navSheet.classList.toggle('open', open);
  navSheet.inert = !open;
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 8), { passive: true });
menu.addEventListener('click', () => setMenu(!menuOpen()));
$$('a', navSheet).forEach((a) => a.addEventListener('click', () => setMenu(false)));
matchMedia('(min-width:1101px)').addEventListener('change', (e) => {
  if (e.matches) setMenu(false);
});
document.addEventListener('click', (e) => {
  if (menuOpen() && !navSheet.contains(e.target) && !menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuOpen()) {
    setMenu(false);
    menu.focus();
  }
});

/* Footer: same easter egg counter as the home page (EGGS lives in main.js) */
$('#eggs').textContent = 'Easter eggs coming soon';
$('#year').textContent = new Date().getFullYear();
