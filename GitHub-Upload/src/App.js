/* ==========================================================================
   PATIL BIRYANI WALA — APPLICATION ROOT
   Mounts React 18 components, tracks active section & scroll reveal effects.
   ========================================================================== */

(function () {
  'use strict';

  const h = React.createElement;

  function App() {
    const {
      Preloader,
      Navbar,
      Hero,
      MarqueeRibbon,
      Founder,
      Menu,
      Delivery,
      WhyChooseUs,
      Gallery,
      Contact,
      Footer,
      FloatingWhatsApp,
    } = window.PBW;

    const [loading, setLoading] = React.useState(true);
    const [scrolled, setScrolled] = React.useState(false);
    const [scrollProgress, setScrollProgress] = React.useState(0);
    const [activeSection, setActiveSection] = React.useState('home');

    /* Branded preloader timing — crisp, never traps user */
    React.useEffect(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const delay = reduced ? 200 : 1050;
      const timer = window.setTimeout(() => {
        setLoading(false);
        document.body.classList.add('is-loaded');
      }, delay);
      return () => window.clearTimeout(timer);
    }, []);

    /* Navbar scroll state + progress hairline + active section spy */
    React.useEffect(() => {
      const sectionIds = ['home', 'about', 'menu', 'delivery', 'why-us', 'gallery', 'contact'];
      let rafId = null;

      const updateScroll = () => {
        const y = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(y > 48);
        setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

        let current = 'home';
        const marker = y + 180;
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= marker) {
            current = id === 'gallery' ? 'why-us' : id;
          }
        }
        setActiveSection(current);
        rafId = null;
      };

      const onScroll = () => {
        if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
      };

      updateScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }, []);

    /* Lightweight IntersectionObserver reveal animations */
    React.useEffect(() => {
      const nodes = document.querySelectorAll('.pbw-reveal');
      if (!nodes.length) return undefined;

      if (!('IntersectionObserver' in window)) {
        nodes.forEach((n) => n.classList.add('is-visible'));
        return undefined;
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );

      nodes.forEach((n) => io.observe(n));
      return () => io.disconnect();
    }, []);

    return h(
      React.Fragment,
      null,
      h(Preloader, { visible: loading }),
      h(Navbar, { activeSection, scrolled, scrollProgress }),
      h(
        'main',
        { id: 'main-content' },
        h(Hero, null),
        h(MarqueeRibbon, null),
        h(Founder, null),
        h(Menu, null),
        h(Delivery, null),
        h(WhyChooseUs, null),
        h(Gallery, null),
        h(Contact, null)
      ),
      h(Footer, null),
      h(FloatingWhatsApp, null)
    );
  }

  const rootEl = document.getElementById('root');
  if (rootEl && window.ReactDOM) {
    ReactDOM.createRoot(rootEl).render(h(App, null));
  }
})();
