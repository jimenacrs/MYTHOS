(() => {
'use strict';

/* ---------- Utilidades ---------- */
const $ = id => document.getElementById(id);
const root = document.documentElement;
const node = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text !== undefined) el.textContent = text; return el; };
const normalize = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const store = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
const pad = n => String(n).padStart(2, '0');
const capitalize = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
/* "blanco", "dorado" → "Blanco y dorado" */
const joinEs = v => { const a = (Array.isArray(v) ? v : [v]).filter(Boolean).map(String); if (!a.length) return ''; const t = a.length > 1 ? a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1] : a[0]; return capitalize(t); };
const plain = s => String(s ?? '').replace(/\*/g, '');

/* ---------- Datos ---------- */
const sources = (window.MYTHOS_SOURCES || []).filter(s => s && s.id);
const sourceById = new Map(sources.map(s => [s.id, s]));
const sourceLabel = s => s.tipo === 'secundaria' ? 'S' + s.id.slice(1) : s.id.slice(1);
const products = (window.MYTHOS_PRODUCTS || []).filter(p => p && p.id && p.nombre).map((p, i) => ({ ...p, id: String(p.id), numero: i + 1, imagenes: p.imagenes || {} }));
const ids = new Set(products.map(p => p.id));
const storedFavorites = read('mythos-favorites', []);
let favorites = new Set((Array.isArray(storedFavorites) ? storedFavorites : []).map(String).filter(id => ids.has(id)));

/* Texto enriquecido: *cursiva* y llamadas [1] / [S8] a la bibliografía. */
function rich(parent, text, linkPrefix) {
  const parts = String(text ?? '').split(/(\*[^*]+\*|\s?\[S?\d+\])/g);
  for (const part of parts) {
    if (!part) continue;
    const em = part.match(/^\*([^*]+)\*$/);
    const ref = part.match(/^\s?\[(S?)(\d+)\]$/);
    if (em) parent.append(node('em', '', em[1]));
    else if (ref && linkPrefix) {
      const id = (ref[1] ? 's' : 'p') + ref[2];
      const a = node('a', 'ref-mark', '[' + ref[1] + ref[2] + ']');
      a.href = '#' + linkPrefix + id;
      a.setAttribute('aria-label', 'Ver fuente ' + ref[1] + ref[2]);
      a.addEventListener('click', e => { e.preventDefault(); const target = $(linkPrefix + id); if (target) { target.scrollIntoView({ behavior: 'smooth', block: 'center' }); target.classList.remove('flash'); void target.offsetWidth; target.classList.add('flash'); } });
      const sup = node('sup'); sup.append(a); parent.append(' ', sup);
    } else if (!ref) parent.append(part);
  }
  return parent;
}

/* ---------- Tema ---------- */
const theme = $('theme-toggle');
function syncTheme() { const dark = root.dataset.theme === 'dark'; theme.setAttribute('aria-label', dark ? 'Activar modo claro' : 'Activar modo oscuro'); document.querySelector('meta[name=theme-color]').content = dark ? '#171615' : '#f4f1eb'; }
syncTheme();
theme.onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('mythos-theme', root.dataset.theme); } catch {} syncTheme(); };

/* ---------- Menú móvil ---------- */
const menu = $('menu-toggle'), nav = $('navigation');
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Abrir menú'); nav.classList.remove('open'); }
menu.onclick = () => { if (nav.classList.contains('open')) closeMenu(); else { nav.classList.add('open'); menu.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-label', 'Cerrar menú'); } };
nav.querySelectorAll('a').forEach(a => a.onclick = closeMenu);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* ---------- Progreso de lectura y sección activa ---------- */
const sections = [...document.querySelectorAll('main>section')];
function scrollState() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('scroll-progress').style.width = `${max > 0 ? Math.min(100, Math.max(0, scrollY / max * 100)) : 0}%`;
  let current = sections[0].id;
  for (const s of sections) if (s.getBoundingClientRect().top <= 155) current = s.id;
  nav.querySelectorAll('a').forEach(a => { const active = a.hash === '#' + current; a.classList.toggle('active', active); if (active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
}
window.addEventListener('scroll', scrollState, { passive: true });
window.addEventListener('resize', scrollState);
scrollState();

/* ---------- Avisos y compartir ---------- */
let toastTimer;
function toast(msg) { $('toast').textContent = msg; $('toast').hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').hidden = true, 2600); }
async function share(url, title) {
  try {
    if (navigator.share) { await navigator.share({ title, url }); return; }
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(url); toast('Enlace copiado'); return; }
    throw new Error('clipboard unavailable');
  } catch (e) { if (e.name === 'AbortError') return; window.prompt('Copia este enlace:', url); }
}
$('share-site').onclick = () => share(location.href.split('#')[0], 'MYTHOS');

/* ---------- Ventanas ---------- */
const dialogs = [...document.querySelectorAll('dialog')];
let focusBefore = null;
function openDialog(d) { const opened = dialogs.find(x => x.open); if (opened && opened !== d) opened.close(); if (!d.open) { focusBefore = document.activeElement; d.showModal(); } document.body.classList.add('dialog-open'); }
dialogs.forEach(d => {
  d.querySelectorAll('[data-close]').forEach(b => b.onclick = () => d.close());
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => { if (!dialogs.some(x => x.open)) { document.body.classList.remove('dialog-open'); if (focusBefore?.isConnected) focusBefore.focus(); } });
});

/* ---------- Imágenes ---------- */
const PHOTO_SLOTS = [['look', 'Look'], ['pieza', 'La pieza']];
const productPhotos = p => PHOTO_SLOTS.map(([key, label]) => ({ src: p.imagenes[key] || '', label }));
function placeholder(label, name) {
  const ph = node('div', 'photo-placeholder');
  ph.append(node('span', 'ph-label', label), node('strong', 'ph-name', name || ''), node('small', 'ph-note', 'Imagen pendiente'));
  return ph;
}
function photo(parent, src, alt, label, name) {
  parent.replaceChildren();
  if (!src) { parent.append(placeholder(label, name)); return; }
  const img = node('img'); img.src = src; img.alt = alt; img.loading = 'lazy'; img.decoding = 'async';
  img.addEventListener('error', () => parent.replaceChildren(placeholder(label, name)), { once: true });
  parent.append(img);
}

/* ---------- Catálogo ---------- */
let category = '', onlySaved = false, view = read('mythos-view', 'grid') === 'list' ? 'list' : 'grid';
const categories = ['', ...new Set(products.map(p => p.categoria).filter(Boolean))];
categories.forEach(cat => { const b = node('button', 'filter', cat || 'Todas'); b.onclick = () => { category = cat; renderCatalog(); }; b.dataset.category = cat; $('filters').append(b); });

function toggleFavorite(id) {
  if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
  store('mythos-favorites', [...favorites]);
  renderCatalog(); renderSaved(); syncSave();
  toast(favorites.has(id) ? 'Guardado en favoritos' : 'Eliminado de favoritos');
}
function productText(p) { return [p.nombre, p.lema, p.lemaNota, p.categoria, p.etiqueta, p.prenda, joinEs(p.colores), joinEs(p.materiales), ...(p.secciones || []).flatMap(s => s.parrafos)].map(plain).join(' '); }
function productMatch(p, q) { return normalize(productText(p)).includes(normalize(q)); }

function favoriteButton(p) {
  const saved = favorites.has(p.id);
  const b = node('button', 'icon-btn favorite-card', saved ? '♥' : '♡');
  b.setAttribute('aria-label', (saved ? 'Quitar de favoritos: ' : 'Guardar en favoritos: ') + p.nombre);
  b.setAttribute('aria-pressed', String(saved));
  b.dataset.id = p.id;
  b.onclick = () => { toggleFavorite(p.id); [...$('product-grid').querySelectorAll('.favorite-card')].find(x => x.dataset.id === p.id)?.focus(); };
  return b;
}

/* Carrusel de dos fotos: se desliza con el dedo, con las flechas o los puntos;
   en ordenador, al pasar el ratón por encima se muestra la segunda foto. */
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
function cardSlider(p) {
  const wrap = node('div', 'card-slider'), track = node('div', 'slider-track'), dots = node('div', 'slider-dots');
  const photos = productPhotos(p);
  let index = 0;
  const go = (i, smooth = true) => { index = Math.max(0, Math.min(photos.length - 1, i)); track.scrollTo({ left: index * track.clientWidth, behavior: smooth ? 'smooth' : 'auto' }); sync(); };
  const sync = () => { dots.querySelectorAll('button').forEach((d, i) => d.setAttribute('aria-current', String(i === index))); wrap.dataset.index = index; };
  photos.forEach((ph, i) => {
    const slide = node('button', 'slide product-photo');
    slide.type = 'button';
    slide.setAttribute('aria-label', `${p.nombre}: ${ph.label.toLowerCase()} (foto ${i + 1} de ${photos.length}). Abrir ficha completa`);
    photo(slide, ph.src, `${p.nombre} — ${ph.label}`, `${pad(i + 1)} · ${ph.label}`, p.nombre);
    slide.onclick = () => showProduct(p);
    track.append(slide);
    const dot = node('button', 'slider-dot');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Ver ${ph.label.toLowerCase()} de ${p.nombre}`);
    dot.onclick = () => go(i);
    dots.append(dot);
  });
  let raf;
  track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); if (i !== index) { index = i; sync(); } }); }, { passive: true });
  const prev = node('button', 'slider-arrow prev', '‹'), next = node('button', 'slider-arrow next', '›');
  prev.type = next.type = 'button';
  prev.setAttribute('aria-label', 'Foto anterior'); next.setAttribute('aria-label', 'Foto siguiente');
  prev.onclick = () => go(index - 1); next.onclick = () => go(index + 1);
  wrap.addEventListener('mouseenter', () => { if (canHover.matches) go(1); });
  wrap.addEventListener('mouseleave', () => { if (canHover.matches) go(0); });
  wrap.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); } if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); } });
  wrap.append(track, prev, next, dots);
  sync();
  return wrap;
}

function inscription(p) {
  const dl = node('dl', 'card-specs');
  [[p.etiqueta || 'Prenda', plain(p.prenda)], ['Color', joinEs(p.colores)], ['Material', joinEs(p.materiales)]].forEach(([t, v]) => { const row = node('div'); row.append(node('dt', '', t), node('dd', '', v)); dl.append(row); });
  return dl;
}

function renderCatalog() {
  const q = $('catalog-search').value, sort = $('sort').value;
  const shown = products.filter(p => (!category || p.categoria === category) && (!onlySaved || favorites.has(p.id)) && productMatch(p, q));
  if (sort !== 'original') shown.sort((a, b) => (sort === 'az' ? 1 : -1) * a.nombre.localeCompare(b.nombre, 'es'));
  $('count').textContent = pad(shown.length);
  $('saved-count').textContent = String(favorites.size);
  $('saved-filter').setAttribute('aria-pressed', String(onlySaved));
  $('filters').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.category === category)));
  $('grid-view').setAttribute('aria-pressed', String(view === 'grid'));
  $('list-view').setAttribute('aria-pressed', String(view === 'list'));
  const grid = $('product-grid');
  grid.classList.toggle('list-view', view === 'list');
  grid.replaceChildren();
  shown.forEach(p => {
    const card = node('article', 'product-card');
    card.id = 'pieza-' + p.id;
    const main = node('button', 'product-main'), copy = node('div', 'product-copy');
    main.type = 'button';
    const head = node('div', 'card-head');
    head.append(node('span', 'eyebrow', `${pad(p.numero)} · ${p.categoria || ''}`), node('h3', '', p.nombre), rich(node('span', 'card-motto'), p.lema));
    copy.append(head, inscription(p), node('span', 'text-link', 'Ver ficha completa ↗'));
    main.append(copy);
    main.onclick = () => showProduct(p);
    card.append(cardSlider(p), main, favoriteButton(p));
    grid.append(card);
  });
  $('catalog-empty').hidden = shown.length > 0;
  const filtered = Boolean(category || onlySaved || normalize(q));
  $('empty-title').textContent = !products.length ? 'Próximamente' : (onlySaved ? 'Sin favoritos en esta búsqueda' : 'Sin resultados');
  $('empty-text').textContent = !products.length ? 'La colección todavía no está disponible.' : (onlySaved && !favorites.size ? 'Aquí aparecerán las piezas que guardes.' : 'Prueba a cambiar los filtros de la colección.');
  $('reset-filters').hidden = !filtered;
}
$('catalog-search').oninput = renderCatalog;
$('sort').onchange = renderCatalog;
$('saved-filter').onclick = () => { onlySaved = !onlySaved; renderCatalog(); };
$('grid-view').onclick = () => { view = 'grid'; store('mythos-view', view); renderCatalog(); };
$('list-view').onclick = () => { view = 'list'; store('mythos-view', view); renderCatalog(); };
$('reset-filters').onclick = () => { category = ''; onlySaved = false; $('catalog-search').value = ''; $('sort').value = 'original'; renderCatalog(); };
window.addEventListener('resize', () => document.querySelectorAll('.card-slider').forEach(w => { const t = w.querySelector('.slider-track'); t.scrollLeft = (+w.dataset.index || 0) * t.clientWidth; }));

/* ---------- Ficha completa (pergamino) ---------- */
let activeProduct = null, photos = [], photoIndex = 0;
const productDialog = $('product-dialog');
function syncSave() { if (!activeProduct) return; const saved = favorites.has(activeProduct.id); $('detail-save').textContent = saved ? '♥ Guardado' : '♡ Guardar en favoritos'; $('detail-save').setAttribute('aria-pressed', String(saved)); }
function renderPhoto() {
  const ph = photos[photoIndex];
  photo($('detail-image'), ph?.src, ph ? `${activeProduct.nombre} — ${ph.label}` : activeProduct.nombre, ph ? `${pad(photoIndex + 1)} · ${ph.label}` : '', activeProduct.nombre);
  $('photo-count').textContent = photos.length ? `${photoIndex + 1} / ${photos.length} · ${ph.label}` : '';
  document.querySelector('.gallery-controls').hidden = photos.length < 2;
  $('detail-thumbs').hidden = photos.length < 2;
  $('detail-thumbs').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === photoIndex)));
}
function sourceEntry(s, idPrefix, withPieces) {
  const item = node('div', 'bib-entry');
  item.id = idPrefix + s.id;
  const num = node('span', 'bib-num', '[' + sourceLabel(s) + ']');
  const body = node('div', 'bib-body');
  body.append(rich(node('p', 'bib-cite'), s.cita));
  (s.notas || []).forEach(n => body.append(rich(node('p', 'bib-note'), n)));
  const links = node('div', 'bib-links');
  (s.enlaces || []).forEach(l => { const a = node('a', 'bib-url', (l.texto || 'Consultar fuente') + ' ↗'); a.href = l.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; links.append(a); });
  if (withPieces) {
    const linked = products.filter(p => (p.fuentes || []).includes(s.id));
    linked.forEach(p => { const b = node('button', 'bib-piece', p.nombre); b.type = 'button'; b.setAttribute('aria-label', 'Abrir la ficha de ' + p.nombre); b.onclick = () => showProduct(p); links.append(b); });
  }
  body.append(links);
  item.append(num, body);
  return item;
}
function showProduct(p) {
  activeProduct = p;
  $('detail-category').textContent = `Nº ${pad(p.numero)} · ${p.categoria || 'Colección'}`;
  $('detail-title').textContent = p.nombre;
  $('detail-latin').replaceChildren(); rich($('detail-latin'), p.lema);
  $('detail-latin-note').replaceChildren(); rich($('detail-latin-note'), p.lemaNota || '');
  $('detail-latin-note').hidden = !p.lemaNota;
  $('detail-kind').textContent = p.etiqueta || 'Prenda';
  $('detail-garment').textContent = plain(p.prenda) || 'Pendiente';
  $('detail-colors').textContent = joinEs(p.colores) || 'Pendiente';
  $('detail-materials').textContent = joinEs(p.materiales) || 'Pendiente';
  const body = $('detail-sections');
  body.replaceChildren();
  (p.secciones || []).forEach(s => { const section = node('section'); section.append(node('h3', '', s.titulo)); s.parrafos.forEach(t => section.append(rich(node('p'), t, 'ficha-'))); body.append(section); });
  const list = $('detail-sources');
  list.replaceChildren(node('h3', '', 'Fuentes de esta pieza'));
  (p.fuentes || []).map(id => sourceById.get(id)).filter(Boolean).forEach(s => list.append(sourceEntry(s, 'ficha-', false)));
  photos = productPhotos(p);
  photoIndex = 0;
  $('detail-thumbs').replaceChildren();
  photos.forEach((ph, i) => { const b = node('button', 'thumb'); b.type = 'button'; b.setAttribute('aria-label', `Ver ${ph.label.toLowerCase()}`); photo(b, ph.src, ph.label, '', ''); b.onclick = () => { photoIndex = i; renderPhoto(); }; $('detail-thumbs').append(b); });
  renderPhoto(); syncSave();
  openDialog(productDialog);
  productDialog.scrollTop = 0;
}
function changePhoto(delta) { if (photos.length > 1) { photoIndex = (photoIndex + delta + photos.length) % photos.length; renderPhoto(); } }
$('photo-prev').onclick = () => changePhoto(-1);
$('photo-next').onclick = () => changePhoto(1);
productDialog.addEventListener('keydown', e => { if (e.target.closest('input,select,textarea')) return; if (e.key === 'ArrowLeft') changePhoto(-1); if (e.key === 'ArrowRight') changePhoto(1); });
/* Deslizar con el dedo sobre la foto de la ficha */
let touchX = null;
$('detail-image').addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
$('detail-image').addEventListener('touchend', e => { if (touchX === null) return; const dx = e.changedTouches[0].clientX - touchX; touchX = null; if (Math.abs(dx) > 40) changePhoto(dx < 0 ? 1 : -1); });
$('detail-save').onclick = () => activeProduct && toggleFavorite(activeProduct.id);
$('detail-share').onclick = () => { if (activeProduct) share(location.href.split('#')[0] + '#producto=' + encodeURIComponent(activeProduct.id), 'MYTHOS · ' + activeProduct.nombre); };

/* ---------- Favoritos ---------- */
function resultButton(title, detail, action) { const b = node('button', 'search-result'); b.append(node('span', '', title), node('small', '', detail + ' ↗')); b.onclick = action; return b; }
function renderSaved() {
  const target = $('saved-items');
  target.replaceChildren();
  const saved = products.filter(p => favorites.has(p.id));
  if (!saved.length) { target.append(node('p', 'muted', 'Todavía no tienes piezas guardadas.')); return; }
  saved.forEach(p => { const row = node('div', 'saved-row'), b = resultButton(p.nombre, plain(p.lema) || p.categoria || 'Pieza', () => showProduct(p)), remove = node('button', 'icon-btn', '×'); remove.setAttribute('aria-label', 'Quitar ' + p.nombre); remove.onclick = () => toggleFavorite(p.id); row.append(b, remove); target.append(row); });
}
$('saved-open').onclick = () => { renderSaved(); openDialog($('saved-dialog')); };
$('saved-catalog').onclick = () => { $('saved-dialog').close(); onlySaved = true; category = ''; $('catalog-search').value = ''; renderCatalog(); $('coleccion').scrollIntoView(); };

/* ---------- Buscador global ---------- */
const pageLinks = [['Quiénes somos', 'nosotros'], ['Colección', 'coleccion'], ['Bibliografía', 'bibliografia']];
function renderSearch() {
  const q = normalize($('global-search').value), target = $('search-results');
  target.replaceChildren();
  let matches = 0;
  pageLinks.filter(([title]) => normalize(title).includes(q)).forEach(([title, id]) => { matches++; target.append(resultButton(title, 'Sección', () => { $('search-dialog').close(); $(id).scrollIntoView(); })); });
  if (q) {
    products.filter(p => productMatch(p, q)).forEach(p => { matches++; target.append(resultButton(p.nombre, plain(p.prenda), () => showProduct(p))); });
    sources.filter(s => normalize(plain([s.cita, ...(s.notas || [])].join(' '))).includes(q)).slice(0, 6).forEach(s => { matches++; target.append(resultButton(plain(s.cita), 'Bibliografía', () => { $('search-dialog').close(); const el = $('bib-' + s.id); el?.scrollIntoView({ block: 'center' }); el?.classList.add('flash'); })); });
  }
  if (!matches) target.append(node('p', 'muted', 'No hay resultados para esa búsqueda.'));
}
function openSearch() { $('global-search').value = ''; renderSearch(); openDialog($('search-dialog')); $('global-search').focus(); }
$('search-open').onclick = openSearch;
$('global-search').oninput = renderSearch;
document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); } });

/* ---------- Bibliografía ---------- */
function renderBibliography() {
  const target = $('bibliography-list');
  target.replaceChildren();
  for (const [tipo, title] of [['primaria', 'Fuentes primarias: textos clásicos'], ['secundaria', 'Fuentes secundarias: estudios y recursos mitológicos']]) {
    const group = node('div', 'bib-group');
    group.append(node('h3', '', title));
    sources.filter(s => s.tipo === tipo).forEach(s => group.append(sourceEntry(s, 'bib-', true)));
    target.append(group);
  }
}

/* ---------- Inicio ---------- */
renderBibliography();
renderCatalog();
renderSaved();
function openLinkedProduct() { if (!location.hash.startsWith('#producto=')) return; try { const id = decodeURIComponent(location.hash.slice(10)); const p = products.find(x => x.id === id); if (p) showProduct(p); } catch {} }
window.addEventListener('hashchange', openLinkedProduct);
openLinkedProduct();
})();
