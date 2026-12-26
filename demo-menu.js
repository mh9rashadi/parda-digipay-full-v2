// Demo control menu — presenter tool, NOT part of the product design.
// Reset (clears only this demo's pd-*/parda* storage, never the shared github.io origin), per-page ?state= chips,
// and demo links (landing, DigiPay journeys map). Loaded on every page of the combined build.
(function () {
  if (document.documentElement.classList.contains('shot') || document.documentElement.classList.contains('mini')) return;
  var inScreens = /\/screens\/[^/]+$/.test(location.pathname);
  var inDp = /\/digipay\//.test(location.pathname);
  var file = location.pathname.split('/').pop() || 'index.html';
  var authHref = inDp ? (inScreens ? '../../screens/s-auth-01.html' : '../screens/s-auth-01.html')
                      : (inScreens ? 's-auth-01.html' : 'screens/s-auth-01.html');
  var journeysHref = inDp ? (inScreens ? '../journeys.html' : 'journeys.html')
                          : (inScreens ? '../digipay/journeys.html' : 'digipay/journeys.html');
  var homeHref = inScreens ? '../index.html' : 'index.html';

  var root = document.createElement('div');
  root.id = 'demo-menu';
  root.setAttribute('role', 'toolbar');
  root.setAttribute('aria-label', 'کنترل دمو (جزو طراحی نیست)');

  var handle = document.createElement('button');
  handle.className = 'dm-handle';
  handle.type = 'button';
  handle.innerHTML = '<b>کنترل دمو</b>';
  handle.addEventListener('click', function () { root.classList.add('dm-open'); });

  var panel = document.createElement('div');
  panel.className = 'dm-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'کنترل دمو');
  var h = document.createElement('h3'); h.textContent = 'کنترل دمو';
  var x = document.createElement('button'); x.className = 'dm-x'; x.type = 'button'; x.textContent = '×';
  x.setAttribute('aria-label', 'بستن');
  x.addEventListener('click', function () { root.classList.remove('dm-open'); });
  panel.appendChild(h); panel.appendChild(x);

  function btn(label, primary, fn) {
    var b = document.createElement('button');
    b.className = 'dm-btn' + (primary ? ' dm-primary' : '');
    b.type = 'button'; b.textContent = label; b.addEventListener('click', fn);
    panel.appendChild(b); return b;
  }
  function wipe() {
    try {
      [/^pd-/, /^parda/].forEach(function (re) {
        Object.keys(localStorage).filter(function (k) { return re.test(k); }).forEach(function (k) { localStorage.removeItem(k); });
        Object.keys(sessionStorage).filter(function (k) { return re.test(k); }).forEach(function (k) { sessionStorage.removeItem(k); });
      });
    } catch (e) { /* storage blocked: ignore */ }
  }
  btn('ریست کامل و شروع از ورود', true, function () { wipe(); location.href = authHref; });
  btn('شروع دمو از صفحهٔ ورود', false, function () { location.href = authHref; });

  // per-page states from [data-show] (skip loading: a skeleton that never resolves on its own)
  var seen = {};
  document.querySelectorAll('[data-show]').forEach(function (el) {
    (el.getAttribute('data-show') || '').split(/\s+/).forEach(function (v) { if (v && v !== 'loading') seen[v] = 1; });
  });
  var states = Object.keys(seen);
  if (states.length) {
    var sub = document.createElement('p'); sub.className = 'dm-sub';
    sub.textContent = 'حالت‌های همین صفحه (' + file + ')';
    var chips = document.createElement('div'); chips.className = 'dm-chips';
    states.sort().forEach(function (v) {
      var c = document.createElement('button'); c.type = 'button'; c.textContent = v;
      c.addEventListener('click', function () { location.href = file + '?state=' + encodeURIComponent(v); });
      chips.appendChild(c);
    });
    panel.appendChild(sub); panel.appendChild(chips);
  }

  var sub2 = document.createElement('p'); sub2.className = 'dm-sub'; sub2.textContent = 'لینک‌های دمو';
  panel.appendChild(sub2);
  [['لندینگ پردا', homeHref], ['نقشهٔ جرنی‌های دیجی‌پی', journeysHref]].forEach(function (pair) {
    var a = document.createElement('a'); a.className = 'dm-a'; a.href = pair[1]; a.textContent = pair[0];
    panel.appendChild(a);
  });
  var note = document.createElement('p'); note.className = 'dm-note';
  note.textContent = 'ابزار نمایش دمو؛ جزء طراحی محصول نیست.';
  panel.appendChild(note);

  root.appendChild(handle); root.appendChild(panel);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') root.classList.remove('dm-open'); });
  document.body.appendChild(root);
})();
