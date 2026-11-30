// Light / dark toggle in the menu. The theme is set before the page paints by a
// small script in <head>; this keeps the button and the browser bar in sync.
{
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');
  const bar = document.querySelector('meta[name="theme-color"]');
  const apply = (theme) => {
    root.dataset.theme = theme;
    button?.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
    );
    // the browser bar takes the page background (--bg in styles.css)
    bar?.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim());
  };
  apply(root.dataset.theme === 'dark' ? 'dark' : 'light');
  button?.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {}
  });
}
