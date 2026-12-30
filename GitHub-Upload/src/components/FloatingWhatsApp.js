/* ==========================================================================
   FLOATING WHATSAPP — Always-Accessible Direct Ordering Button
   ========================================================================== */

(function () {
  'use strict';

  const h = React.createElement;

  window.PBW = window.PBW || {};
  window.PBW.FloatingWhatsApp = function FloatingWhatsApp() {
    const { brand, WhatsAppIcon } = window.PBW;

    return h(
      'a',
      {
        href: brand.buildWhatsAppUrl(),
        target: '_blank',
        rel: 'noopener noreferrer',
        className: 'pbw-float-wa',
        'aria-label': 'Order Patil Biryani Wala on WhatsApp',
      },
      h('span', { className: 'pbw-float-wa__pulse', 'aria-hidden': 'true' }),
      h('span', { className: 'pbw-float-wa__label' }, 'Order on WhatsApp'),
      h('span', { className: 'pbw-float-wa__circle' }, h(WhatsAppIcon, { size: 28 }))
    );
  };
})();
