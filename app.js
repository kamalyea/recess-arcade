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

const initials = t => t.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
const thumbStyle = g => g.thumb
  ? `background-image:url('${esc(g.thumb)}')`
  : `background:linear-gradient(135deg,${esc(g.color || '#ff5a1f')},#12082a)`;

const card = g => {
  const on = favs.includes(g.id);
  return `<div class="card" role="button" tabindex="0" data-id="${esc(g.id)}" aria-label="Play ${esc(g.title)}">
    <div class="thumb" style="${thumbStyle(g)}">${g.thumb ? '' : esc(initials(g.title))}</div>
    <div class="meta"><b>${esc(g.title)}</b><span>${esc(g.category || 'Other')}</span></div>
    <button class="fav" data-fav="${esc(g.id)}" aria-pressed="${on}" aria-label="${on ? 'Remove from' : 'Add to'} favorites">${on ? '★' : '☆'}</button>
  </div>`;
};

function renderChips(){
  const cats = ['All', 'Favorites', ...new Set(games.map(g => g.category || 'Other'))];
  $('chips').innerHTML = cats.map(c => `<button class="chip" role="tab" aria-selected="${c === cat}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
}

function renderGrid(){
  const q = $('q').value.trim().toLowerCase();
  let list = games.filter(g =>
    (cat === 'All' || (cat === 'Favorites' ? favs.includes(g.id) : (g.category || 'Other') === cat)) &&
    (!q || g.title.toLowerCase().includes(q) || (g.category || '').toLowerCase().includes(q)));
  list.sort((a, b) => favs.includes(b.id) - favs.includes(a.id));
  $('grid').innerHTML = list.map(card).join('');
  $('grid-title').textContent = q ? `Results for “${$('q').value.trim()}”` : (cat === 'All' ? 'All games' : cat);
  $('empty').hidden = list.length > 0;
  $('empty').textContent = cat === 'Favorites' && !q ? 'Tap the star on a game to save it here.' : 'No games match that search.';

  const rec = recent.map(id => games.find(g => g.id === id)).filter(Boolean);
  $('recent-wrap').hidden = rec.length === 0 || !!q;
  $('recent').innerHTML = rec.map(card).join('');
}

function toggleFav(id){
  favs = favs.includes(id) ? favs.filter(f => f !== id) : [id, ...favs];
  store.set('ra-favs', favs);
  renderGrid();
  syncPlayerFav();
}

let current = null;
function syncPlayerFav(){
  if (!current) return;
  const on = favs.includes(current.id);
  $('p-fav').setAttribute('aria-pressed', on);
  $('p-fav').textContent = on ? '★ Favorited' : '☆ Favorite';
}

function route(){
  const h = location.hash.slice(1);
  const g = h.startsWith('play-') && games.find(x => x.id === h.slice(5));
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
  if (c) { location.hash = 'play-' + c.dataset.id; return; }
  const ch = e.target.closest('[data-cat]');
  if (ch) { cat = ch.dataset.cat; renderChips(); renderGrid(); }
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('card')) { e.preventDefault(); location.hash = 'play-' + e.target.dataset.id; }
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
