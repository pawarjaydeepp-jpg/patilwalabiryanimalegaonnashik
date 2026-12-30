/* ==========================================================================
   MENU — Signature Biryani Collection (Dynamic WhatsApp Ordering)
   Uses "Price on Request" — zero invented pricing or unverified claims.
   ========================================================================== */

(function () {
  'use strict';

  const h = React.createElement;

  window.PBW = window.PBW || {};
  window.PBW.Menu = function Menu() {
    const { brand, menuCategories, menuItems, Icon, WhatsAppIcon } = window.PBW;
    const [activeCategory, setActiveCategory] = React.useState('all');

    const visibleItems = React.useMemo(() => {
      if (activeCategory === 'all') return menuItems;
      return menuItems.filter((item) => item.category === activeCategory);
    }, [activeCategory, menuItems]);

    return h(
      'section',
      { id: 'menu', className: 'pbw-menu', 'aria-labelledby': 'menu-heading' },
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
            h('span', null, 'CURATED BIRYANI SHOWCASE'),
            h('span', { className: 'pbw-eyebrow__line' })
          ),
          h(
            'h2',
            { id: 'menu-heading', className: 'pbw-section-title' },
            'OUR SIGNATURE ',
            h('span', { className: 'pbw-gold-text' }, 'BIRYANI COLLECTION')
          ),
          h(
            'p',
            { className: 'pbw-section-sub' },
            'Every Bite Tells a Story of Flavour!'
          ),
          h(
            'p',
            { className: 'pbw-menu__note' },
            h(Icon, { name: 'info', size: 14 }),
            h(
              'span',
              null,
              'Sample menu showcase — tap any dish to confirm availability and current price on WhatsApp.'
            )
          )
        ),

        h(
          'div',
          {
            className: 'pbw-menu__filters pbw-reveal',
            role: 'tablist',
            'aria-label': 'Filter biryani categories',
          },
          menuCategories.map((cat) =>
            h(
              'button',
              {
                key: cat.id,
                type: 'button',
                role: 'tab',
                'aria-selected': activeCategory === cat.id,
                onClick: () => setActiveCategory(cat.id),
                className: `pbw-filter-pill ${activeCategory === cat.id ? 'is-active' : ''}`,
              },
              cat.label
            )
          )
        ),

        h(
          'div',
          { className: 'pbw-menu__grid' },
          visibleItems.map((item, idx) =>
            h(
              'article',
              {
                key: item.id,
                className: 'pbw-dish-card',
                style: { animationDelay: `${idx * 65}ms` },
              },
              h(
                'div',
                { className: 'pbw-dish-card__media' },
                h('img', {
                  src: item.image,
                  alt: item.alt,
                  className: `pbw-dish-card__img ${item.moodyTone ? 'is-moody' : ''}`,
                  style: item.imgPosition ? { objectPosition: item.imgPosition } : undefined,
                  loading: 'lazy',
                }),
                h('div', { className: 'pbw-dish-card__overlay', 'aria-hidden': 'true' }),
                h('span', { className: 'pbw-dish-card__badge' }, item.badge),
                h(
                  'span',
                  {
                    className: `pbw-dish-card__diet ${item.id === 'veg-biryani' ? 'is-veg' : 'is-nonveg'}`,
                    title: item.id === 'veg-biryani' ? 'Vegetarian' : 'Non-Vegetarian / Egg',
                    'aria-label': item.id === 'veg-biryani' ? 'Vegetarian' : 'Non-Vegetarian',
                  },
                  h('span', null)
                )
              ),
              h(
                'div',
                { className: 'pbw-dish-card__body' },
                h(
                  'div',
                  { className: 'pbw-dish-card__top' },
                  h('h3', { className: 'pbw-dish-card__title' }, item.name),
                  h('span', { className: 'pbw-dish-card__price' }, item.priceLabel)
                ),
                h('p', { className: 'pbw-dish-card__desc' }, item.description),
                h(
                  'div',
                  { className: 'pbw-dish-card__footer' },
                  h(
                    'a',
                    {
                      href: brand.buildDishWhatsAppUrl(item.name),
                      target: '_blank',
                      rel: 'noopener noreferrer',
                      className: 'pbw-btn pbw-btn--card',
                      'aria-label': `Order ${item.name} on WhatsApp`,
                    },
                    h(WhatsAppIcon, { size: 17 }),
                    h('span', null, 'WhatsApp Order Now'),
                    h(Icon, { name: 'arrow-up-right', size: 16, className: 'pbw-btn__arrow' })
                  )
                )
              )
            )
          )
        )
      )
    );
  };
})();
