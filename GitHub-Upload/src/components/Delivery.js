/* ==========================================================================
   DELIVERY — Monumental Free Home Delivery Promotion Banner
   Zero unconfirmed delivery times or coverage radius promises.
   ========================================================================== */

(function () {
  'use strict';

  const h = React.createElement;

  window.PBW = window.PBW || {};
  window.PBW.Delivery = function Delivery() {
    const { brand, Icon, WhatsAppIcon } = window.PBW;

    return h(
      'section',
      { id: 'delivery', className: 'pbw-delivery', 'aria-labelledby': 'delivery-heading' },
      h('div', { className: 'pbw-delivery__glow', 'aria-hidden': 'true' }),
      h(
        'div',
        { className: 'pbw-container pbw-delivery__grid' },
        h(
          'div',
          { className: 'pbw-delivery__content pbw-reveal pbw-reveal-left' },
          h(
            'div',
            { className: 'pbw-eyebrow' },
            h('span', { className: 'pbw-eyebrow__line' }),
            h('span', null, 'DIRECT TO YOUR DOORSTEP')
          ),
          h(
            'p',
            { id: 'delivery-heading', className: 'pbw-delivery__headline' },
            'HUNGER CAN\u2019T WAIT.',
            h('br', null),
            'WE DELIVER!'
          ),
          h('div', { className: 'pbw-delivery__hero-type' }, 'FREE HOME', h('br', null), 'DELIVERY'),
          h(
            'p',
            { className: 'pbw-delivery__desc' },
            'Your favourite biryani, delivered fresh to your doorstep!'
          ),
          h(
            'div',
            { className: 'pbw-delivery__points' },
            h(
              'span',
              { className: 'pbw-delivery__chip' },
              h(Icon, { name: 'check-circle-2', size: 15 }),
              h('span', null, 'Direct WhatsApp Ordering')
            ),
            h(
              'span',
              { className: 'pbw-delivery__chip' },
              h(Icon, { name: 'map-pin', size: 15 }),
              h('span', null, brand.locationShort)
            )
          ),
          h(
            'div',
            { className: 'pbw-delivery__cta-row' },
            h(
              'a',
              {
                href: brand.buildWhatsAppUrl(
                  'Hello Patil Biryani Wala! I would like to order biryani with Free Home Delivery. Please share available menu and prices.'
                ),
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'pbw-btn pbw-btn--gold pbw-btn--lg',
              },
              h(WhatsAppIcon, { size: 19 }),
              h('span', null, 'ORDER YOUR BIRYANI NOW')
            ),
            h(
              'a',
              {
                href: brand.phoneHref,
                className: 'pbw-delivery__call',
              },
              h(Icon, { name: 'phone-call', size: 17 }),
              h('span', null, brand.phone)
            )
          )
        ),

        h(
          'div',
          { className: 'pbw-delivery__visual pbw-reveal pbw-reveal-right' },
          h(
            'div',
            { className: 'pbw-delivery__stage' },
            h('div', { className: 'pbw-delivery__ring', 'aria-hidden': 'true' }),
            h('img', {
              src: brand.assets.deliveryFeature,
              alt: 'Freshly prepared hot biryani ready for free home delivery in Malegaon, Nashik',
              className: 'pbw-delivery__img',
              loading: 'lazy',
            }),
            h(
              'div',
              { className: 'pbw-delivery__float-card' },
              h('span', { className: 'pbw-delivery__float-icon' }, h(Icon, { name: 'bike', size: 22 })),
              h(
                'div',
                null,
                h('strong', null, 'FREE DELIVERY'),
                h('span', null, 'Order via WhatsApp')
              )
            )
          )
        )
      )
    );
  };
})();
