/* ==========================================================================
   PRELOADER — Luxury Branded Loading Screen featuring Official Logo
   ========================================================================== */

(function () {
  'use strict';

  const h = React.createElement;

  window.PBW = window.PBW || {};
  window.PBW.Preloader = function Preloader({ visible }) {
    const { brand } = window.PBW;

    return h(
      'div',
      {
        className: `pbw-preloader ${visible ? 'is-visible' : 'is-hidden'}`,
        role: 'status',
        'aria-live': 'polite',
        'aria-hidden': !visible,
      },
      h(
        'div',
        { className: 'pbw-preloader__inner' },
        h(
          'div',
          { className: 'pbw-preloader__crest' },
          h('div', { className: 'pbw-preloader__ring', 'aria-hidden': 'true' }),
          h('div', { className: 'pbw-preloader__ring-glow', 'aria-hidden': 'true' }),
          h(
            'div',
            { className: 'pbw-preloader__logo-frame' },
            h('img', {
              src: brand.assets.logo,
              alt: 'Patil Biryani Wala Official Logo',
              className: 'pbw-preloader__logo',
              width: 118,
              height: 118,
            })
          )
        ),
        h('p', { className: 'pbw-preloader__brand' }, brand.name),
        h('p', { className: 'pbw-preloader__tagline' }, brand.taglinePrimary),
        h('div', { className: 'pbw-preloader__bar', 'aria-hidden': 'true' }, h('span', null))
      )
    );
  };
})();
