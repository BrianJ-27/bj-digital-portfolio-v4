import projectCardClickHandler from './projectCards.js';
import setupNavToggle from './toggleNav.js';
import setupActiveNav from './activeNav.js';
import setupCountUp from './countUp.js';
import setupInPageLinks from './inPageLinks.js';

// The icon sprite is copied next to index.html at build time (see package.json),
// so a relative path works on Netlify and in local previews alike.
const iconMapURL = './bj-icon-map.svg';

document.addEventListener('DOMContentLoaded', function () {
  projectCardClickHandler();
  setupNavToggle();
  setupActiveNav();
  setupCountUp();
  setupInPageLinks();

  // Point every <use href="#icon"> at the external SVG sprite.
  document.querySelectorAll('svg use').forEach((use) => {
    const iconId = use.getAttribute('href') || use.getAttribute('xlink:href');
    if (iconId && iconId.startsWith('#')) {
      use.setAttribute('href', `${iconMapURL}${iconId}`);
    }
  });
});
