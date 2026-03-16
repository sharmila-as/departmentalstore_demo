/* ============================================================
   SMART MART DEPARTMENTAL STORE
   Main JavaScript
   ============================================================ */

'use strict';

// ---- Config ----
const WA_NUMBER = '919999999999'; // Replace with actual number: 91XXXXXXXXXX
const WA_BASE   = 'https://wa.me/' + WA_NUMBER + '?text=';

/* ----------------------------------------------------------
   Build WhatsApp URL from form fields
   ---------------------------------------------------------- */
function buildWAUrl(name, phone, product, message) {
  const text =
    `Hello,\n` +
    `I visited your departmental store website.\n\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Product: ${product}\n` +
    (message ? `Message: ${message}\n` : '') +
    `\nI would like to know more details.`;
  return WA_BASE + encodeURIComponent(text);
}

/* ----------------------------------------------------------
   Quick product enquiry (from product card button)
   ---------------------------------------------------------- */
function enquireProduct(productName) {
  const text =
    `Hello,\n` +
    `I visited your Smart Mart website.\n\n` +
    `I am interested in: *${productName}*\n\n` +
    `Could you please share the current price and availability?\n\n` +
    `Thank you!`;
  window.open(WA_BASE + encodeURIComponent(text), '_blank');
}

/* ----------------------------------------------------------
   Quick general enquiry
   ---------------------------------------------------------- */
function quickEnquiry() {
  const text =
    `Hello,\n` +
    `I visited the Smart Mart Departmental Store website.\n\n` +
    `I would like to enquire about your products and services.\n\n` +
    `Please share more details. Thank you!`;
  window.open(WA_BASE + encodeURIComponent(text), '_blank');
}

/* ============================================================
   DOM READY
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {

  /* ---- Navbar scroll effect ---- */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  /* ---- Mobile menu ---- */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    const spans = hamburger.querySelectorAll('span');
    hamburger.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      // Animate hamburger
      if (open) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
    // Close on link click
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      });
    });
  }

  /* ---- Active nav link ---- */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  /* ---- Scroll reveal ---- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  /* ---- Counter animation ---- */
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCount(e.target);
        countObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));

  function animateCount(el) {
    const target   = parseInt(el.dataset.count, 10);
    const suffix   = el.dataset.suffix || '';
    const duration = 1600;
    const frames   = 55;
    let   current  = 0;
    const inc      = target / frames;
    const timer    = setInterval(() => {
      current += inc;
      if (current >= target) { el.textContent = target + suffix; clearInterval(timer); }
      else el.textContent = Math.floor(current) + suffix;
    }, duration / frames);
  }

  /* ---- Contact / enquiry form → WhatsApp ---- */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name    = (this.querySelector('[name="name"]')?.value    || '').trim();
      const phone   = (this.querySelector('[name="phone"]')?.value   || '').trim();
      const product = (this.querySelector('[name="product"]')?.value || '').trim();
      const message = (this.querySelector('[name="message"]')?.value || '').trim();

      if (!name || !phone) {
        showToast('Please enter your name and phone number.', 'error');
        return;
      }
      if (!/^[6-9]\d{9}$/.test(phone.replace(/[\s\-()+]/g, ''))) {
        showToast('Please enter a valid 10-digit mobile number.', 'error');
        return;
      }

      window.open(buildWAUrl(name, phone, product || 'General Enquiry', message), '_blank');
      this.reset();
      showToast('Opening WhatsApp… We\'ll reply shortly! 👋', 'success');
    });
  }

  /* ---- Smooth scroll for anchor links ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); window.scrollTo({ top: t.offsetTop - 72, behavior: 'smooth' }); }
    });
  });

  /* ---- Toast helper ---- */
  window.showToast = function (msg, type = 'success') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity 0.4s';
      el.style.opacity    = '0';
      setTimeout(() => el.remove(), 400);
    }, 3200);
  };

  /* ---- Category card click (home page) ---- */
  document.querySelectorAll('.cat-card[data-link]').forEach(card => {
    card.addEventListener('click', () => {
      window.location.href = card.dataset.link;
    });
  });

});
