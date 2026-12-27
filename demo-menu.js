// Demo control menu — presenter tool, NOT part of the product design.
// Full state list (owner 2026-12-27: «هر حالت رو یه دکمه کن»): every demo moment is a button that jumps
// straight to that state (right page + params). Plus full reset and demo links.
(function () {
  if (document.documentElement.classList.contains('shot') || document.documentElement.classList.contains('mini')) return;
  var inScreens = /\/screens\/[^/]+$/.test(location.pathname);
  var inDp = /\/digipay\//.test(location.pathname);
  var S = function (p) { return (inScreens ? '' : 'screens/') + p; };            // prototype screens
  var D = function (p) { return (inDp ? (inScreens ? '../' : '') : (inScreens ? '../digipay/' : 'digipay/')) + p; }; // demo folder
  var authHref = inDp ? (inScreens ? '../../screens/s-auth-01.html' : '../screens/s-auth-01.html')
                      : (inScreens ? 's-auth-01.html' : 'screens/s-auth-01.html');
  var journeysHref = inDp ? (inScreens ? '../journeys.html' : 'journeys.html')
                          : (inScreens ? '../digipay/journeys.html' : 'digipay/journeys.html');
  var homeHref = inScreens ? '../index.html' : 'index.html';

  // (label, href) — href already resolved by S()/D()
  var GROUPS = [
    ['ثبت‌نام فروشنده‌ی جدید', [
      ['ورود با شماره', S('s-auth-01.html')],
      ['کد تایید', S('s-auth-02.html?as=new')],
      ['قدم روش‌های پرداخت (ثبت‌نام)', S('s-account-05.html?src=signup')],
    ]],
    ['نوتیف پاندا', [
      ['خانه · حباب دیجی‌پی', S('s-home-01.html?reset=1&nb=digipay')],
    ]],
    ['اتصال دیجی‌پی', [
      ['روش‌های پرداخت (اصلی)', S('s-account-05.html')],
      ['معرفی دیجی‌پی', S('s-digipay-01.html?reset=1')],
      ['شیت «دیجی‌پی دارید؟»', S('s-digipay-01.html?reset=1&sheet=sheet-have')],
      ['بله، همین پیج', S('s-digipay-01.html?reset=1&state=yes')],
      ['دارم، برای سایتم', S('s-digipay-01.html?reset=1&state=web')],
      ['ندارم', S('s-digipay-01.html?reset=1&state=no')],
      ['منتظر تأیید', S('s-digipay-01.html?reset=1&state=pending')],
      ['متصل', S('s-digipay-01.html?reset=1&state=connected')],
      ['تأیید نشد', S('s-digipay-01.html?reset=1&state=refused')],
      ['خطا', S('s-digipay-01.html?reset=1&state=error')],
      ['خاموش کردن', S('s-digipay-01.html?reset=1&state=connected&sheet=sheet-off')],
    ]],
    ['پس از اتصال', [
      ['روش‌های پرداخت · متصل', S('s-account-05.html?state=digipay')],
      ['پرداخت خریدار', D('screens/checkout.html')],
    ]],
  ];

  var root = document.createElement('div');
  root.id = 'demo-menu';
  root.setAttribute('role', 'toolbar');
  root.setAttribute('aria-label', 'کنترل دمو (جزو طراحی نیست)');

  var handle = document.createElement('button');
  handle.className = 'dm-handle';
  handle.type = 'button';
  handle.innerHTML = '<b>حالت‌های دمو</b>';
  handle.addEventListener('click', function () { root.classList.add('dm-open'); });

  var panel = document.createElement('div');
  panel.className = 'dm-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'حالت‌های دمو');
  var h = document.createElement('h3'); h.textContent = 'حالت‌های دمو';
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

  GROUPS.forEach(function (g) {
    var sub = document.createElement('p'); sub.className = 'dm-sub'; sub.textContent = g[0];
    panel.appendChild(sub);
    g[1].forEach(function (it) {
      var b = document.createElement('button'); b.className = 'dm-btn'; b.type = 'button'; b.textContent = it[0];
      b.addEventListener('click', function () { location.href = it[1]; });
      panel.appendChild(b);
    });
  });

  var sub2 = document.createElement('p'); sub2.className = 'dm-sub'; sub2.textContent = 'لینک‌های دمو';
  panel.appendChild(sub2);
  [['لندینگ پردا', homeHref], ['نقشهٔ جرنی‌های دیجی‌پی', journeysHref]].forEach(function (pair) {
    var a = document.createElement('a'); a.className = 'dm-a'; a.href = pair[1]; a.textContent = pair[0];
    panel.appendChild(a);
  });
  var note = document.createElement('p'); note.className = 'dm-note';
  note.textContent = 'ابزار نمایش دمو؛ جزء طراحی محصول نیست. حالت‌ها دمو را همان‌جا تنظیم می‌کنند.';
  panel.appendChild(note);

  root.appendChild(handle); root.appendChild(panel);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') root.classList.remove('dm-open'); });
  document.body.appendChild(root);
})();
