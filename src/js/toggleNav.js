/**
 * Opens and closes the mobile navigation.
 * The menu closes again when a link is picked, when Escape is pressed,
 * or when the screen grows to desktop width.
 */
function setupNavToggle() {
  const header = document.querySelector('.site-header');
  const button = document.querySelector('.hamburger');
  const nav = document.querySelector('.main-nav');
  if (!header || !button || !nav) return;

  const setOpen = (open) => {
    header.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };

  button.addEventListener('click', () => {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('is-open')) {
      setOpen(false);
      button.focus();
    }
  });

  window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });

  // Give the header a firmer glass background once the page scrolls.
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

export default setupNavToggle;
