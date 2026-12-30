/* ==========================================================================
   FOOTER — Luxury Dark Obsidian Footer with Gold Details
   No social media icons (none supplied by owner).
   ========================================================================== */

(function () {
  'use strict';

  const h = React.createElement;

  window.PBW = window.PBW || {};
  window.PBW.Footer = function Footer() {
    const { brand, navLinks, Icon, WhatsAppIcon } = window.PBW;
    const footerLinks = navLinks.filter((link) => link.footerLabel);

    const scrollToSection = (e, id) => {
      e.preventDefault();
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return h(
      'footer',
      { className: 'pbw-footer', role: 'contentinfo' },
      h('div', { className: 'pbw-footer__topline', 'aria-hidden': 'true' }),
      h(
        'div',
        { className: 'pbw-container' },
        h(
          'div',
          { className: 'pbw-footer__grid' },
          h(
            'div',
            { className: 'pbw-footer__brand' },
            h(
              'a',
              {
                href: '#home',
                onClick: (e) => scrollToSection(e, 'home'),
                className: 'pbw-footer__logo-link',
                'aria-label': 'Back to top — Patil Biryani Wala',
              },
              h(
                'span',
                { className: 'pbw-footer__logo-frame' },
                h('img', {
                  src: brand.assets.logo,
                  alt: 'Patil Biryani Wala Official Logo',
                  className: 'pbw-footer__logo',
                  width: 88,
                  height: 88,
                  loading: 'lazy',
                })
              )
            ),
            h('p', { className: 'pbw-footer__name' }, brand.name),
            h('p', { className: 'pbw-footer__tagline' }, `\u201C${brand.taglineSecondary}\u201D`)
          ),

          h(
            'div',
            { className: 'pbw-footer__col' },
            h('h3', { className: 'pbw-footer__heading' }, 'Quick Links'),
            h(
              'nav',
              { className: 'pbw-footer__nav', 'aria-label': 'Footer quick links' },
              footerLinks.map((link) =>
                h(
                  'a',
                  {
                    key: link.id,
                    href: `#${link.id}`,
                    onClick: (e) => scrollToSection(e, link.id),
                    className: 'pbw-footer__link',
                  },
                  link.footerLabel
                )
              )
            )
          ),

          h(
            'div',
            { className: 'pbw-footer__col' },
            h('h3', { className: 'pbw-footer__heading' }, 'Contact & Delivery'),
            h(
              'ul',
              { className: 'pbw-footer__info' },
              h(
                'li',
                null,
                h(Icon, { name: 'map-pin', size: 16 }),
                h('span', null, `${brand.locationState}.`)
              ),
              h(
                'li',
                null,
                h(Icon, { name: 'phone', size: 16 }),
                h('a', { href: brand.phoneHref }, `Phone: ${brand.phone}`)
              ),
              h(
                'li',
                null,
                h(WhatsAppIcon, { size: 16 }),
                h(
                  'a',
                  {
                    href: brand.buildWhatsAppUrl(),
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  },
                  `WhatsApp: ${brand.whatsapp}`
                )
              ),
              h(
                'li',
                { className: 'is-gold' },
                h(Icon, { name: 'bike', size: 16 }),
                h('span', null, brand.deliveryLabel)
              )
            )
          )
        ),

        h(
          'div',
          { className: 'pbw-footer__bottom' },
          h('p', null, '\u00A9 2026 Patil Biryani Wala. All Rights Reserved.'),
          h(
            'a',
            {
              href: brand.mapsUrl,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'pbw-footer__maps',
            },
            h(Icon, { name: 'navigation', size: 14 }),
            h('span', null, 'Get Directions in Google Maps')
          )
        )
      )
    );
  };
})();
