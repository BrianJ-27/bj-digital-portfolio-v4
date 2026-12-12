// Keep the page at the top on load and keep #hashes out of the address bar.
// Without this, clicking "Contact" leaves /#contact in the URL, and a refresh
// jumps straight back down to the contact form.
export default function setupInPageLinks() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  if (location.hash) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    // A bare "#" (a project with no code link yet) shouldn't jump the page.
    if (!id) {
      event.preventDefault();
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    // Uses the CSS smooth scrolling and scroll-padding-top from _base.scss.
    target.scrollIntoView({ block: 'start' });

    // Move keyboard focus to the section for screen reader and keyboard users.
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });
}
