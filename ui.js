/**
 * ui.js — Anime.js micro-animations
 * Stat counters, card hover glow, form submit, button ripple effects.
 * anime is loaded as a global script (window.anime).
 */

const anime = window.anime;

// ── Stat counters ─────────────────────────────────────────────────────────────
function initCounters() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        io.unobserve(el);

        const obj = { val: 0 };
        anime({
          targets:  obj,
          val:      target,
          round:    1,
          duration: 1800,
          easing:   'easeOutExpo',
          update:   () => { el.textContent = Math.floor(obj.val); },
        });
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('.stat-num').forEach((el) => io.observe(el));
}

// ── Card hover lift (Anime spring) ────────────────────────────────────────────
function initCardHovers() {
  document.querySelectorAll('.glass-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      anime({
        targets:  card,
        scale:    1.025,
        duration: 350,
        easing:   'spring(1, 90, 12, 0)',
      });
    });
    card.addEventListener('mouseleave', () => {
      anime({
        targets:  card,
        scale:    1,
        duration: 350,
        easing:   'spring(1, 90, 12, 0)',
      });
    });
  });
}

// ── Button ripple ─────────────────────────────────────────────────────────────
function initButtonRipples() {
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position:absolute; border-radius:50%; pointer-events:none;
        width:${size}px; height:${size}px;
        left:${e.clientX - rect.left - size / 2}px;
        top:${e.clientY - rect.top - size / 2}px;
        background:rgba(255,255,255,0.35);
        transform:scale(0);
      `;
      btn.style.position = 'relative';
      btn.style.overflow = 'hidden';
      btn.appendChild(ripple);
      anime({
        targets:  ripple,
        scale:    [0, 2.5],
        opacity:  [1, 0],
        duration: 600,
        easing:   'easeOutQuad',
        complete: () => ripple.remove(),
      });
    });
  });
}

// ── Service-card icon float ────────────────────────────────────────────────────
function initIconFloat() {
  document.querySelectorAll('.service-icon').forEach((icon, i) => {
    anime({
      targets:   icon,
      translateY: [-5, 5],
      direction: 'alternate',
      loop:      true,
      duration:  2200 + i * 300,
      easing:    'easeInOutSine',
    });
  });
}

// ── Scroll-line animation (already CSS; add extra pulse via Anime) ─────────────
function initScrollHint() {
  const hint = document.querySelector('.scroll-hint');
  if (!hint) return;
  // Fade out scroll hint once user scrolls
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      anime({ targets: hint, opacity: 0, duration: 400, easing: 'easeOutQuad' });
    }
  }, { once: true });
}

// ── Form submit animation ─────────────────────────────────────────────────────
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('form-submit');

    // Shake-free success flow
    anime({
      targets:  btn,
      scale:    [1, 0.96, 1.04, 1],
      duration: 500,
      easing:   'easeInOutElastic(1, .6)',
      complete: () => {
        btn.textContent = 'Message Sent ✓';
        btn.style.background = '#059669';
        setTimeout(() => {
          btn.textContent = 'Send Message ✦';
          btn.style.background = '';
          form.reset();
        }, 3000);
      },
    });
  });
}

// ── Process step number animate-in ────────────────────────────────────────────
function initProcessSteps() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const nums = entry.target.querySelectorAll('.step-num');
        anime({
          targets:      nums,
          opacity:      [0, 1],
          translateX:   [-20, 0],
          delay:        anime.stagger(100),
          duration:     700,
          easing:       'easeOutExpo',
        });
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.3 }
  );
  const pg = document.querySelector('.process-grid');
  if (pg) io.observe(pg);
}

// ── Testimonial cards stagger ─────────────────────────────────────────────────
function initTestimonialStagger() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        anime({
          targets:      entry.target.querySelectorAll('.testimonial-card'),
          opacity:      [0, 1],
          translateY:   [30, 0],
          delay:        anime.stagger(150),
          duration:     800,
          easing:       'easeOutExpo',
        });
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.2 }
  );
  const tg = document.querySelector('.testimonials-grid');
  if (tg) io.observe(tg);
}

// ── Smooth scroll for nav links ───────────────────────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

// ── Boot ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initCounters();
  initCardHovers();
  initButtonRipples();
  initIconFloat();
  initScrollHint();
  initContactForm();
  initProcessSteps();
  initTestimonialStagger();
  initSmoothScroll();
});
