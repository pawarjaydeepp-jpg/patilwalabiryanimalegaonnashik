/* ==========================================================================
   GALLERY — Editorial Visual Experience + Interactive Lightbox
   ========================================================================== */

(function () {
  'use strict';

  const h = React.createElement;

  window.PBW = window.PBW || {};
  window.PBW.Gallery = function Gallery() {
    const { brand, galleryItems, Icon, WhatsAppIcon } = window.PBW;
    const [activeIndex, setActiveIndex] = React.useState(null);

    const openLightbox = (idx) => setActiveIndex(idx);
    const closeLightbox = () => setActiveIndex(null);
    const showPrev = () =>
      setActiveIndex((prev) => (prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length));
    const showNext = () =>
      setActiveIndex((prev) => (prev === null ? null : (prev + 1) % galleryItems.length));

    React.useEffect(() => {
      if (activeIndex === null) return undefined;
      document.body.style.overflow = 'hidden';
      const onKey = (e) => {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
      };
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKey);
      };
    }, [activeIndex]);

    const current = activeIndex !== null ? galleryItems[activeIndex] : null;

    return h(
      'section',
      { id: 'gallery', className: 'pbw-gallery', 'aria-labelledby': 'gallery-heading' },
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
            h('span', null, 'VISUAL EXPERIENCE'),
            h('span', { className: 'pbw-eyebrow__line' })
          ),
          h(
            'h2',
            { id: 'gallery-heading', className: 'pbw-section-title' },
            'A FEAST FOR ',
            h('span', { className: 'pbw-gold-text' }, 'YOUR EYES')
          ),
          h(
            'p',
            { className: 'pbw-section-sub' },
            'Steaming handis, glistening saffron grains, and timeless royal Indian presentation.'
          )
        ),

        h(
          'div',
          { className: 'pbw-gallery__grid' },
          galleryItems.map((item, idx) =>
            h(
              'button',
              {
                key: item.id,
                type: 'button',
                className: `pbw-gallery__item pbw-gallery__item--${item.layout} pbw-reveal`,
                style: { transitionDelay: `${idx * 60}ms` },
                onClick: () => openLightbox(idx),
                'aria-label': `View image: ${item.title}`,
              },
              h('img', {
                src: item.image,
                alt: item.alt,
                className: 'pbw-gallery__img',
                style: item.imgPosition ? { objectPosition: item.imgPosition } : undefined,
                loading: 'lazy',
              }),
              h(
                'span',
                { className: 'pbw-gallery__caption' },
                h('strong', null, item.title),
                h('small', null, item.caption),
                h(
                  'span',
                  { className: 'pbw-gallery__zoom', 'aria-hidden': 'true' },
                  h(Icon, { name: 'expand', size: 15 })
                )
              )
            )
          )
        )
      ),

      current &&
        h(
          'div',
          {
            className: 'pbw-lightbox',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': current.title,
            onClick: closeLightbox,
          },
          h(
            'div',
            { className: 'pbw-lightbox__content', onClick: (e) => e.stopPropagation() },
            h(
              'button',
              {
                type: 'button',
                className: 'pbw-lightbox__close',
                onClick: closeLightbox,
                'aria-label': 'Close gallery preview',
              },
              h(Icon, { name: 'x', size: 22 })
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'pbw-lightbox__nav pbw-lightbox__nav--prev',
                onClick: showPrev,
                'aria-label': 'Previous image',
              },
              h(Icon, { name: 'chevron-left', size: 24 })
            ),
            h(
              'figure',
              { className: 'pbw-lightbox__figure' },
              h('img', { src: current.image, alt: current.alt, className: 'pbw-lightbox__img' }),
              h(
                'figcaption',
                { className: 'pbw-lightbox__bar' },
                h(
                  'div',
                  null,
                  h('strong', null, current.title),
                  h('span', null, current.caption)
                ),
                h(
                  'a',
                  {
                    href: brand.buildWhatsAppUrl(),
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'pbw-btn pbw-btn--gold pbw-btn--sm',
                  },
                  h(WhatsAppIcon, { size: 16 }),
                  h('span', null, 'Order Now')
                )
              )
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'pbw-lightbox__nav pbw-lightbox__nav--next',
                onClick: showNext,
                'aria-label': 'Next image',
              },
              h(Icon, { name: 'chevron-right', size: 24 })
            )
          )
        )
    );
  };
})();
