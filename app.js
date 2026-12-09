{
const games = (window.GAMES || []).filter(g => g && g.id && g.title && g.src);
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const store = {
  get(k){ try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let favs = store.get('ra-favs');
let recent = store.get('ra-recent');
let cat = 'All';

const thumbStyle = g => g.thumb
  ? `background-image:url('${esc(g.thumb)}')`
  : `background:linear-gradient(135deg,${esc(g.color || '#ff5a1f')},#12082a)`;

// size: 'big' (2x2 tile) or 'huge' (3x3 tile); anything else is a normal 1x1 tile
const card = g => {
  const on = favs.includes(g.id);
  const size = ['big', 'huge'].includes(g.size) ? ' ' + g.size : '';
  const ext = g.site ? ` on ${esc(g.site)} (opens in a new tab)` : '';
  return `<div class="card${size}${g.thumb ? '' : ' plain'}" role="button" tabindex="0" data-id="${esc(g.id)}" aria-label="Play ${esc(g.title)}${ext}">
    <div class="thumb" style="${thumbStyle(g)}">${g.thumb ? '' : `<span>${esc(g.title)}</span>`}</div>
    <span class="label">${esc(g.title)}</span>
    ${g.site ? `<span class="ext" aria-hidden="true">${esc(g.site)} ↗</span>` : ''}
    <button class="fav" data-fav="${esc(g.id)}" aria-pressed="${on}" aria-label="${on ? 'Remove from' : 'Add to'} favorites">${on ? '★' : '☆'}</button>
  </div>`;
};

function renderChips(){
  const cats = ['All', 'Favorites', 'Recent', ...new Set(games.map(g => g.category || 'Other'))];
  $('chips').innerHTML = cats.map(c => `<button class="chip" role="tab" aria-selected="${c === cat}" data-cat="${esc(c)}">${c === 'Recent' ? 'Recently played' : esc(c)}</button>`).join('');
}

function renderGrid(){
  const q = $('q').value.trim().toLowerCase();
  const match = g => !q || g.title.toLowerCase().includes(q) || (g.category || '').toLowerCase().includes(q);
  let list;
  if (cat === 'Recent') list = recent.map(id => games.find(g => g.id === id)).filter(g => g && match(g));
  else {
    list = games.filter(g => match(g) &&
      (cat === 'All' || (cat === 'Favorites' ? favs.includes(g.id) : (g.category || 'Other') === cat)));
    list.sort((a, b) => favs.includes(b.id) - favs.includes(a.id));
  }
  // keep the search tile in place (so typing doesn't lose focus); swap only the game tiles
  $('grid').querySelectorAll('.card').forEach(n => n.remove());
  $('grid').insertAdjacentHTML('beforeend', list.map(card).join(''));
  $('empty').hidden = list.length > 0;
  $('empty').textContent = q ? 'No games match that search.'
    : cat === 'Favorites' ? 'Tap the star on a game to save it here.'
    : cat === 'Recent' ? 'Games you play will show up here.' : 'No games here yet.';
}

function toggleFav(id){
  favs = favs.includes(id) ? favs.filter(f => f !== id) : [id, ...favs];
  store.set('ra-favs', favs);
  renderGrid();
  syncPlayerFav();
}

let current = null;
// Games with `site` open the official version in a new tab; the rest play in our player.
function play(id){
  const g = games.find(x => x.id === id);
  if (!g) return;
  if (g.site) {
    window.open(g.src, '_blank', 'noopener');
    recent = [g.id, ...recent.filter(r => r !== g.id)].slice(0, 8);
    store.set('ra-recent', recent);
    return;
  }
  location.hash = 'play-' + id;
}
function syncPlayerFav(){
  if (!current) return;
  const on = favs.includes(current.id);
  $('p-fav').setAttribute('aria-pressed', on);
  $('p-fav').textContent = on ? '★ Favorited' : '☆ Favorite';
}

function route(){
  const h = location.hash.slice(1);
  const g = h.startsWith('play-') && games.find(x => x.id === h.slice(5) && !x.site);
  if (g) {
    current = g;
    $('home').hidden = true; $('player').hidden = false;
    $('p-title').textContent = g.title;
    $('p-desc').textContent = g.desc || '';
    if ($('frame').getAttribute('src') !== g.src) $('frame').src = g.src;
    document.title = `${g.title} · Recess Arcade`;
    recent = [g.id, ...recent.filter(id => id !== g.id)].slice(0, 8);
    store.set('ra-recent', recent);
    syncPlayerFav();
    window.scrollTo(0, 0);
  } else {
    current = null;
    $('frame').removeAttribute('src');
    $('home').hidden = false; $('player').hidden = true;
    document.title = 'Recess Arcade';
    renderGrid();
  }
}

document.addEventListener('click', e => {
  const f = e.target.closest('[data-fav]');
  if (f) { e.stopPropagation(); toggleFav(f.dataset.fav); return; }
  const c = e.target.closest('.card');
  if (c) { play(c.dataset.id); return; }
  const ch = e.target.closest('[data-cat]');
  if (ch) { cat = ch.dataset.cat; renderChips(); renderGrid(); return; }
  if (e.target.closest('.logo')) { e.preventDefault(); cat = 'All'; $('q').value = ''; renderChips(); location.hash = ''; renderGrid(); }
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('card')) { e.preventDefault(); play(e.target.dataset.id); }
  if (e.key === '/' && document.activeElement !== $('q') && !current) { e.preventDefault(); $('q').focus(); }
});
$('q').addEventListener('input', () => { if (current) location.hash = ''; renderGrid(); });
$('back').addEventListener('click', () => { location.hash = ''; });
$('p-fav').addEventListener('click', () => current && toggleFav(current.id));
$('p-full').addEventListener('click', async () => {
  try { await $('stage').requestFullscreen(); } catch { $('p-full').textContent = 'Fullscreen unavailable'; }
});
window.addEventListener('hashchange', route);

renderChips();
route();
}
