/* ==========================================================================
   ICON COMPONENT — Lucide Icons + Authentic WhatsApp Vector Mark
   ========================================================================== */

(function () {
  'use strict';

  const h = React.createElement;

  const LucideIcon = function ({ name, size = 20, strokeWidth = 1.9, className = '', style }) {
    const ref = React.useRef(null);

    React.useEffect(() => {
      if (!ref.current || !window.lucide || !window.lucide.icons) return;
      const key = name
        .split('-')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join('');
      const iconDef = window.lucide.icons[key];
      if (!iconDef) return;

      const svgEl = window.lucide.createElement(iconDef, {
        width: size,
        height: size,
        'stroke-width': strokeWidth,
        class: className ? `pbw-icon ${className}` : 'pbw-icon',
      });
      ref.current.innerHTML = '';
      ref.current.appendChild(svgEl);
    }, [name, size, strokeWidth, className]);

    return h('span', {
      ref,
      className: 'pbw-icon-wrap',
      'aria-hidden': 'true',
      style: Object.assign({ display: 'inline-flex', lineHeight: 0, flexShrink: 0 }, style),
    });
  };

  const WhatsAppIcon = function ({ size = 20, className = '' }) {
    return h(
      'svg',
      {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'currentColor',
        className: className ? `pbw-wa-icon ${className}` : 'pbw-wa-icon',
        'aria-hidden': 'true',
        style: { flexShrink: 0, display: 'block' },
      },
      h('path', {
        d: 'M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .08 5.38.08 11.98c0 2.11.55 4.17 1.6 5.99L0 24l6.21-1.63a11.95 11.95 0 0 0 5.85 1.49h.01c6.6 0 11.98-5.38 11.98-11.98 0-3.2-1.25-6.21-3.53-8.4ZM12.07 21.84h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.22-3.68.97.98-3.59-.24-.37a9.88 9.88 0 0 1-1.52-5.27c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7.01c0 5.47-4.45 9.86-9.97 9.86Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z',
      })
    );
  };

  window.PBW = window.PBW || {};
  window.PBW.Icon = LucideIcon;
  window.PBW.WhatsAppIcon = WhatsAppIcon;
})();
