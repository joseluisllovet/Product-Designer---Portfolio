// Shared by every page: small helpers, the menu, and the footer (year and easter eggs).
// Load it before any page script.
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const pad2 = (n) => String(n).padStart(2, '0');

/* Menu: below 1100 px the links move into a sheet that opens from the menu button */
const nav = $('#nav');
const navSheet = $('#nav-sheet');
const menu = $('#nav-menu');
addEventListener('scroll', () => nav?.classList.toggle('scrolled', scrollY > 8), { passive: true });

/* Scroll progress: a thin terracotta line along the top of the menu bar shows how far
   down the page you are (José). Pages that render their content later (cases) change
   height, so it is re-measured when the page resizes too. */
if (nav) {
  nav.insertAdjacentHTML(
    'afterbegin',
    '<div class="nav__progress" aria-hidden="true"><i></i></div>',
  );
  const bar = $('.nav__progress i', nav);
  let ticking = false;
  const paint = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
  };
  const queue = () => {
    if (!ticking) requestAnimationFrame(paint);
    ticking = true;
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  new ResizeObserver(queue).observe(document.body);
}
if (menu) {
  const menuOpen = () => navSheet.classList.contains('open');
  const setMenu = (open) => {
    navSheet.classList.toggle('open', open);
    navSheet.inert = !open;
    menu.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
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
}

/* Easter eggs. To add one: put its id in EGGS, then call findEgg('its-id') when someone
   discovers it. The footer shows how many exist and how many this visitor has found;
   found eggs are remembered in this browser only. */
const EGGS = [];
const eggsFound = new Set(
  (() => {
    try {
      return JSON.parse(localStorage.getItem('eggs-found')) || [];
    } catch {
      return [];
    }
  })(),
);
const renderEggs = () => {
  const el = $('#eggs');
  if (!el) return;
  const found = EGGS.filter((id) => eggsFound.has(id)).length;
  el.innerHTML = EGGS.length
    ? `${EGGS.length} easter egg${EGGS.length === 1 ? '' : 's'} · <b>${found}</b> found`
    : 'Easter eggs coming soon';
};
function findEgg(id) {
  if (!EGGS.includes(id) || eggsFound.has(id)) return;
  eggsFound.add(id);
  try {
    localStorage.setItem('eggs-found', JSON.stringify([...eggsFound]));
  } catch {}
  renderEggs();
}
renderEggs();

$('#year').textContent = new Date().getFullYear();
