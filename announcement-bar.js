(function () {
  /* Geräte-Welt: red announcement bar -> clickable link to the repair page,
     with a clean line break on mobile ("aus einer Hand" stays together). */
  var URL = '/reparatur-service-koeln-und-umgebung';
  var KEY = 'Verkauf & Reparatur';
  var LINE1 = 'Verkauf & Reparatur aus einer Hand';
  var LINE2 = 'jetzt Termin anfragen';

  if (window.__gwBar) return;
  window.__gwBar = true;
  var d = document;

  var st = d.createElement('style');
  st.textContent =
    '.gw-bar-link,.gw-bar-link:link,.gw-bar-link:visited,.gw-bar-link:hover,.gw-bar-link:active,.gw-bar-link:focus{color:#fff!important;text-decoration:none!important;background:none!important;opacity:1!important;outline:none;-webkit-tap-highlight-color:transparent;display:inline-flex;flex-wrap:wrap;justify-content:center;column-gap:.3em;row-gap:2px}'
    + '.gw-bar-link span{white-space:nowrap;color:#fff!important;text-decoration:none!important}'
    + '.gw-bar-link .gw-l1::after{content:" \u2013"}'
    + '.gw-bar-click{cursor:pointer;-webkit-tap-highlight-color:transparent}';
  d.head.appendChild(st);

  function findEl() {
    if (!d.body) return null;
    var w = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeValue.indexOf(KEY) === -1) continue;
      var p = n.parentElement;
      if (!p || p.closest('.gw-bar-link')) continue;
      if (p.getBoundingClientRect().top > 250) continue;
      return p;
    }
    return null;
  }

  function apply() {
    var el = findEl();
    if (!el) return;
    var a = d.createElement('a');
    a.href = URL;
    a.className = 'gw-bar-link';
    var s1 = d.createElement('span'); s1.className = 'gw-l1'; s1.textContent = LINE1;
    var s2 = d.createElement('span'); s2.className = 'gw-l2'; s2.textContent = LINE2;
    a.appendChild(s1); a.appendChild(s2);
    el.textContent = '';
    el.appendChild(a);

    /* make the whole red bar clickable, not only the text */
    var bar = el;
    for (var i = 0; i < 6; i++) {
      var up = bar.parentElement;
      if (!up || up === d.body || up.getBoundingClientRect().height > 120) break;
      bar = up;
    }
    if (!bar.classList.contains('gw-bar-click')) {
      bar.classList.add('gw-bar-click');
      bar.addEventListener('click', function (e) {
        if (!e.target.closest('a')) location.href = URL;
      });
    }
  }

  var t = null;
  function schedule() { clearTimeout(t); t = setTimeout(apply, 150); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', apply); else apply();
  new MutationObserver(schedule).observe(d.documentElement, { childList: true, subtree: true });
})();
