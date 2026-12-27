/* Pay connection banner above the home chat box panda (owner decision 2026-12-27).
   - Pay connection notifications (DigiPay, TorobPay) are NOT shown in the panda bubble; they live here.
   - Sample 1 card WITHOUT a close (×) button: the seller cannot dismiss it; it clears only once connected.
   - Shown BOTH during the maze and after the maze finishes (every home state except loading).
   - One card at a time (DigiPay first, then TorobPay once DigiPay is connected) so the screen stays compact.
   Needs app.js (PD). Styles: ai/pay-banner.css. */
(function () {
  var ITEMS = [
    {
      id: 'digipay',
      label: 'اعلان دیجی‌پی',
      logo: '../live-stories/guides/marks/digipay.svg',
      logoAlt: 'لوگوی دیجی‌پی',
      title: 'دیجی‌پی هم اومده، قسطی بفروش',
      desc: 'خریدار در ۴ قسط می‌پردازد؛ پولت کامل می‌رسد.',
      cta: 'اتصال',
      href: 's-account-05.html'
    },
    {
      id: 'torob',
      label: 'اعلان ترب‌پی',
      logo: '../live-stories/guides/marks/torobpay.svg',
      logoAlt: 'لوگوی ترب‌پی',
      title: 'ترب‌پی هم اومده، قسطی بفروش',
      desc: 'خریدار در ۴ قسط می‌پردازد؛ پولت یکجا می‌رسد.',
      cta: 'اتصال',
      href: 's-account-05.html'
    }
  ];

  function connected(id) {
    return !!((PD.seller.get(id) || {}).st === 'connected');
  }

  function nextItem() {
    for (var i = 0; i < ITEMS.length; i++) {
      if (!connected(ITEMS[i].id)) return ITEMS[i];
    }
    return null;
  }

  function render() {
    var host = document.getElementById('pay-banner');
    if (!host || !window.PD || !PD.seller) return;
    var it = nextItem();
    if (!it) {
      host.innerHTML = '';
      host.removeAttribute('data-pay');
      return;
    }
    host.dataset.pay = it.id;
    host.innerHTML =
      '<section class="bnr bnr-card" data-pay-id="' + it.id + '" aria-label="' + it.label + '">' +
        '<span class="bnr-chip bnr-chip--' + it.id + '"><img class="bnr-logo" src="' + it.logo + '" alt="' + it.logoAlt + '" width="38" height="38"></span>' +
        '<div class="bnr-grow">' +
          '<p class="bnr-t">' + it.title + '</p>' +
          '<p class="bnr-d">' + it.desc + '</p>' +
        '</div>' +
        '<a class="bnr-cta" href="' + PD.from(it.href) + '">' + it.cta + '</a>' +
      '</section>';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
  addEventListener('pageshow', render);
  addEventListener('storage', function (e) { if (e.key === 'pd-seller') render(); });
  window.PDPayBanner = { render: render, next: nextItem };
})();
