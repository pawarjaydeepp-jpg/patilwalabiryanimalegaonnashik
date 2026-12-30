/* ==========================================================================
   CONTACT — Business Details, 3 Primary CTAs & Clickable Google Maps Card
   ========================================================================== */

(function () {
  'use strict';

  const h = React.createElement;

  window.PBW = window.PBW || {};
  window.PBW.Contact = function Contact() {
    const { brand, Icon, WhatsAppIcon } = window.PBW;

    const details = [
      { icon: 'user', label: 'Owner', value: brand.owner },
      { icon: 'map-pin', label: 'Location', value: brand.locationFull },
      { icon: 'phone', label: 'Phone', value: brand.phone, href: brand.phoneHref },
      {
        icon: 'message-circle',
        label: 'WhatsApp',
        value: brand.whatsapp,
        href: brand.buildWhatsAppUrl(),
        external: true,
      },
      { icon: 'bike', label: 'Delivery', value: brand.deliveryLabel, highlight: true },
    ];

    return h(
      'section',
      { id: 'contact', className: 'pbw-contact', 'aria-labelledby': 'contact-heading' },
      h(
        'div',
        { className: 'pbw-container' },
        h(
          'div',
          { className: 'pbw-section-head pbw-reveal' },
          h(
            'div',
            { className: 'pbw-eyebrow pbw-eyebrow--center' },
            h('span', { className: 'pbw-eyebrow__line' }),
            h('span', null, 'GET IN TOUCH'),
            h('span', { className: 'pbw-eyebrow__line' })
          ),
          h(
            'h2',
            { id: 'contact-heading', className: 'pbw-section-title' },
            'LET\u2019S MAKE YOUR ',
            h('span', { className: 'pbw-gold-text' }, 'DAY DELICIOUS!')
          ),
          h(
            'p',
            { className: 'pbw-section-sub' },
            'Call directly, message on WhatsApp to order, or open our location in Google Maps.'
          )
        ),

        h(
          'div',
          { className: 'pbw-contact__grid' },
          h(
            'div',
            { className: 'pbw-contact__card pbw-reveal pbw-reveal-left' },
            h(
              'div',
              { className: 'pbw-contact__brand-head' },
              h('h3', { className: 'pbw-contact__brand-name' }, brand.name),
              h('p', { className: 'pbw-contact__brand-tag' }, `\u201C${brand.taglinePrimary}\u201D`)
            ),

            h(
              'dl',
              { className: 'pbw-contact__list' },
              details.map((row) =>
                h(
                  'div',
                  {
                    key: row.label,
                    className: `pbw-contact__row ${row.highlight ? 'is-highlight' : ''}`,
                  },
                  h(
                    'dt',
                    { className: 'pbw-contact__dt' },
                    h('span', { className: 'pbw-contact__row-icon' }, h(Icon, { name: row.icon, size: 17 })),
                    h('span', null, row.label)
                  ),
                  h(
                    'dd',
                    { className: 'pbw-contact__dd' },
                    row.href
                      ? h(
                          'a',
                          {
                            href: row.href,
                            target: row.external ? '_blank' : undefined,
                            rel: row.external ? 'noopener noreferrer' : undefined,
                          },
                          row.value
                        )
                      : row.value
                  )
                )
              )
            ),

            h(
              'div',
              { className: 'pbw-contact__actions' },
              h(
                'a',
                {
                  href: brand.phoneHref,
                  className: 'pbw-btn pbw-btn--emerald',
                },
                h(Icon, { name: 'phone', size: 18 }),
                h('span', null, 'CALL NOW')
              ),
              h(
                'a',
                {
                  href: brand.buildWhatsAppUrl(),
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
                  href: brand.mapsUrl,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                  className: 'pbw-btn pbw-btn--outline pbw-btn--span',
                },
                h(Icon, { name: 'navigation', size: 17 }),
                h('span', null, 'GET DIRECTIONS'),
                h(Icon, { name: 'external-link', size: 15 })
              )
            )
          ),

          /* Interactive luxury clickable map preview linking directly to supplied Google Maps URL */
          h(
            'a',
            {
              href: brand.mapsUrl,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'pbw-map-card pbw-reveal pbw-reveal-right',
              'aria-label': 'Open Patil Biryani Wala location in Google Maps',
            },
            h('div', { className: 'pbw-map-card__canvas', 'aria-hidden': 'true' },
              h(
                'svg',
                { viewBox: '0 0 600 460', className: 'pbw-map-card__svg', preserveAspectRatio: 'xMidYMid slice' },
                h('defs', null,
                  h('radialGradient', { id: 'mapGlow', cx: '50%', cy: '46%', r: '55%' },
                    h('stop', { offset: '0%', stopColor: '#1F543E', stopOpacity: '0.85' }),
                    h('stop', { offset: '55%', stopColor: '#153B2B', stopOpacity: '0.6' }),
                    h('stop', { offset: '100%', stopColor: '#0A0A08', stopOpacity: '1' })
                  )
                ),
                h('rect', { width: '600', height: '460', fill: 'url(#mapGlow)' }),
                /* Stylized cartographic grid & arterial lines */
                h('g', { stroke: 'rgba(217,164,65,0.12)', strokeWidth: '1', fill: 'none' },
                  h('path', { d: 'M0 70 H600 M0 140 H600 M0 210 H600 M0 280 H600 M0 350 H600 M0 420 H600' }),
                  h('path', { d: 'M75 0 V460 M150 0 V460 M225 0 V460 M300 0 V460 M375 0 V460 M450 0 V460 M525 0 V460' })
                ),
                h('g', { stroke: 'rgba(217,164,65,0.28)', strokeWidth: '2.2', fill: 'none' },
                  h('path', { d: 'M-20 340 Q140 280 280 220 T620 120' }),
                  h('path', { d: 'M90 -10 Q210 170 300 212 T520 470' })
                ),
                h('g', { stroke: 'rgba(255,244,223,0.14)', strokeWidth: '1.2', fill: 'none' },
                  h('path', { d: 'M40 160 C160 190 220 270 360 310 C450 335 530 300 610 260' }),
                  h('path', { d: 'M180 465 C220 360 280 290 305 212 C330 140 420 75 495 -10' }),
                  h('circle', { cx: '300', cy: '212', r: '78', strokeDasharray: '5 6' }),
                  h('circle', { cx: '300', cy: '212', r: '128', strokeDasharray: '3 9', opacity: '0.6' })
                )
              )
            ),
            h(
              'div',
              { className: 'pbw-map-card__pin' },
              h('span', { className: 'pbw-map-card__pulse', 'aria-hidden': 'true' }),
              h('span', { className: 'pbw-map-card__pin-core' }, h(Icon, { name: 'map-pin', size: 26 }))
            ),
            h(
              'div',
              { className: 'pbw-map-card__overlay' },
              h(
                'div',
                { className: 'pbw-map-card__info' },
                h('span', { className: 'pbw-map-card__kicker' }, 'GOOGLE MAPS LOCATION'),
                h('strong', { className: 'pbw-map-card__title' }, brand.name),
                h('span', { className: 'pbw-map-card__addr' }, brand.locationFull)
              ),
              h(
                'span',
                { className: 'pbw-map-card__cta' },
                h('span', null, 'Open Map'),
                h(Icon, { name: 'arrow-up-right', size: 17 })
              )
            )
          )
        )
      )
    );
  };
})();
