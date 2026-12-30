/* ==========================================================================
   FOUNDER — Meet Prem Patil (Real Uploaded Owner Photograph)
   ========================================================================== */

(function () {
  'use strict';

  const h = React.createElement;

  window.PBW = window.PBW || {};
  window.PBW.Founder = function Founder() {
    const { brand, Icon, WhatsAppIcon } = window.PBW;

    return h(
      'section',
      { id: 'about', className: 'pbw-founder', 'aria-labelledby': 'founder-heading' },
      h('div', { className: 'pbw-founder__pattern', 'aria-hidden': 'true' }),
      h(
        'div',
        { className: 'pbw-container pbw-founder__grid' },
        h(
          'div',
          { className: 'pbw-founder__visual pbw-reveal pbw-reveal-left' },
          h(
            'div',
            { className: 'pbw-portrait' },
            h('div', { className: 'pbw-portrait__backplate', 'aria-hidden': 'true' }),
            h('div', { className: 'pbw-portrait__frame-outer', 'aria-hidden': 'true' }),
            h(
              'figure',
              { className: 'pbw-portrait__figure' },
              h('img', {
                src: brand.assets.ownerPhoto,
                alt: 'Prem Patil — Founder of Patil Biryani Wala, Malegaon, Nashik',
                className: 'pbw-portrait__img',
                width: 415,
                height: 457,
                loading: 'lazy',
              }),
              h('div', { className: 'pbw-portrait__shade', 'aria-hidden': 'true' })
            ),
            h(
              'div',
              { className: 'pbw-portrait__plate' },
              h('span', { className: 'pbw-portrait__plate-kicker' }, 'FOUNDER'),
              h('span', { className: 'pbw-portrait__plate-name' }, brand.owner.toUpperCase())
            ),
            h(
              'div',
              { className: 'pbw-portrait__seal', 'aria-hidden': 'true' },
              h(Icon, { name: 'crown', size: 18 }),
              h('span', null, 'EST. MALEGAON')
            )
          )
        ),

        h(
          'div',
          { className: 'pbw-founder__content pbw-reveal pbw-reveal-right' },
          h(
            'div',
            { className: 'pbw-eyebrow' },
            h('span', { className: 'pbw-eyebrow__line' }),
            h('span', null, 'MEET THE FOUNDER')
          ),
          h(
            'h2',
            { id: 'founder-heading', className: 'pbw-section-title' },
            'THE MAN BEHIND',
            h('br', null),
            h('span', { className: 'pbw-gold-text' }, 'THE TASTE')
          ),

          h(
            'div',
            { className: 'pbw-founder__name-row' },
            h('span', { className: 'pbw-founder__name' }, brand.owner.toUpperCase()),
            h('span', { className: 'pbw-founder__role' }, 'Owner · Patil Biryani Wala')
          ),

          h(
            'blockquote',
            { className: 'pbw-founder__quote' },
            h('span', { className: 'pbw-founder__quote-mark', 'aria-hidden': 'true' }, '\u201C'),
            brand.founderMessage
          ),

          h(
            'div',
            { className: 'pbw-founder__signature-block' },
            h('span', { className: 'pbw-founder__signature' }, brand.founderSignature),
            h('span', { className: 'pbw-founder__sig-line', 'aria-hidden': 'true' })
          ),

          h(
            'div',
            { className: 'pbw-founder__meta' },
            h(
              'div',
              { className: 'pbw-founder__meta-item' },
              h(Icon, { name: 'map-pin', size: 16 }),
              h('span', null, brand.locationFull)
            ),
            h(
              'div',
              { className: 'pbw-founder__meta-item' },
              h(Icon, { name: 'sparkles', size: 16 }),
              h('span', null, brand.taglineSecondary)
            )
          ),

          h(
            'div',
            { className: 'pbw-founder__actions' },
            h(
              'a',
              {
                href: brand.buildWhatsAppUrl(
                  'Hello Prem Patil / Patil Biryani Wala! I would love to order biryani. Please share today\u2019s menu and prices.'
                ),
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'pbw-btn pbw-btn--gold',
              },
              h(WhatsAppIcon, { size: 18 }),
              h('span', null, 'ORDER ON WHATSAPP')
            ),
            h(
              'a',
              {
                href: brand.phoneHref,
                className: 'pbw-btn pbw-btn--outline',
              },
              h(Icon, { name: 'phone', size: 17 }),
              h('span', null, `CALL ${brand.phone}`)
            )
          )
        )
      )
    );
  };
})();
