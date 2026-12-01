const player = document.querySelector('#player');
const video = player.querySelector('video');
const play = document.querySelector('#play');
const filters = document.querySelector('.filters');
const cards = document.querySelectorAll('[data-genre]');

if (typeof player.showModal === 'function') {
  play.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    player.showModal();
    video.play().catch(() => {
      // Native controls stay available if autoplay is blocked.
    });
  });
  player.addEventListener('close', () => {
    video.pause();
    play.focus();
  });
}

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  filters.querySelectorAll('button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button === selected));
  });
  cards.forEach((card) => {
    card.hidden = selected.dataset.filter !== 'All' && card.dataset.genre !== selected.dataset.filter;
  });
});
