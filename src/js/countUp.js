/**
 * Counts each hero stat up from 0 to its number when the page loads.
 * The finished number stays in the HTML, so the stats still read correctly
 * without JavaScript, and screen readers hear only the final value.
 */
function setupCountUp({ duration = 1800, delay = 500 } = {}) {
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  document.querySelectorAll('.stats__number:not([data-counted])').forEach((el) => {
    el.dataset.counted = 'true'; // never count the same stat twice
    const match = el.textContent.trim().match(/^(\d+)(.*)$/);
    if (!match) return;
    const target = Number(match[1]);
    const suffix = match[2]; // keeps the "+" on 320+

    // Final value for screen readers, animated value for the eye.
    el.innerHTML = '';
    const finalText = document.createElement('span');
    finalText.className = 'sr-only';
    finalText.textContent = `${target}${suffix}`;
    const counter = document.createElement('span');
    counter.setAttribute('aria-hidden', 'true');
    counter.textContent = `0${suffix}`;
    el.append(finalText, counter);

    const start = performance.now() + delay;
    const tick = (now) => {
      const progress = Math.min(Math.max((now - start) / duration, 0), 1);
      counter.textContent = `${Math.round(easeOut(progress) * target)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

export default setupCountUp;
