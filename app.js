/**
 * NOIR BARBER STUDIO - Application Logic & Section Page View Router
 * Handles single-section page view switching (Hero-only Home, About page, Services page,
 * Gallery page, Reviews page, Contact page), mobile navigation, form validation, and modals.
 */

document.addEventListener("DOMContentLoaded", () => {
  const config = window.SITE_CONFIG || {};

  // Initialize interactive modules & Section Page View Router
  initThemeVariables(config.theme);
  initDynamicContent(config);
  initNavbar();
  initMobileMenu();
  initSectionPageRouter();
  initServices(config.services);
  initGallery(config.gallery);
  initTestimonials(config.testimonials);
  initAppointmentForm();
  initModals();
});

/**
 * Section Page View Router
 * Displays ONLY the selected section page view at a time.
 */
function initSectionPageRouter() {
  const allSections = document.querySelectorAll('.section-page');

  function showSectionPage(targetId) {
    if (!targetId || targetId === '#' || targetId === '#home') {
      targetId = '#home';
    } else if (targetId === '#appointment') {
      targetId = '#contact';
    }

    const cleanId = targetId.replace('#', '');
    const targetSection = document.getElementById(cleanId);

    if (targetSection) {
      // Hide all section pages
      allSections.forEach(sec => sec.classList.remove('active'));

      // Display ONLY the selected section page
      targetSection.classList.add('active');

      // Highlight active nav link
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${cleanId}`) {
          link.classList.add('active');
        }
      });

      // Safely update location hash without throwing errors on file:/// or HTTP
      try {
        if (window.location.hash !== `#${cleanId}`) {
          history.replaceState(null, null, `#${cleanId}`);
        }
      } catch (err) {
        // Fallback for file:/// security restriction in Chrome
      }

      // Smooth scroll to top of view
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }

  // Handle hash change events (e.g. browser back/forward or external links)
  window.addEventListener('hashchange', () => {
    showSectionPage(window.location.hash);
  });

  // Handle initial page load hash
  if (window.location.hash) {
    showSectionPage(window.location.hash);
  } else {
    showSectionPage('#home');
  }

  // Global anchor click listener for section switching
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (anchor) {
      const href = anchor.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        e.preventDefault();
        showSectionPage(href);

        // Close mobile menu drawer if active
        const toggle = document.querySelector('.mobile-toggle');
        const menu = document.querySelector('.nav-menu');
        if (toggle && menu && menu.classList.contains('active')) {
          toggle.classList.remove('active');
          menu.classList.remove('active');
          document.body.style.overflow = '';
        }
      }
    }
  });
}

/**
 * Inject dynamic CSS variables from SITE_CONFIG theme if present
 */
function initThemeVariables(theme) {
  if (!theme) return;
  const root = document.documentElement;
  if (theme.accentColor) root.style.setProperty('--accent-gold', theme.accentColor);
  if (theme.accentHover) root.style.setProperty('--accent-hover', theme.accentHover);
  if (theme.bgPrimary) root.style.setProperty('--bg-primary', theme.bgPrimary);
  if (theme.bgSecondary) root.style.setProperty('--bg-secondary', theme.bgSecondary);
  if (theme.textPrimary) root.style.setProperty('--text-primary', theme.textPrimary);
}

/**
 * Hydrate text and link targets dynamically from configuration
 */
function initDynamicContent(config) {
  if (!config) return;

  const brandElements = document.querySelectorAll('.js-brand-name');
  brandElements.forEach(el => el.textContent = config.brand?.name || 'NOIR BARBER STUDIO');

  const taglineElements = document.querySelectorAll('.js-tagline');
  taglineElements.forEach(el => el.textContent = config.brand?.tagline || 'Sharp cuts. Timeless style.');

  // Phone links
  const phoneElements = document.querySelectorAll('.js-phone');
  phoneElements.forEach(el => {
    el.textContent = config.contact?.phone || '(555) 234-5678';
    if (el.tagName === 'A') el.href = `tel:${config.contact?.phoneClean || '+15552345678'}`;
  });

  // Email links — updated to real .com address from config
  const emailElements = document.querySelectorAll('.js-email');
  emailElements.forEach(el => {
    const email = config.contact?.email || 'booking@noirbarberstudio.com';
    el.textContent = email;
    if (el.tagName === 'A') el.href = `mailto:${email}`;
  });

  // Address
  const addressElements = document.querySelectorAll('.js-address');
  addressElements.forEach(el => el.textContent = `${config.contact?.address}, ${config.contact?.cityStateZip}`);

  // Wire ALL booking buttons to the real booking platform URL
  const bookingUrl = config.contact?.bookingUrl || '#contact';
  document.querySelectorAll('.js-booking-link, a[href="BOOKING_URL_PLACEHOLDER"]').forEach(btn => {
    btn.href = bookingUrl;
    btn.target = bookingUrl.startsWith('http') ? '_blank' : '';
    btn.rel = bookingUrl.startsWith('http') ? 'noopener noreferrer' : '';
  });
}

/**
 * Handle Navbar Scroll Compacting
 */
function initNavbar() {
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/**
 * Mobile Hamburger Menu Toggle
 */
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.nav-menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
    document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
  });
}

/**
 * Service Cards Interactive Booking Trigger
 */
function initServices(services) {
  document.querySelectorAll('.js-book-service').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const serviceId = e.currentTarget.getAttribute('data-service');
      const select = document.getElementById('form-service');
      if (select && serviceId) {
        select.value = serviceId;
      }
    });
  });
}

/**
 * Gallery Showcase
 */
function initGallery(gallery) {
  // Gallery HTML pre-rendered
}

/**
 * Testimonials Grid
 */
function initTestimonials(testimonials) {
  // Testimonials HTML pre-rendered
}

/**
 * Form Submission & Validation
 */
function initAppointmentForm() {
  const form = document.getElementById('appointment-form');
  if (!form) return;

  const dateInput = document.getElementById('form-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name').value.trim();
    const phone = document.getElementById('form-phone').value.trim();
    const serviceSelect = document.getElementById('form-service');
    const serviceName = serviceSelect.options[serviceSelect.selectedIndex]?.text || 'Service';
    const date = document.getElementById('form-date').value;

    if (!name || !phone) {
      alert("Please provide your name and phone number.");
      return;
    }

    const modalText = document.getElementById('modal-confirmation-details');
    if (modalText) {
      modalText.innerHTML = `
        Thank you <strong>${name}</strong>!<br/><br/>
        Your appointment request for <strong>${serviceName}</strong> on <strong>${date || 'your chosen date'}</strong> has been received.<br/><br/>
        <small style="color: var(--text-muted); font-size: 0.8rem;">(This is a template demo confirmation.)</small>
      `;
    }

    openModal('booking-success-modal');
    form.reset();
  });
}

/**
 * Modal Controller
 */
function initModals() {
  const closeBtns = document.querySelectorAll('.js-close-modal');
  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-backdrop');
      if (modal) closeModal(modal);
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modal) {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}
