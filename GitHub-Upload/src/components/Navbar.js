/* ==========================================================================
   NAVBAR — Sticky Luxury Navigation Bar + Responsive Mobile Drawer
   ========================================================================== */

(function () {
  'use strict';

  const h = React.createElement;

  window.PBW = window.PBW || {};
  window.PBW.Navbar = function Navbar({ activeSection, scrolled, scrollProgress }) {
    const { brand, navLinks, Icon, WhatsAppIcon } = window.PBW;
    const [menuOpen, setMenuOpen] = React.useState(false);

    React.useEffect(() => {
      document.body.style.overflow = menuOpen ? 'hidden' : '';
      return () => {
        document.body.style.overflow = '';
      };
    }, [menuOpen]);

    React.useEffect(() => {
      const onKey = (e) => {
        if (e.key === 'Escape') setMenuOpen(false);
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, []);

    const handleNavClick = (e, id) => {
      e.preventDefault();
      setMenuOpen(false);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    return h(
      React.Fragment,
      null,
      h(
        'header',
        {
          className: `pbw-nav ${scrolled ? 'is-scrolled' : ''}`,
          role: 'banner',
        },
        h('div', {
          className: 'pbw-nav__progress',
          'aria-hidden': 'true',
          style: { transform: `scaleX(${scrollProgress})` },
        }),
        h(
          'div',
          { className: 'pbw-container pbw-nav__inner' },
          h(
            'a',
            {
              href: '#home',
              className: 'pbw-nav__brand',
              onClick: (e) => handleNavClick(e, 'home'),
              'aria-label': 'Patil Biryani Wala — Home',
            },
            h(
              'span',
              { className: 'pbw-nav__logo-wrap' },
              h('img', {
                src: brand.assets.logo,
                alt: 'Patil Biryani Wala Official Logo',
                className: 'pbw-nav__logo',
                width: 48,
                height: 48,
              })
            ),
            h(
              'span',
              { className: 'pbw-nav__wordmark' },
              h('span', { className: 'pbw-nav__title' }, 'PATIL'),
              h('span', { className: 'pbw-nav__sub' }, 'BIRYANI WALA')
            )
          ),
          h(
            'nav',
            { className: 'pbw-nav__links', 'aria-label': 'Primary Navigation' },
            navLinks.map((link) =>
              h(
                'a',
                {
                  key: link.id,
                  href: `#${link.id}`,
                  onClick: (e) => handleNavClick(e, link.id),
                  className: `pbw-nav__link ${activeSection === link.id ? 'is-active' : ''}`,
                },
                link.label
              )
            )
          ),
          h(
            'div',
            { className: 'pbw-nav__actions' },
            h(
              'a',
              {
                href: brand.buildWhatsAppUrl(),
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'pbw-btn pbw-btn--gold pbw-btn--nav',
              },
              h(WhatsAppIcon, { size: 17 }),
              h('span', null, 'ORDER ON WHATSAPP')
            ),
            h(
              'button',
              {
                type: 'button',
                className: `pbw-nav__toggle ${menuOpen ? 'is-open' : ''}`,
                onClick: () => setMenuOpen((prev) => !prev),
                'aria-label': menuOpen ? 'Close navigation menu' : 'Open navigation menu',
                'aria-expanded': menuOpen,
                'aria-controls': 'pbw-mobile-drawer',
              },
              h('span', null),
              h('span', null),
              h('span', null)
            )
          )
        )
      ),
      h(
        'div',
        {
          id: 'pbw-mobile-drawer',
          className: `pbw-drawer ${menuOpen ? 'is-open' : ''}`,
          'aria-hidden': !menuOpen,
        },
        h('div', {
          className: 'pbw-drawer__backdrop',
          onClick: () => setMenuOpen(false),
        }),
        h(
          'div',
          { className: 'pbw-drawer__panel', role: 'dialog', 'aria-label': 'Mobile Navigation' },
          h(
            'div',
            { className: 'pbw-drawer__header' },
            h(
              'div',
              { className: 'pbw-drawer__brand' },
              h('img', {
                src: brand.assets.logo,
                alt: 'Patil Biryani Wala Official Logo',
                className: 'pbw-drawer__logo',
                width: 46,
                height: 46,
              }),
              h(
                'div',
                null,
                h('div', { className: 'pbw-drawer__name' }, brand.name),
                h('div', { className: 'pbw-drawer__loc' }, brand.locationShort)
              )
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'pbw-drawer__close',
                onClick: () => setMenuOpen(false),
                'aria-label': 'Close menu',
              },
              h(Icon, { name: 'x', size: 22 })
            )
          ),
          h(
            'nav',
            { className: 'pbw-drawer__links', 'aria-label': 'Mobile Links' },
            navLinks.map((link, idx) =>
              h(
                'a',
                {
                  key: link.id,
                  href: `#${link.id}`,
                  onClick: (e) => handleNavClick(e, link.id),
                  className: `pbw-drawer__link ${activeSection === link.id ? 'is-active' : ''}`,
                  style: { transitionDelay: `${menuOpen ? idx * 45 : 0}ms` },
                },
                h('span', { className: 'pbw-drawer__idx' }, `0${idx + 1}`),
                h('span', null, link.label),
                h(Icon, { name: 'arrow-up-right', size: 17 })
              )
            )
          ),
          h(
            'div',
            { className: 'pbw-drawer__footer' },
            h(
              'a',
              {
                href: brand.buildWhatsAppUrl(),
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'pbw-btn pbw-btn--gold pbw-btn--full',
                onClick: () => setMenuOpen(false),
              },
              h(WhatsAppIcon, { size: 18 }),
              h('span', null, 'ORDER ON WHATSAPP')
            ),
            h(
              'a',
              {
                href: brand.phoneHref,
                className: 'pbw-btn pbw-btn--outline pbw-btn--full',
              },
              h(Icon, { name: 'phone', size: 17 }),
              h('span', null, `CALL ${brand.phone}`)
            ),
            h(
              'p',
              { className: 'pbw-drawer__delivery' },
              h(Icon, { name: 'bike', size: 15 }),
              h('span', null, brand.deliveryLabel)
            )
          )
        )
      )
    );
  };
})();
