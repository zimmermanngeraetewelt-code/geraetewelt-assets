(function () {
  /* Geraete-Welt: the red announcement bar becomes a link to the repair page.
     The text can be changed in TEXT1 / TEXT2 (on phones TEXT2 goes to the second line). */
  var URL = '/reparatur-service-koeln-und-umgebung';
  var TEXT1 = 'Verkauf & Reparatur aus einer Hand';
  var TEXT2 = '\u2013> jetzt Termin anfragen';

  if (window.__gwBar) return;
  window.__gwBar = true;
  var d = document;

  var st = d.createElement('style');
  st.textContent =
    '.gw-bar-link,.gw-bar-link:hover,.gw-bar-link:visited,.gw-bar-link:focus{'
    + 'color:inherit!important;opacity:1!important;text-decoration:none!important;'
    + 'border:0!important;box-shadow:none!important;background:none!important;padding:0!important}'
    + '.gw-bar-link span{white-space:nowrap}'
    + '.gw-bar-click{cursor:pointer}';
  d.head.appendChild(st);

  function findText() {
    var bar = d.querySelector('.ins-tile--announcement-bar');
    if (!bar) return null;
    var p = bar.querySelector('.ins-tile__text p') || bar.querySelector('.ins-tile__text');
    if (!p || p.querySelector('.gw-bar-link')) return null;
    return p;
  }

  function apply() {
    var el = findText();
    if (!el) return;
    var a = d.createElement('a');
    a.href = URL;
    a.className = 'gw-bar-link';
    var s1 = d.createElement('span'); s1.textContent = TEXT1;
    var s2 = d.createElement('span'); s2.textContent = TEXT2;
    a.appendChild(s1); a.appendChild(d.createTextNode(' ')); a.appendChild(s2);
    el.textContent = '';
    el.appendChild(a);

    /* the whole red bar is clickable, not only the text */
    var bar = d.querySelector('.ins-tile--announcement-bar');
    if (bar && !bar.classList.contains('gw-bar-click')) {
      bar.classList.add('gw-bar-click');
      bar.addEventListener('click', function (e) {
        if (!(e.target.closest && e.target.closest('a'))) location.href = URL;
      });
    }
  }

  var t = null;
  function schedule() { clearTimeout(t); t = setTimeout(apply, 150); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', apply); else apply();
  new MutationObserver(schedule).observe(d.documentElement, { childList: true, subtree: true });
})();
