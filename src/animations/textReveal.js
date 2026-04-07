/**
 * textReveal.js — Word-by-word slide-up reveal for section titles.
 *
 * Implements a lightweight SplitText alternative:
 *  - Each word gets a .word-wrap (overflow:hidden) + .word (translateY:110%)
 *  - GSAP animates .word to 0% with stagger
 *  - Hero headline: hero.js's container tween is killed so only words animate
 *  - Section titles: independent ScrollTrigger per element
 *  - Eyebrows: simple fade + slide (no split needed)
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Splits element text into per-word spans and returns the inner .word nodes. */
function splitWords(el) {
  // innerText preserves <br> as \n — normalise to spaces before splitting
  const text = el.innerText.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
  el.innerHTML = text
    .split(' ')
    .map(word =>
      `<span class="word-wrap" style="display:inline-block; overflow:hidden; vertical-align:bottom;">` +
        `<span class="word" style="display:inline-block; transform:translateY(110%);">` +
          `${word}&nbsp;` +
        `</span>` +
      `</span>`
    )
    .join('');
  return el.querySelectorAll('.word');
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export function initTextReveal() {

  // ── Hero headline ───────────────────────────────────────────────────────────
  // hero.js already has a tween on .hero-headline (opacity 0→1, y 30→0).
  // Kill it and let only the split words animate so there's no double motion.
  const heroHeadline = document.querySelector('.hero-headline');
  if (heroHeadline) {
    gsap.killTweensOf(heroHeadline);
    gsap.set(heroHeadline, { opacity: 1, y: 0 }); // container is immediately visible

    const heroWords = splitWords(heroHeadline);
    gsap.set(heroWords, { y: '110%' });

    gsap.to(heroWords, {
      y: '0%',
      duration: 1,
      stagger: 0.07,
      ease: 'power4.out',
      delay: 0.5,   // matches overall hero entry feel
    });
  }

  // ── Section titles (scroll-triggered) ──────────────────────────────────────
  document.querySelectorAll('.section-title, .contact-title').forEach(el => {
    const words = splitWords(el);
    // Start hidden — will be revealed by the ScrollTrigger below
    gsap.set(words, { y: '110%' });

    gsap.to(words, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      y: '0%',
      duration: 0.9,
      stagger: 0.06,
      ease: 'power4.out',
      delay: 0.1,
    });
  });

  // ── Eyebrow labels: simple fade + slide (no split needed) ──────────────────
  gsap.utils.toArray('.section-eyebrow').forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 16,
      duration: 0.6,
      ease: 'power2.out',
    });
  });
}
