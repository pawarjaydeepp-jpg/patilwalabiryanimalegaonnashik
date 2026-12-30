/* ==========================================================================
   HERO — Cinematic Full-Screen Opening Experience
   ========================================================================== */

(function () {
  'use strict';

  const h = React.createElement;

  window.PBW = window.PBW || {};
  window.PBW.Hero = function Hero() {
    const { brand, Icon, WhatsAppIcon } = window.PBW;
    const bgRef = React.useRef(null);

    React.useEffect(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let rafId = null;
      const onScroll = () => {
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          const y = window.scrollY;
          if (bgRef.current && y < window.innerHeight * 1.4) {
            bgRef.current.style.transform = `translate3d(0, ${y * 0.16}px, 0) scale(${1.04 + y * 0.00012})`;
          }
          rafId = null;
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }, []);

    const scrollToMenu = (e) => {
      e.preventDefault();
      const target = document.getElementById('menu');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return h(
      'section',
      { id: 'home', className: 'pbw-hero', 'aria-label': 'Patil Biryani Wala Hero' },
      h(
        'div',
        { className: 'pbw-hero__media', 'aria-hidden': 'true' },
        h('img', {
          ref: bgRef,
          src: brand.assets.heroBiryani,
          alt: 'Royal Chicken Dum Biryani in hammered copper handi with saffron basmati rice and rising steam',
          className: 'pbw-hero__img',
          fetchpriority: 'high',
        }),
        h('div', { className: 'pbw-hero__vignette' }),
        h('div', { className: 'pbw-hero__glow' }),
        h(
          'div',
          { className: 'pbw-hero__steam' },
          h('span', { className: 'steam-wisp s1' }),
          h('span', { className: 'steam-wisp s2' }),
          h('span', { className: 'steam-wisp s3' })
        )
      ),

      h(
        'div',
        { className: 'pbw-container pbw-hero__container' },
        h(
          'div',
          { className: 'pbw-hero__content' },
          h(
            'div',
            { className: 'pbw-hero__brand-row pbw-enter pbw-enter-1' },
            h(
              'div',
              { className: 'pbw-hero__crest' },
              h('div', { className: 'pbw-hero__crest-ring', 'aria-hidden': 'true' }),
              h('img', {
                src: brand.assets.logo,
                alt: 'Official Patil Biryani Wala Logo',
                className: 'pbw-hero__logo',
                width: 112,
                height: 112,
              })
            ),
            h(
              'div',
              { className: 'pbw-hero__location-stack' },
              h(
                'p',
                { className: 'pbw-hero__location' },
                h(Icon, { name: 'map-pin', size: 14 }),
                h('span', null, 'MALEGAON, NASHIK')
              ),
              h('p', { className: 'pbw-hero__secondary' }, brand.name)
            )
          ),

          h(
            'h1',
            { className: 'pbw-hero__headline pbw-enter pbw-enter-2' },
            'THE ROYAL TASTE',
            h('br', null),
            'OF ',
            h('span', { className: 'pbw-gold-text' }, 'REAL BIRYANI')
          ),

          h(
            'p',
            { className: 'pbw-hero__desc pbw-enter pbw-enter-3' },
            brand.heroDescription
          ),

          h(
            'p',
            { className: 'pbw-hero__tagline pbw-enter pbw-enter-3' },
            `\u201C${brand.taglinePrimary}\u201D`
          ),

          h(
            'div',
            { className: 'pbw-hero__ctas pbw-enter pbw-enter-4' },
            h(
              'a',
              {
                href: brand.buildWhatsAppUrl(),
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'pbw-btn pbw-btn--gold pbw-btn--lg',
              },
              h(WhatsAppIcon, { size: 19 }),
              h('span', null, 'ORDER NOW')
            ),
            h(
              'a',
              {
                href: '#menu',
                onClick: scrollToMenu,
                className: 'pbw-btn pbw-btn--outline pbw-btn--lg',
              },
              h('span', null, 'EXPLORE OUR MENU'),
              h(Icon, { name: 'arrow-down-right', size: 18 })
            )
          ),

          h(
            'a',
            {
              href: '#delivery',
              className: 'pbw-hero__badge-inline pbw-enter pbw-enter-5',
              onClick: (e) => {
                e.preventDefault();
                const el = document.getElementById('delivery');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              },
            },
            h('span', { className: 'pbw-hero__badge-icon' }, h(Icon, { name: 'bike', size: 17 })),
            h(
              'span',
              { className: 'pbw-hero__badge-copy' },
              h('strong', null, brand.deliveryLabel),
              h('small', null, 'Fresh to your doorstep')
            )
          )
        ),

        /* Floating golden badge positioned artistically over lower-right of desktop hero */
        h(
          'a',
          {
            href: brand.buildWhatsAppUrl(),
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'pbw-hero__float-badge pbw-enter pbw-enter-5',
            'aria-label': 'Free Home Delivery — Order on WhatsApp',
          },
          h('span', { className: 'pbw-hero__float-pulse', 'aria-hidden': 'true' }),
          h('span', { className: 'pbw-hero__float-icon' }, h(Icon, { name: 'bike', size: 22 })),
          h(
            'span',
            { className: 'pbw-hero__float-text' },
            h('span', { className: 'pbw-hero__float-kicker' }, 'DOORSTEP SERVICE'),
            h('strong', null, brand.deliveryLabel)
          )
        )
      ),

      h(
        'a',
        {
          href: '#about',
          className: 'pbw-scroll-cue',
          'aria-label': 'Scroll down to meet the founder',
          onClick: (e) => {
            e.preventDefault();
            const el = document.getElementById('about');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          },
        },
        h('span', { className: 'pbw-scroll-cue__label' }, 'SCROLL'),
        h('span', { className: 'pbw-scroll-cue__mouse' }, h('span', null))
      )
    );
  };
})();
