const player = document.querySelector('#player');
const video = player.querySelector('video');
const playerTitle = document.querySelector('#player-title');
const directVideo = document.querySelector('#direct-video');
const playbackError = document.querySelector('#playback-error');

video.addEventListener('error', () => {
  if (player.open) playbackError.hidden = false;
});
const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('[data-title]')];
const search = document.querySelector('#search');
const watchlist = document.querySelector('#watchlist');
const savedTitles = document.querySelector('#saved-titles');
const storageKey = 'framehouse-watchlist-v1';
let selectedGenre = 'All';
let playerTrigger;
let previousList;

try {
  previousList = JSON.parse(localStorage.getItem(storageKey));
} catch {
  previousList = [];
}
const titles = new Set(cards.map(card => card.dataset.title));
const saved = new Set(Array.isArray(previousList) ? previousList.filter(title => titles.has(title)) : []);

if (typeof player.showModal === 'function') {
  document.querySelectorAll('[data-play]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      playerTrigger = link;
      playbackError.hidden = true;
      playerTitle.textContent = link.dataset.play;
      directVideo.href = link.href;
      const thumbnail = link.querySelector('img');
      const poster = link.dataset.poster || thumbnail?.getAttribute('src');
      if (poster) video.poster = poster;
      else video.removeAttribute('poster');
      video.src = link.href;
      player.showModal();
      video.play().catch(() => {
        // Native controls are available if the browser blocks autoplay.
      });
    });
  });
  player.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    playerTrigger?.focus();
  });
}

function filterCatalog() {
  const query = search.value.trim().toLowerCase();
  for (const card of cards) {
    const matchesGenre = selectedGenre === 'All' || card.dataset.genre === selectedGenre;
    card.hidden = !matchesGenre || !card.dataset.title.toLowerCase().includes(query);
  }
  document.querySelector('#empty-results').hidden = cards.some(card => !card.hidden);
}

function drawWatchlist() {
  document.querySelector('#list-count').textContent = saved.size;
  document.querySelector('#empty-list').hidden = saved.size > 0;
  savedTitles.replaceChildren();
  for (const card of cards) {
    const title = card.dataset.title;
    const active = saved.has(title);
    const button = card.querySelector('.save');
    button.textContent = active ? '✓' : '+';
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-label', active ? 'Remove ' + title : 'Save ' + title);
    if (!active) continue;

    const item = document.createElement('li');
    item.textContent = title;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = '×';
    remove.setAttribute('aria-label', 'Remove ' + title + ' from My list');
    remove.addEventListener('click', () => {
      toggleSaved(title);
      (savedTitles.querySelector('button') || document.querySelector('.watchlink')).focus();
    });
    item.append(remove);
    savedTitles.append(item);
  }
}

function toggleSaved(title) {
  if (saved.has(title)) saved.delete(title);
  else saved.add(title);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...saved]));
  } catch {
    // The list stays available for the current page when storage is blocked.
  }
  drawWatchlist();
}

filters.hidden = false;
search.closest('label').hidden = false;
watchlist.hidden = false;
document.querySelector('.watchlink').hidden = false;
search.addEventListener('input', filterCatalog);
filters.addEventListener('click', event => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;
  selectedGenre = selected.dataset.filter;
  filters.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button === selected));
  });
  filterCatalog();
});

for (const card of cards) {
  const button = card.querySelector('.save');
  button.hidden = false;
  button.addEventListener('click', () => toggleSaved(card.dataset.title));
}
drawWatchlist();
