/**
 * main.js — Entry point
 *
 * initLoader() runs first and blocks the page behind the animated overlay.
 * Once the exit animation completes it calls the callback, which boots
 * the rest of the app in the correct order:
 *
 *  1. initLenis()            — smooth scroll, must be first
 *  2. initHero()             — Three.js scene + GSAP entry
 *  3. initScrollAnimations() — GSAP ScrollTrigger
 *  4. initClipReveal()       — clip-path section transitions
 *  5. initTextReveal()       — word split on titles
 *  6. initTilt()             — 3D card tilt
 *  7. initTestimonials()     — drag carousel + clip reveal
 *  8. initCursor()           — custom cursor
 *  9. Navbar frosted glass   — driven by Lenis scroll event
 */

import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initLoader }          from './animations/loader.js';
import { initLenis }           from './utils/lenis.js';
import { initCursor }          from './animations/cursor.js';
import { initHero }            from './three/hero.js';
import { initScrollAnimations } from './animations/scrollAnim.js';
import { initClipReveal }      from './animations/clipReveal.js';
import { initTextReveal }      from './animations/textReveal.js';
import { initTilt }            from './animations/tilt.js';
import { initTestimonials }    from './animations/testimonials.js';

gsap.registerPlugin(ScrollTrigger);

// ── Plausible custom event helper (fails silently if script not loaded) ───────
function trackEvent(name, props = {}) {
  if (typeof window.plausible !== 'undefined') {
    window.plausible(name, { props });
  }
}

// ── Track form submit + CTA clicks once DOM is ready ─────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', () => trackEvent('Contact Form Submitted'));
  }

  document.querySelectorAll('a[href*="contact"], button').forEach(el => {
    el.addEventListener('click', () => {
      const label = el.textContent?.trim().slice(0, 50);
      if (label) trackEvent('CTA Click', { label });
    });
  });
});

// ── Loader gates everything — callback fires after exit animation ─────────────
initLoader(() => {

  // 1. Smooth scroll — must be first (wires into GSAP ticker)
  const lenis = initLenis();

  // 2. Custom cursor (no-op on touch devices)
  initCursor();

  // 3. Hero — Three.js scene + entry animation
  initHero();

  // 4. Scroll animations
  initScrollAnimations();

  // 4.5 Clip-path section transitions
  initClipReveal();

  // 5. Text reveal — after ScrollTrigger is registered
  initTextReveal();

  // 6. Card tilt
  initTilt();

  // 7. Testimonials drag carousel
  initTestimonials();

  // 8. Navbar: frosted glass — driven by Lenis scroll event
  const navbar = document.getElementById('navbar');
  if (navbar) {
    lenis.on('scroll', ({ scroll }) => {
      navbar.classList.toggle('scrolled', scroll > 50);
    });
  }

});
