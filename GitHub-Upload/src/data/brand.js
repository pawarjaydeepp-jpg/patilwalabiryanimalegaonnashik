/* ==========================================================================
   PATIL BIRYANI WALA — BRAND DATA & WHATSAPP ORDERING SYSTEM
   Verified business information only. No invented prices, stats, or links.
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '919370338536';
  const DISPLAY_PHONE = '9370338536';
  const MAPS_URL = 'https://maps.app.goo.gl/TTpz14pqDpmkcaYf7';

  function buildWhatsAppUrl(customMessage) {
    const defaultMsg =
      'Hello Patil Biryani Wala! I want to place an order. Please share your available menu and prices.';
    const message = customMessage || defaultMsg;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function buildDishWhatsAppUrl(dishName) {
    const message = `Hello Patil Biryani Wala! I would like to order ${dishName}. Please share the price and availability.`;
    return buildWhatsAppUrl(message);
  }

  window.PBW = window.PBW || {};

  window.PBW.brand = {
    name: 'PATIL BIRYANI WALA',
    owner: 'Prem Patil',
    locationShort: 'Malegaon, Nashik',
    locationState: 'Malegaon, Nashik, Maharashtra',
    locationFull: 'Malegaon, Nashik, Maharashtra, India',
    phone: DISPLAY_PHONE,
    whatsapp: DISPLAY_PHONE,
    phoneHref: `tel:+${WHATSAPP_NUMBER}`,
    mapsUrl: MAPS_URL,
    deliveryLabel: 'FREE HOME DELIVERY',
    taglinePrimary: 'Ek Baar Khaoge, Baar Baar Aaoge!',
    taglineSecondary: 'Serving Happiness, One Biryani at a Time.',
    heroHeadline: 'THE ROYAL TASTE OF REAL BIRYANI',
    heroDescription: 'Freshly Prepared. Richly Flavoured. Unforgettable Taste.',
    founderHeading: 'THE MAN BEHIND THE TASTE',
    founderMessage:
      'Welcome to Patil Biryani Wala! Our passion is to bring delicious, flavour-packed biryani to every food lover. Every plate represents our love for authentic taste, quality and hospitality.',
    founderSignature: 'With Love, Prem Patil',
    assets: {
      logo: 'assets/logo-official.png',
      ownerPhoto: 'assets/owner-prem-patil.jpg',
      heroBiryani: 'assets/images/hero-biryani.jpg',
      deliveryFeature: 'assets/images/gallery-steam-handi.jpg',
    },
    buildWhatsAppUrl,
    buildDishWhatsAppUrl,
  };

  window.PBW.navLinks = [
    { id: 'home', label: 'Home', footerLabel: 'Home' },
    { id: 'about', label: 'About Us', footerLabel: 'About' },
    { id: 'menu', label: 'Our Menu', footerLabel: 'Menu' },
    { id: 'why-us', label: 'Why Choose Us', footerLabel: null },
    { id: 'delivery', label: 'Delivery', footerLabel: 'Delivery' },
    { id: 'contact', label: 'Contact Us', footerLabel: 'Contact' },
  ];

  window.PBW.menuCategories = [
    { id: 'all', label: 'All Signature Dishes' },
    { id: 'chicken', label: 'Chicken Classics' },
    { id: 'egg-veg', label: 'Egg & Veg' },
    { id: 'feast', label: 'Family Feast' },
  ];

  window.PBW.menuItems = [
    {
      id: 'special-chicken-biryani',
      name: 'Special Chicken Biryani',
      category: 'chicken',
      badge: 'Signature',
      description:
        'House-style long-grain basmati layered with richly spiced tender chicken, saffron threads, golden fried onions, and fresh mint.',
      image: 'assets/images/menu-special-chicken.jpg',
      alt: 'Special Chicken Biryani garnished with crispy fried onions and saffron basmati rice',
      priceLabel: 'Price on Request',
    },
    {
      id: 'hyderabadi-chicken-biryani',
      name: 'Hyderabadi Chicken Biryani',
      category: 'chicken',
      badge: 'Royal Classic',
      description:
        'Bold Hyderabadi masala married with fragrant ivory and saffron-tinted basmati, caramelized birista, and warming whole spices.',
      image: 'assets/images/menu-hyderabadi-chicken.jpg',
      alt: 'Hyderabadi Chicken Biryani served in a traditional copper handi on a dark table',
      priceLabel: 'Price on Request',
      imgPosition: '42% 58%',
    },
    {
      id: 'dum-chicken-biryani',
      name: 'Dum Chicken Biryani',
      category: 'chicken',
      badge: 'Slow-Cooked',
      description:
        'Sealed slow-cooked dum preparation locking in aromatic spice steam, juicy chicken, and delicate fluffy basmati grains.',
      image: 'assets/images/menu-dum-chicken.jpg',
      alt: 'Dum Chicken Biryani in a dark matte metal handi served alongside rich salan',
      priceLabel: 'Price on Request',
    },
    {
      id: 'special-egg-biryani',
      name: 'Special Egg Biryani',
      category: 'egg-veg',
      badge: 'House Favourite',
      description:
        'Spiced eggs nestled inside fragrant saffron basmati rice with aromatic whole spices, golden fried onions, and warm masala.',
      image: 'assets/images/menu-egg-biryani.jpg',
      alt: 'Special Egg Biryani served in a hammered copper handi with saffron basmati rice',
      priceLabel: 'Price on Request',
      imgPosition: 'center 55%',
    },
    {
      id: 'veg-biryani',
      name: 'Veg Biryani',
      category: 'egg-veg',
      badge: 'Vegetarian',
      description:
        'Garden-fresh vegetables layered with aromatic saffron rice, crisp onions, coriander, and balanced royal spices.',
      image: 'assets/images/menu-veg-biryani.jpg',
      alt: 'Veg Biryani with colorful vegetables, saffron rice, fresh coriander, and raita',
      priceLabel: 'Price on Request',
      imgPosition: 'center 62%',
    },
    {
      id: 'family-biryani-pack',
      name: 'Family Biryani Pack',
      category: 'feast',
      badge: 'For Sharing',
      description:
        'A generous celebratory biryani spread made for families, gatherings, and joyful moments — inquire on WhatsApp for options.',
      image: 'assets/images/menu-family-pack.jpg',
      alt: 'Family Biryani Pack served with boondi raita and rich salan',
      priceLabel: 'Price on Request',
      moodyTone: true,
    },
  ];

  window.PBW.whyChooseItems = [
    {
      number: '01',
      icon: 'flame',
      title: 'Rich & Delicious Flavours',
      description:
        'Deeply layered spices, golden fried onions, and carefully seasoned preparations crafted to deliver bold, unforgettable taste.',
    },
    {
      number: '02',
      icon: 'heart',
      title: 'Made with Passion',
      description:
        'Every plate is prepared with genuine care, personal pride, and warm Indian hospitality from our kitchen to your table.',
    },
    {
      number: '03',
      icon: 'sparkles',
      title: 'Aromatic Biryani Experience',
      description:
        'Extra-long basmati grains kissed with warm saffron notes and whole spices that invite you in from the very first aroma.',
    },
    {
      number: '04',
      icon: 'bike',
      title: 'Free Home Delivery',
      description:
        'Effortless ordering on WhatsApp with complimentary doorstep delivery right to your home in Malegaon, Nashik.',
    },
  ];

  window.PBW.galleryItems = [
    {
      id: 'steam-handi',
      image: 'assets/images/gallery-steam-handi.jpg',
      title: 'Sealed in Steam',
      caption: 'Lifting the brass lid on freshly steamed dum aroma',
      alt: 'Antique brass handi lid lifting off steaming chicken dum biryani in golden backlight',
      layout: 'tall',
    },
    {
      id: 'copper-hero',
      image: 'assets/images/hero-biryani.jpg',
      title: 'Golden Spice & Saffron',
      caption: 'Star anise, cardamom, cinnamon & crisp birista',
      alt: 'Royal Chicken Dum Biryani in hammered copper handi with saffron basmati and whole spices',
      layout: 'wide',
      imgPosition: '68% center',
    },
    {
      id: 'special-detail',
      image: 'assets/images/menu-special-chicken.jpg',
      title: 'Signature Chicken Handi',
      caption: 'Charred masala chicken over long-grain basmati',
      alt: 'Close-up of Special Chicken Biryani in a hammered brass vessel',
      layout: 'standard',
    },
    {
      id: 'royal-plating',
      image: 'assets/images/gallery-royal-plating.jpg',
      title: 'Dark Ceramic Plating',
      caption: 'Modern restaurant presentation with warm golden accents',
      alt: 'Spiced biryani plated on dark matte ceramic with fresh mint leaves and golden spoon',
      layout: 'standard',
      imgPosition: 'center 58%',
    },
    {
      id: 'dum-detail',
      image: 'assets/images/menu-dum-chicken.jpg',
      title: 'The Dum Classic',
      caption: 'Fluffy pearl-white & saffron rice served with salan',
      alt: 'Dum Chicken Biryani in a dark metal handi paired with spicy salan',
      layout: 'standard',
      imgPosition: '36% center',
    },
    {
      id: 'egg-handi',
      image: 'assets/images/menu-egg-biryani.jpg',
      title: 'Copper Handi Craft',
      caption: 'Traditional serving warmth & aromatic spice balance',
      alt: 'Special Egg Biryani served inside a hammered copper handi',
      layout: 'standard',
      imgPosition: 'center 56%',
    },
  ];
})();
