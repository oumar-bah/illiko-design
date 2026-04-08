/**
 * Illiko Design — main.js
 * Premium one-page website interactions
 *
 * Features:
 *  - Smooth scroll + active nav link
 *  - Scroll-reveal animations (IntersectionObserver)
 *  - Sticky nav on scroll
 *  - Counter animation (hero stats)
 *  - Portfolio filter + lightbox
 *  - WhatsApp FAB with dropdown menu
 *  - Contact form validation + mailto fallback
 *  - prefers-reduced-motion respected throughout
 */

'use strict';

/* ─── CONFIG ──────────────────────────────────────────────────── */
const CONFIG = {
  // ► Replace with real WhatsApp number (international format, digits only)
  // Example: '224612345678'  (Guinea) or '33612345678' (France)
  whatsappNumber: 'VOTRE_NUMERO',

  // ► Replace with your contact email
  email: 'contact@illikodesign.com',
};

/* ─── HELPERS ─────────────────────────────────────────────────── */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─── NAV ─────────────────────────────────────────────────────── */
function initNav() {
  const nav     = $('#nav');
  const toggle  = $('#navToggle');
  const menu    = $('#navMenu');
  const links   = $$('.nav__link', menu);

  if (!nav || !toggle || !menu) return;

  // Sticky / scrolled class
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile toggle
  const openMenu = () => {
    menu.classList.add('open');
    toggle.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    menu.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    if (menu.classList.contains('open')) closeMenu();
    else openMenu();
  });

  // Close on link click
  links.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on backdrop click / Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });

  // Active link on scroll
  const sections = $$('section[id]');
  const highlightNav = () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    links.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${current}`);
    });
  };
  window.addEventListener('scroll', highlightNav, { passive: true });
}

/* ─── SCROLL REVEAL ───────────────────────────────────────────── */
function initReveal() {
  if (reducedMotion()) {
    $$('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.dataset.delay ? parseInt(el.dataset.delay, 10) : 0;
          if (delay) {
            setTimeout(() => el.classList.add('visible'), delay);
          } else {
            el.classList.add('visible');
          }
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  $$('.reveal').forEach(el => observer.observe(el));
}

/* ─── COUNTER ANIMATION ───────────────────────────────────────── */
function initCounters() {
  const counters = $$('[data-count]');
  if (!counters.length) return;

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const animateCounter = (el) => {
    const target  = parseInt(el.dataset.count, 10);
    const duration = reducedMotion() ? 0 : 1800;
    const start = performance.now();

    const update = (now) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      el.textContent = Math.round(easeOut(progress) * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    };

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => observer.observe(el));
}

/* ─── PORTFOLIO ───────────────────────────────────────────────── */
const portfolioData = [
  {
    title:    'Luxe Co. — Identité',
    category: 'Logo',
    bg:       'linear-gradient(135deg, #1a0a0a 0%, #3d1010 50%, #7a2010 100%)',
    mockupClass: 'logo-mockup',
    letter:   'L',
    brand:    'LUXE CO.',
  },
  {
    title:    'Nova Brand — Charte',
    category: 'Branding',
    bg:       'linear-gradient(135deg, #0d0d1a 0%, #1a1040 50%, #3010a0 100%)',
    mockupClass: 'brand-mockup',
  },
  {
    title:    'Carte de visite premium',
    category: 'Print',
    bg:       'linear-gradient(135deg, #0a1a0a 0%, #103d10 50%, #208020 100%)',
    mockupClass: 'card-mockup',
  },
  {
    title:    'Plaque cabinet médical',
    category: 'Plaque',
    bg:       'linear-gradient(135deg, #1a1000 0%, #3d2800 50%, #7a5000 100%)',
    mockupClass: 'plaque-mockup',
  },
  {
    title:    'Apex — Logo moderne',
    category: 'Logo',
    bg:       'linear-gradient(135deg, #0d0000 0%, #3d0000 50%, #c0392b 100%)',
    mockupClass: 'logo-mockup logo-mockup--alt',
    letter:   'A',
    brand:    'APEX™',
  },
  {
    title:    'Violet Studio — Identité',
    category: 'Branding',
    bg:       'linear-gradient(135deg, #1a0010 0%, #40003a 50%, #800070 100%)',
    mockupClass: 'brand-mockup brand-mockup--alt',
  },
];

function initPortfolioFilters() {
  const filters   = $$('.portfolio__filter');
  const items     = $$('.portfolio__item');

  if (!filters.length || !items.length) return;

  const categoryMap = {
    logo:     'Logo',
    branding: 'Branding',
    print:    'Print',
    plaque:   'Plaque',
  };

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update active state
      filters.forEach(f => {
        f.classList.remove('portfolio__filter--active');
        f.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('portfolio__filter--active');
      btn.setAttribute('aria-selected', 'true');

      // Show/hide items
      items.forEach(item => {
        const cat = item.dataset.category;
        const show = filter === 'all' || categoryMap[filter] === portfolioData[parseInt(item.querySelector('[data-index]')?.dataset.index ?? '-1')]?.category || (filter !== 'all' && cat === filter);

        if (filter === 'all' || cat === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}

/* ─── LIGHTBOX ────────────────────────────────────────────────── */
function initLightbox() {
  const lightbox    = $('#lightbox');
  const content     = $('#lightboxContent');
  const closeBtn    = $('#lightboxClose');
  const prevBtn     = $('#lightboxPrev');
  const nextBtn     = $('#lightboxNext');
  const backdrop    = $('#lightboxBackdrop');
  const zoomBtns    = $$('.portfolio__item-zoom');

  if (!lightbox || !content) return;

  let currentIndex = 0;
  const filteredItems = () => portfolioData;

  const renderItem = (index) => {
    const item = portfolioData[index];
    if (!item) return;

    content.innerHTML = `
      <div class="lightbox__content-inner" style="background: ${item.bg};">
        ${buildMockupHTML(item)}
      </div>
    `;

    currentIndex = index;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === portfolioData.length - 1;

    // Update screen-reader label
    lightbox.setAttribute('aria-label', `Aperçu — ${item.title}`);
  };

  const openLightbox = (index) => {
    renderItem(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => content.focus(), 50);
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  zoomBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index, 10);
      openLightbox(idx);
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  backdrop.addEventListener('click', closeLightbox);

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) renderItem(currentIndex - 1);
  });

  nextBtn.addEventListener('click', () => {
    if (currentIndex < portfolioData.length - 1) renderItem(currentIndex + 1);
  });

  document.addEventListener('keydown', e => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   prevBtn.click();
    if (e.key === 'ArrowRight')  nextBtn.click();
  });
}

function buildMockupHTML(item) {
  if (item.mockupClass?.includes('logo-mockup')) {
    return `
      <div class="portfolio__item-mockup ${item.mockupClass}">
        <span class="logo-mockup__letter" style="font-size:6rem;">${item.letter || '?'}</span>
        <span class="logo-mockup__brand">${item.brand || ''}</span>
      </div>`;
  }
  if (item.mockupClass?.includes('brand-mockup--alt')) {
    return `
      <div class="portfolio__item-mockup brand-mockup brand-mockup--alt" style="gap:.75rem;flex-direction:column;">
        <div class="brand-mockup__circle" style="width:80px;height:80px;border-radius:50%;border:4px solid rgba(255,255,255,.5);"></div>
        <span class="brand-mockup__name" style="font-size:1.125rem;">${item.title}</span>
      </div>`;
  }
  if (item.mockupClass?.includes('brand-mockup')) {
    return `
      <div class="portfolio__item-mockup brand-mockup" style="gap:.75rem;">
        <div class="brand-mockup__bar brand-mockup__bar--1" style="height:5px;width:160px;"></div>
        <div class="brand-mockup__bar brand-mockup__bar--2" style="height:5px;width:110px;"></div>
        <div class="brand-mockup__bar brand-mockup__bar--3" style="height:5px;width:140px;"></div>
        <span class="brand-mockup__name" style="font-size:1.125rem;">${item.title}</span>
      </div>`;
  }
  if (item.mockupClass?.includes('card-mockup')) {
    return `
      <div class="portfolio__item-mockup card-mockup">
        <div class="card-mockup__card" style="width:180px;padding:1.5rem;">
          <div class="card-mockup__dot" style="width:36px;height:36px;"></div>
          <span class="card-mockup__name" style="font-size:1rem;">${item.title}</span>
          <span class="card-mockup__role">Illiko Design</span>
        </div>
      </div>`;
  }
  if (item.mockupClass?.includes('plaque-mockup')) {
    return `
      <div class="portfolio__item-mockup plaque-mockup">
        <div class="plaque-mockup__plate" style="width:220px;padding:2rem;">
          <span class="plaque-mockup__text" style="font-size:1rem;">${item.title}</span>
        </div>
      </div>`;
  }
  return `<div style="color:#fff;font-size:1.25rem;font-weight:600;">${item.title}</div>`;
}

/* ─── WHATSAPP FAB ────────────────────────────────────────────── */
function initWaFab() {
  const fab      = $('#waFab');
  const toggle   = $('#waFabToggle');
  const menuEl   = $('#waFabMenu');
  const items    = $$('.wa-fab__item', menuEl);

  if (!fab || !toggle) return;

  // Update all wa.me links with the configured number
  const updateLinks = () => {
    const num = CONFIG.whatsappNumber;
    if (!num || num === 'VOTRE_NUMERO') return;

    // FAB items
    items.forEach(item => {
      const msg = encodeURIComponent(item.dataset.message || '');
      item.href = `https://wa.me/${num}?text=${msg}`;
      item.target = '_blank';
      item.rel = 'noopener noreferrer';
    });

    // Contact section link
    const contactLink = $('#whatsappContactLink');
    if (contactLink) {
      contactLink.href = `https://wa.me/${num}?text=${encodeURIComponent('Bonjour Illiko Design, je voudrais un devis')}`;
    }

    // Footer link
    const footerLink = $('#footerWhatsapp');
    if (footerLink) {
      footerLink.href = `https://wa.me/${num}`;
    }
  };

  updateLinks();

  // Toggle menu
  const openFab = () => {
    fab.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    menuEl.removeAttribute('hidden');
  };

  const closeFab = () => {
    fab.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (fab.classList.contains('open')) closeFab();
    else openFab();
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!fab.contains(e.target)) closeFab();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeFab();
  });

  // FAB items open in new tab
  items.forEach(item => {
    item.addEventListener('click', (e) => {
      // If number is placeholder, scroll to contact form instead
      if (!CONFIG.whatsappNumber || CONFIG.whatsappNumber === 'VOTRE_NUMERO') {
        e.preventDefault();
        closeFab();
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        closeFab();
      }
    });
  });
}

/* ─── EMAIL CONFIG ────────────────────────────────────────────── */
function applyEmailConfig() {
  const email = CONFIG.email;
  if (!email || email === 'contact@illikodesign.com') return;

  const links = $$('[id="contactEmailLink"], [id="footerEmail"]');
  links.forEach(el => {
    el.href = `mailto:${email}`;
    el.textContent = email;
  });
}

/* ─── CONTACT FORM ────────────────────────────────────────────── */
function initContactForm() {
  const form        = $('#contactForm');
  const submitBtn   = $('#contactSubmit');
  const successBox  = $('#formSuccess');

  if (!form) return;

  const fields = {
    name:    { el: $('#contactName'),    errorEl: $('#contactNameError'),    validate: v => v.trim().length >= 2 ? '' : 'Veuillez saisir votre nom (2 caractères minimum).' },
    email:   { el: $('#contactEmail'),   errorEl: $('#contactEmailError'),   validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Adresse e-mail invalide.' },
    message: { el: $('#contactMessage'), errorEl: $('#contactMessageError'), validate: v => v.trim().length >= 10 ? '' : 'Votre message doit contenir au moins 10 caractères.' },
  };

  // Live validation on blur
  Object.values(fields).forEach(({ el, errorEl, validate }) => {
    if (!el) return;
    el.addEventListener('blur', () => {
      const err = validate(el.value);
      errorEl.textContent = err;
      el.classList.toggle('error', !!err);
    });
    el.addEventListener('input', () => {
      if (el.classList.contains('error')) {
        const err = validate(el.value);
        errorEl.textContent = err;
        el.classList.toggle('error', !!err);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all fields
    let valid = true;
    Object.values(fields).forEach(({ el, errorEl, validate }) => {
      if (!el) return;
      const err = validate(el.value);
      errorEl.textContent = err;
      el.classList.toggle('error', !!err);
      if (err) {
        valid = false;
        if (valid === false && el === Object.values(fields).find(f => validate(f.el?.value))?.el) {
          el.focus();
        }
      }
    });

    if (!valid) {
      // Focus first error field
      const firstError = Object.values(fields).find(({ el, validate }) => el && validate(el.value));
      firstError?.el.focus();
      return;
    }

    // Build mailto link as fallback
    const name    = fields.name.el.value.trim();
    const email   = fields.email.el.value.trim();
    const service = $('#contactService')?.value || '';
    const message = fields.message.el.value.trim();

    const serviceLabel = service ? `\nService : ${service}` : '';
    const body = `Nom : ${name}\nEmail : ${email}${serviceLabel}\n\n${message}`;
    const mailto = `mailto:${CONFIG.email}?subject=${encodeURIComponent(`Demande de ${name} — Illiko Design`)}&body=${encodeURIComponent(body)}`;

    // Attempt mailto
    try {
      window.location.href = mailto;
    } catch (_) { /* noop */ }

    // Show success
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.querySelector('.btn__text').hidden = true;
      submitBtn.querySelector('.btn__loading').hidden = false;
    }

    setTimeout(() => {
      if (successBox) successBox.hidden = false;
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.querySelector('.btn__text').hidden = false;
        submitBtn.querySelector('.btn__loading').hidden = true;
      }
    }, 800);
  });
}

/* ─── SMOOTH SCROLL POLYFILL ──────────────────────────────────── */
function initSmoothScroll() {
  if (reducedMotion()) return;

  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ─── FOOTER YEAR ─────────────────────────────────────────────── */
function setFooterYear() {
  const el = $('#footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

/* ─── INIT ────────────────────────────────────────────────────── */
function init() {
  initNav();
  initReveal();
  initCounters();
  initPortfolioFilters();
  initLightbox();
  initWaFab();
  applyEmailConfig();
  initContactForm();
  initSmoothScroll();
  setFooterYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
