/**
 * lenis.js — Smooth scroll via @studio-freight/lenis.
 *
 * Wired into GSAP's ticker so ScrollTrigger stays in sync.
 * Anchor clicks use lenis.scrollTo() with a 72px navbar offset.
 */

import Lenis from '@studio-freight/lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';

export function initLenis() {
  const lenis = new Lenis({
    duration:        1.4,
    easing:          (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation:     'vertical',
    smoothWheel:     true,
    wheelMultiplier: 0.8,
    touchMultiplier: 1.5,
  });

  // Drive Lenis from GSAP's ticker so ScrollTrigger stays perfectly in sync
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Notify ScrollTrigger on every Lenis scroll tick
  lenis.on('scroll', ScrollTrigger.update);

  // Smooth-scroll all in-page anchor links with navbar offset
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) lenis.scrollTo(target, { offset: -72, duration: 1.6 });
    });
  });

  return lenis;
}
