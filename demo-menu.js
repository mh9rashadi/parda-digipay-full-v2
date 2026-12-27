// Demo control menu — presenter tool, NOT part of the product design.
// Owner 2026-12-27: ONLY the four journey states from the DigiPay meeting (existing/new seller × has/hasn't DigiPay)
// as buttons that jump to that journey's start, plus one reset. Nothing else.
(function () {
  if (document.documentElement.classList.contains('shot') || document.documentElement.classList.contains('mini')) return;
  var inScreens = /\/screens\/[^/]+$/.test(location.pathname);
  var inDp = /\/digipay\//.test(location.pathname);
  var S = function (p) { return (inScreens ? '' : 'screens/') + p; };
  var authHref = inDp ? (inScreens ? '../../screens/s-auth-01.html' : '../screens/s-auth-01.html')
                      : (inScreens ? 's-auth-01.html' : 'screens/s-auth-01.html');

  var root = document.createElement('div');
  root.id = 'demo-menu';
  root.setAttribute('role', 'toolbar');
  root.setAttribute('aria-label', 'کنترل دمو (جزو طراحی نیست)');

  var handle = document.createElement('button');
  handle.className = 'dm-handle';
  handle.type = 'button';
  handle.innerHTML = '<b>جرنی‌های دمو</b>';
  handle.addEventListener('click', function () { root.classList.add('dm-open'); });

  var panel = document.createElement('div');
  panel.className = 'dm-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'جرنی‌های دمو');
  var h = document.createElement('h3'); h.textContent = 'چهار جرنی دیجی‌پی';
  var x = document.createElement('button'); x.className = 'dm-x'; x.type = 'button'; x.textContent = '×';
  x.setAttribute('aria-label', 'بستن');
  x.addEventListener('click', function () { root.classList.remove('dm-open'); });
  panel.appendChild(h); panel.appendChild(x);

  function wipe() {
    try {
      [/^pd-/, /^parda/].forEach(function (re) {
        Object.keys(localStorage).filter(function (k) { return re.test(k); }).forEach(function (k) { localStorage.removeItem(k); });
        Object.keys(sessionStorage).filter(function (k) { return re.test(k); }).forEach(function (k) { sessionStorage.removeItem(k); });
      });
    } catch (e) { /* storage blocked: ignore */ }
  }
  function btn(label, primary, href, wipeFirst) {
    var b = document.createElement('button');
    b.className = 'dm-btn' + (primary ? ' dm-primary' : '');
    b.type = 'button'; b.textContent = label;
    b.addEventListener('click', function () { if (wipeFirst) wipe(); location.href = href; });
    panel.appendChild(b); return b;
  }

  // the four states from the meeting (2×2): each jumps to its journey's start, storage clean
  btn('ریست کامل و شروع از ورود', true, authHref, true);
  btn('۱ · فروشنده‌ی فعلی + دیجی‌پی دارد', false, S('s-home-01.html?reset=1&nb=digipay'));
  btn('۲ · فروشنده‌ی فعلی + دیجی‌پی ندارد', false, S('s-home-01.html?reset=1&nb=digipay'));
  btn('۳ · فروشنده‌ی جدید + دیجی‌پی دارد', false, S('s-auth-01.html?reset=1'));
  btn('۴ · فروشنده‌ی جدید + دیجی‌پی ندارد', false, S('s-auth-01.html?reset=1'));

  var note = document.createElement('p'); note.className = 'dm-note';
  note.textContent = 'فعلی‌ها از خانه با نوتیف پاندا شروع می‌شوند؛ جدیدها از ورود با OTP. تفاوت دارد/ندارد در جواب شیت «دیجی‌پی دارید؟» نشان داده می‌شود.';
  panel.appendChild(note);

  root.appendChild(handle); root.appendChild(panel);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') root.classList.remove('dm-open'); });
  document.body.appendChild(root);
})();
