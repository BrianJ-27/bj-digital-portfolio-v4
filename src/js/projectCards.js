import cardsData from './data.js';
import filterCards from './filter.js';

const projectTitle = document.querySelector('.title__secondary--projects');
const cardContainer = document.querySelector('.slider__cards');

const headings = {
  all: 'All Projects',
  web: 'Web Projects',
  email: 'Email Projects',
};

/**
 * Handles clicks on the project filter buttons: updates the active button,
 * filters the cards by type and updates the heading.
 */
const projectCardClickHandler = () => {
  const buttons = document.querySelectorAll('.cta__project');
  buttons.forEach((button) => {
    button.addEventListener('click', (e) => {
      const selectedType = e.currentTarget.getAttribute('data-type');

      buttons.forEach((btn) => {
        btn.classList.remove('cta__project--active');
        btn.setAttribute('aria-pressed', 'false');
      });
      e.currentTarget.classList.add('cta__project--active');
      e.currentTarget.setAttribute('aria-pressed', 'true');

      displayCards(filterCards(selectedType));
      projectTitle.textContent = headings[selectedType] || headings.all;
    });
  });
};

/**
 * Returns the HTML for one project card.
 */
function createCard({ image, altText, title, liveLink, techTools, copy, gitLink, type }, index) {
  const hasCode = gitLink && gitLink !== '#';
  return `
    <li class="card" style="--i:${index}">
      <article class="card__inner glass">
        <a class="card__media" href="${liveLink}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true" data-tag="${type === 'email' ? 'Email' : 'Web'}">
          <img src="${image}" alt="${altText}" loading="lazy" width="800" height="560">
        </a>
        <h3 class="card__title">${title}</h3>
        <p class="card__tools">Tools: ${techTools}</p>
        <p class="card__copy">${copy}</p>
        <p class="card__actions">
          <a href="${liveLink}" class="btn btn--primary btn--sm" target="_blank" rel="noopener noreferrer">Live Link<span class="sr-only"> for ${title}</span></a>
          ${hasCode ? `<a href="${gitLink}" class="btn btn--ghost btn--sm" target="_blank" rel="noopener noreferrer">View Code<span class="sr-only"> for ${title}</span></a>` : ''}
        </p>
      </article>
    </li>
  `;
}

/**
 * Renders a list of project cards into the card container.
 */
function displayCards(filteredCards) {
  cardContainer.innerHTML = filteredCards.map(createCard).join('');
}

// Initial display of all cards when the page loads
displayCards(cardsData);

export default projectCardClickHandler;
