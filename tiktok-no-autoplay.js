(function () {
  /* Instant Site embeds TikTok videos with autoplay=1. Switch it to autoplay=0 so videos start only on click. */
  function fix(f) {
    var s = f.getAttribute('srcdoc');
    if (s && s.indexOf('tiktok.com/player') > -1 && s.indexOf('autoplay=1') > -1) {
      f.setAttribute('srcdoc', s.replace(/autoplay=1/g, 'autoplay=0'));
    }
  }
  function scan(root) {
    if (root.tagName === 'IFRAME') fix(root);
    if (root.querySelectorAll) {
      var list = root.querySelectorAll('iframe[srcdoc]');
      for (var i = 0; list.length > i; i++) fix(list[i]);
    }
  }
  scan(document);
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      if (m.type === 'attributes') { fix(m.target); return; }
      m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); });
    });
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['srcdoc'] });
})();
