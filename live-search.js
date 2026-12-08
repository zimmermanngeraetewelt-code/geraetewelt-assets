(function () {
var STORE_ID = 128499386;
var TOKEN = 'public_tu8NgjeSN95sMkUVcEqBLeKYDjsD2CcW';
var MIN = 2, MAX = 6;
if (window.__gwLiveSearch) return;
window.__gwLiveSearch = true;
var d = document;
function el(tag, cls, txt) { var e = d.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
var st = el('style');
st.textContent = '.gw-ls{position:fixed;z-index:2147483000;background:#fff;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.15);overflow:hidden;display:none}'
+ '.gw-ls a{display:flex;align-items:center;gap:12px;padding:10px 14px;color:#000;text-decoration:none;border-bottom:1px solid #f0f0f0}'
+ '.gw-ls a:hover,.gw-ls a.gw-on{background:#f7f2f2}'
+ '.gw-ls img{width:48px;height:48px;object-fit:contain;flex:0 0 48px;background:#fafafa;border-radius:8px}'
+ '.gw-ls .gw-n{flex:1;font-size:14px;line-height:1.3;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}'
+ '.gw-ls .gw-p{font-size:14px;font-weight:600;white-space:nowrap}'
+ '.gw-ls a.gw-all{justify-content:center;font-size:14px;font-weight:600;color:#b92d20;border-bottom:0}'
+ '.gw-ls .gw-m{padding:14px;font-size:14px;color:#666}'
+ '.gw-sov{position:fixed;left:0;right:0;top:0;z-index:2147482999;background:#fff;padding:12px 12px 12px 16px;display:none;align-items:center;gap:8px;box-shadow:0 2px 12px rgba(0,0,0,.12)}'
+ '.gw-sov input{flex:1;min-width:0;height:44px;border:1px solid #e3c9c6;border-radius:999px;padding:0 18px;font-size:16px;background:#f7eeed;outline:none;-webkit-appearance:none}'
+ '.gw-sov button{flex:0 0 44px;height:44px;border:0;background:none;font-size:28px;line-height:1;color:#333;cursor:pointer}';
d.head.appendChild(st);

var box = el('div', 'gw-ls');
var ov = el('form', 'gw-sov');
var ovIn = el('input');
ovIn.type = 'search'; ovIn.name = 'keyword'; ovIn.placeholder = 'Produkt suchen\u2026'; ovIn.autocomplete = 'off';
ovIn.setAttribute('aria-label', 'Produkt suchen');
var ovX = el('button', '', '\u00D7');
ovX.type = 'button'; ovX.setAttribute('aria-label', 'Schlie\u00DFen');
ov.appendChild(ovIn); ov.appendChild(ovX);

var input = null, timer = null, last = '', active = -1, req = 0;
function isOpen() { return ov.style.display === 'flex'; }
function hide() { box.style.display = 'none'; active = -1; }
function openOv() { ov.style.display = 'flex'; ovIn.value = ''; ovIn.focus(); }
function closeOv() { ov.style.display = 'none'; hide(); ovIn.blur(); }
function goSearch(q) {
  if (window.Ecwid && Ecwid.openPage) Ecwid.openPage('search', { keyword: q });
  else location.href = '/products/search?keyword=' + encodeURIComponent(q);
}
ovX.addEventListener('click', closeOv);
ov.addEventListener('submit', function (e) { e.preventDefault(); var q = ovIn.value.trim(); if (!q) return; closeOv(); goSearch(q); });

function mount() { if (!box.parentNode) d.body.appendChild(box); if (!ov.parentNode) d.body.appendChild(ov); }
if (d.body) mount(); else d.addEventListener('DOMContentLoaded', mount);

function onIcon(e) {
  var t = e.target;
  if (t && t.nodeType !== 1) t = t.parentNode;
  var a = t && t.closest ? t.closest('a.ins-header__icon--search') : null;
  if (!a) return;
  var f = d.querySelector('.ins-header__search-field');
  if (f && f.getBoundingClientRect().width > 0) return;
  e.preventDefault(); e.stopPropagation();
  if (!isOpen()) openOv();
}
window.addEventListener('touchend', onIcon, true);
window.addEventListener('click', onIcon, true);

function place() {
  if (!input) return;
  var r = input.getBoundingClientRect();
  var w = Math.max(r.width, Math.min(420, window.innerWidth - 16));
  var left = Math.min(Math.max(8, r.left), window.innerWidth - w - 8);
  box.style.left = left + 'px'; box.style.top = (r.bottom + 6) + 'px'; box.style.width = w + 'px';
}
function show() { place(); box.style.display = 'block'; active = -1; }
function render(q, data) {
  var items = (data && data.items) || [];
  box.textContent = '';
  if (!items.length) { box.appendChild(el('div', 'gw-m', 'Keine Produkte zu \u201E' + q + '\u201C gefunden')); show(); return; }
  items.forEach(function (p) {
    var a = el('a'); a.href = p.url || '#'; a.setAttribute('data-id', p.id);
    var img = el('img'); img.alt = ''; if (p.thumbnailUrl) img.src = p.thumbnailUrl;
    a.appendChild(img);
    a.appendChild(el('span', 'gw-n', p.name || ''));
    a.appendChild(el('span', 'gw-p', p.defaultDisplayedPriceFormatted || ''));
    box.appendChild(a);
  });
  var all = el('a', 'gw-all', 'Alle Ergebnisse anzeigen' + (data.total ? ' (' + data.total + ')' : ''));
  all.href = '/products/search?keyword=' + encodeURIComponent(q);
  all.setAttribute('data-q', q);
  box.appendChild(all);
  show();
}
function search(q) {
  var id = ++req;
  var url = 'https://app.ecwid.com/api/v3/' + STORE_ID + '/products?keyword=' + encodeURIComponent(q + '*')
    + '&enabled=true&limit=' + MAX
    + '&responseFields=' + encodeURIComponent('total,items(id,name,url,defaultDisplayedPriceFormatted,thumbnailUrl)')
    + '&token=' + TOKEN;
  fetch(url).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (data) { if (id === req && input && input.value.trim() === q) render(q, data); })
    .catch(function (e) { if (window.console) console.warn('[live search]', e); hide(); });
}
d.addEventListener('input', function (e) {
  var t = e.target;
  if (!t || t.tagName !== 'INPUT' || t.type !== 'search') return;
  input = t;
  var q = t.value.trim();
  clearTimeout(timer);
  if (MIN > q.length) { last = ''; hide(); return; }
  if (q === last && box.style.display === 'block') return;
  last = q;
  timer = setTimeout(function () { search(q); }, 250);
}, true);
d.addEventListener('keydown', function (e) {
  if (e.target !== input || box.style.display !== 'block') return;
  var ls = box.querySelectorAll('a'), i;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    active = e.key === 'ArrowDown' ? Math.min(active + 1, ls.length - 1) : Math.max(active - 1, -1);
    for (i = 0; ls.length > i; i++) ls[i].classList.toggle('gw-on', i === active);
  } else if (e.key === 'Enter' && active >= 0 && ls[active]) {
    e.preventDefault(); ls[active].click();
  } else if (e.key === 'Escape') {
    if (isOpen()) closeOv(); else hide();
  }
}, true);
box.addEventListener('mousedown', function (e) { e.preventDefault(); });
box.addEventListener('click', function (e) {
  var a = e.target.closest ? e.target.closest('a') : null;
  if (!a) return;
  e.preventDefault();
  if (isOpen()) closeOv(); else hide();
  var pid = a.getAttribute('data-id'), q = a.getAttribute('data-q');
  if (pid && window.Ecwid && Ecwid.openPage) Ecwid.openPage('product', { id: Number(pid) });
  else if (q) goSearch(q);
  else location.href = a.href;
});
d.addEventListener('click', function (e) {
  if (box.style.display === 'block' && e.target !== input && !box.contains(e.target)) hide();
}, true);
window.addEventListener('resize', function () { if (box.style.display === 'block') place(); });
window.addEventListener('scroll', function () { if (box.style.display === 'block') place(); }, true);
})();
