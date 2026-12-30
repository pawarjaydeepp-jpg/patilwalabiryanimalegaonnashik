/* ==========================================================================
   WHY CHOOSE US — 4 Editorial Feature Pillars (Zero Fake Stats/Ratings)
   ========================================================================== */

(function () {
  'use strict';

  const h = React.createElement;

  window.PBW = window.PBW || {};
  window.PBW.WhyChooseUs = function WhyChooseUs() {
    const { whyChooseItems, Icon } = window.PBW;

    return h(
      'section',
      { id: 'why-us', className: 'pbw-why', 'aria-labelledby': 'why-heading' },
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
            h('span', null, 'THE PATIL PROMISE'),
            h('span', { className: 'pbw-eyebrow__line' })
          ),
          h(
            'h2',
            { id: 'why-heading', className: 'pbw-section-title' },
            'WHY FOOD LOVERS ',
            h('span', { className: 'pbw-gold-text' }, 'CHOOSE US')
          ),
          h(
            'p',
            { className: 'pbw-section-sub' },
            'Honest ingredients, aromatic craft, and warm Malegaon hospitality in every serving.'
          )
        ),

        h(
          'div',
          { className: 'pbw-why__grid' },
          whyChooseItems.map((item, idx) =>
            h(
              'article',
              {
                key: item.number,
                className: 'pbw-why-card pbw-reveal',
                style: { transitionDelay: `${idx * 80}ms` },
              },
              h(
                'div',
                { className: 'pbw-why-card__head' },
                h(
                  'div',
                  { className: 'pbw-why-card__icon' },
                  h(Icon, { name: item.icon, size: 24, strokeWidth: 1.8 })
                ),
                h('span', { className: 'pbw-why-card__num' }, item.number)
              ),
              h('h3', { className: 'pbw-why-card__title' }, item.title),
              h('p', { className: 'pbw-why-card__desc' }, item.description),
              h('div', { className: 'pbw-why-card__accent', 'aria-hidden': 'true' })
            )
          )
        )
      )
    );
  };
})();
