/**
 * NOIR BARBER STUDIO - Master Configuration & Customization System
 * -----------------------------------------------------------------
 * This file serves as the centralized single source of truth for the entire website.
 * Agencies or local business buyers can update business names, logo text, contact numbers,
 * operating hours, prices, services, image paths, and theme colors here without editing HTML.
 */

const SITE_CONFIG = {
  // Brand Identity
  brand: {
    name: "NOIR BARBER STUDIO",
    logoText: "NOIR",
    subLogoText: "BARBER STUDIO",
    tagline: "Sharp cuts. Timeless style.",
    description: "Premium grooming and modern barbering tailored to modern gentlemen in the heart of Downtown.",
    establishedYear: "2019",
    demoBadgeText: "DEMO TEMPLATE — EASILY CUSTOMIZABLE FOR YOUR BARBER SHOP",
    isDemoMode: true
  },

  // Color Palette & Visual Theme
  theme: {
    accentColor: "#c5a059",        // Warm champagne gold
    accentHover: "#dfba6a",        // Lighter gold hover state
    bgPrimary: "#0d0d0f",          // Deep dark charcoal background
    bgSecondary: "#141417",        // Card & section container background
    bgTertiary: "#1c1c21",         // Interactive elevation background
    textPrimary: "#f5f4f0",        // Warm off-white typography
    textMuted: "#a09e96",          // Muted subtext typography
    borderColor: "rgba(255, 255, 255, 0.08)"
  },

  // Contact Information (Fictional / Demo Defaults)
  contact: {
    phone: "(555) 234-5678",
    phoneClean: "+15552345678",    // For tel: link href
    email: "booking@noirbarberstudio.com",
    address: "452 Grand Avenue, Suite 100",
    cityStateZip: "Downtown, Metro City 10001",
    bookingUrl: "https://calendar.app.google",   // ← REPLACE with your Square / Vagaro / Calendly booking URL
    mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2!2d-73.9857!3d40.7484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s452+Grand+Ave+Downtown!5e0!3m2!1sen!2sus!4v1700000000001!5m2!1sen!2sus"  // ← REPLACE with your real Google Maps embed URL
  },

  // Operating Hours
  hours: [
    { days: "MON – FRI", time: "9:00 AM – 8:00 PM" },
    { days: "SATURDAY", time: "9:00 AM – 7:00 PM" },
    { days: "SUNDAY", time: "10:00 AM – 5:00 PM" }
  ],

  // Social Media Placeholders
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com"
  },

  // Trust Strip / Demo Statistics
  stats: [
    { value: "5+", label: "Years Experience" },
    { value: "4.9★", label: "Client Rating" },
    { value: "10K+", label: "Master Cuts" },
    { value: "100%", label: "Precision Grooming" }
  ],

  // Services Menu & Pricing
  services: [
    {
      id: "classic-haircut",
      name: "Classic Haircut",
      price: "$30",
      duration: "30 mins",
      description: "Precision tailored cut, warm neck shave, styled with premium pomade.",
      popular: false,
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3L18 21"/><path d="M18 3L6 21"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/></svg>`
    },
    {
      id: "skin-fade",
      name: "Skin Fade",
      price: "$35",
      duration: "45 mins",
      description: "Clean, sharp fade with detailed line-up and razor finishing.",
      popular: true,
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10"/><path d="M7 12h10"/><path d="M7 16h6"/></svg>`
    },
    {
      id: "beard-trim",
      name: "Beard Trim",
      price: "$20",
      duration: "25 mins",
      description: "Shape, trim and define your beard with hot towel & razor edge.",
      popular: false,
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6c0 6 4 12 8 12s8-6 8-12"/><path d="M9 10h6"/></svg>`
    },
    {
      id: "haircut-beard",
      name: "Haircut + Beard",
      price: "$45",
      duration: "60 mins",
      description: "The complete grooming experience. Haircut tailoring and beard sculpt.",
      popular: true,
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
    },
    {
      id: "kids-haircut",
      name: "Kids Haircut",
      price: "$25",
      duration: "30 mins",
      description: "Clean, comfortable cuts tailored for younger gentlemen.",
      popular: false,
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`
    },
    {
      id: "premium-grooming",
      name: "Premium Grooming",
      price: "$60",
      duration: "75 mins",
      description: "Haircut, beard treatment, hot towel facial massage & premium finish.",
      popular: false,
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`
    }
  ],

  // About Section Copy
  about: {
    heading: "BUILT AROUND YOUR STYLE.",
    story: "NOIR BARBER STUDIO combines classic barbering traditions with modern cut techniques. Located in the heart of Downtown, our studio is dedicated to providing an immaculate grooming experience in a relaxed, sophisticated environment.",
    features: [
      {
        title: "Precision Cuts",
        desc: "Tailored craftsmanship customized to your hair type, head shape, and daily lifestyle."
      },
      {
        title: "Experienced Barbers",
        desc: "Licensed barbers dedicated to perfection, sharp line-ups, and genuine customer care."
      },
      {
        title: "Premium Products",
        desc: "Formulated with top-tier grooming products, natural beard oils, and scalp treatments."
      }
    ]
  },

  // Gallery Items
  gallery: [
    {
      title: "Precision Haircut",
      category: "Haircuts",
      image: "assets/images/hero-barber.jpg"
    },
    {
      title: "Master Studio Barber",
      category: "Team",
      image: "assets/images/about-studio.jpg"
    },
    {
      title: "Sharp Skin Fade",
      category: "Fades",
      image: "assets/images/gallery-fade.jpg"
    },
    {
      title: "Beard Sculpt & Razor Finish",
      category: "Beard Work",
      image: "assets/images/gallery-beard.jpg"
    },
    {
      title: "Luxury Barber Lounge",
      category: "Shop Interior",
      image: "assets/images/gallery-interior.jpg"
    },
    {
      title: "Master Barber Shears & Tools",
      category: "Craft",
      image: "assets/images/gallery-tools.jpg"
    }
  ],

  // Testimonials / Reviews (Clearly Demo Content)
  testimonials: [
    {
      name: "Marcus Vance",
      role: "Downtown Resident",
      rating: 5,
      comment: "The precision on my skin fade was unreal. Best barber experience I've had in Downtown. Great music, comfortable chairs, and top notch service.",
      isDemo: true
    },
    {
      name: "David Sterling",
      role: "Client since 2021",
      rating: 5,
      comment: "Noir Barber Studio is pure class. Always on time, spotless shop, and the beard trim with hot towel treatment is worth every single dollar.",
      isDemo: true
    },
    {
      name: "Julian Rivera",
      role: "Local Business Owner",
      rating: 5,
      comment: "Easy booking, friendly master barbers, and consistently flawless cuts. I never go anywhere else before important client meetings.",
      isDemo: true
    }
  ]
};

if (typeof window !== "undefined") {
  window.SITE_CONFIG = SITE_CONFIG;
}
