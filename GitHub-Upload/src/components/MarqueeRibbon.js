/* ==========================================================================
   MARQUEE RIBBON — Subtle Royal Dark Green & Gold Brand Strip
   ========================================================================== */

(function () {
  'use strict';

  const h = React.createElement;

  window.PBW = window.PBW || {};
  window.PBW.MarqueeRibbon = function MarqueeRibbon() {
    const { brand } = window.PBW;
    const phrases = [
      brand.taglinePrimary,
      brand.name,
      brand.deliveryLabel,
      brand.taglineSecondary,
      brand.locationShort.toUpperCase(),
    ];

    const renderTrack = (keyPrefix) =>
      h(
        'div',
        { className: 'pbw-marquee__track', 'aria-hidden': keyPrefix === 'b' ? 'true' : undefined },
        phrases.map((text, idx) =>
          h(
            'span',
            { className: 'pbw-marquee__item', key: `${keyPrefix}-${idx}` },
            h('span', { className: 'pbw-marquee__diamond', 'aria-hidden': 'true' }),
            h('span', null, text)
          )
        )
      );

    return h(
      'div',
      { className: 'pbw-marquee', role: 'region', 'aria-label': 'Brand highlights' },
      h('div', { className: 'pbw-marquee__inner' }, renderTrack('a'), renderTrack('b'))
    );
  };
})();
