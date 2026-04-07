/**
 * clipReveal.js — Diagonal clip-path reveal for each major section.
 *
 * Each section (except hero, which has its own entry animation) starts
 * slightly clipped at the top and at 0.4 opacity. As it scrolls into view
 * the clip opens upward and opacity reaches 1 — scrubbed to scroll position
 * so the reveal feels physical, not just triggered.
 *
 * Divider lines (.section-divider) draw left-to-right on enter.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initClipReveal() {

  // Sections to clip-reveal (hero is excluded — it has its own entry anim)
  const sections = [
    '#social-proof',
    '#stats',
    '#how-it-works',
    '#services',
    '#contact'
  ];

  sections.forEach((selector) => {
    const el = document.querySelector(selector);
    if (!el) return;

    // Initial clipped + dimmed state
    gsap.set(el, {
      clipPath: 'inset(6% 0% 0% 0%)',
      opacity: 0.4
    });

    // Reveal: clip opens upward, opacity rises — scrubbed to scroll
    gsap.to(el, {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        end: 'top 40%',
        scrub: 0.8
      }
    });
  });

  // Divider lines: draw left-to-right on scroll enter
  document.querySelectorAll('.section-divider').forEach(divider => {
    gsap.from(divider, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 1.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: divider,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });
}
