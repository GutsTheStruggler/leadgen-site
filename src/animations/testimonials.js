/**
 * testimonials.js — Drag carousel for testimonial cards.
 *
 * Features:
 *  - Prev/next button navigation
 *  - Clickable nav dots (pill-shaped when active)
 *  - Mouse drag with 80px threshold to commit slide
 *  - Touch swipe with 60px threshold
 *  - GSAP scrubbed clip-path reveal on section enter (mirrors clipReveal.js pattern)
 *  - Staggered card fade-in on scroll enter
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initTestimonials() {
  const track = document.getElementById('testimonials-track');
  if (!track) return;

  const cards   = track.querySelectorAll('.testimonial-card');
  const dots    = document.querySelectorAll('.nav-dot');
  const prevBtn = document.getElementById('nav-prev');
  const nextBtn = document.getElementById('nav-next');

  let current   = 0;
  let startX    = 0;
  let isDragging = false;
  let dragDelta  = 0;
  const total   = cards.length;

  // ── Clip-path reveal for the section itself ───────────────────────────────
  // Self-contained — mirrors clipReveal.js so #testimonials gets the same
  // scrubbed unclip transition without touching the existing clipReveal.js.
  const section = document.querySelector('#testimonials');
  if (section) {
    gsap.set(section, {
      clipPath: 'inset(6% 0% 0% 0%)',
      opacity: 0.4
    });
    gsap.to(section, {
      clipPath: 'inset(0% 0% 0% 0%)',
      opacity: 1,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 92%',
        end: 'top 40%',
        scrub: 0.8
      }
    });
  }

  // ── Helpers ───────────────────────────────────────────────────────────────

  function getCardWidth() {
    return cards[0].offsetWidth + 32; // card width + gap
  }

  function goTo(index) {
    current = Math.max(0, Math.min(index, total - 1));
    const offset = -(current * getCardWidth());

    gsap.to(track, {
      x: offset,
      duration: 0.7,
      ease: 'power3.out'
    });

    dots.forEach((dot, i) => dot.classList.toggle('active', i === current));

    prevBtn.style.opacity = current === 0           ? '0.3' : '1';
    nextBtn.style.opacity = current === total - 1   ? '0.3' : '1';
  }

  // ── Button + dot navigation ───────────────────────────────────────────────
  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

  // ── Mouse drag gesture ────────────────────────────────────────────────────
  track.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    track.style.cursor = 'grabbing';
    e.preventDefault();
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    dragDelta = e.clientX - startX;
    const currentOffset = -(current * getCardWidth());
    gsap.set(track, { x: currentOffset + dragDelta });
  });

  document.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    track.style.cursor = 'grab';
    if (Math.abs(dragDelta) > 80) {
      goTo(dragDelta < 0 ? current + 1 : current - 1);
    } else {
      goTo(current); // snap back
    }
    dragDelta = 0;
  });

  // ── Touch swipe ───────────────────────────────────────────────────────────
  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const delta = e.changedTouches[0].clientX - startX;
    if (Math.abs(delta) > 60) {
      goTo(delta < 0 ? current + 1 : current - 1);
    }
  }, { passive: true });

  // ── Staggered card reveal on scroll enter ─────────────────────────────────
  gsap.from(Array.from(cards), {
    scrollTrigger: {
      trigger: '#testimonials',
      start: 'top 70%',
      toggleActions: 'play none none none'
    },
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power3.out'
  });

  // ── Init state ────────────────────────────────────────────────────────────
  goTo(0);
  track.style.cursor = 'grab';
}
