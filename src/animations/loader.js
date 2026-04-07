/**
 * loader.js — Animated loading screen.
 *
 * First visit:  counts 0→100 (~2.2s) with eased progress bar,
 *               then splits into two panels that fly off screen
 *               before handing control to the rest of the app.
 *
 * Same session: sessionStorage flag detected → overlay hidden instantly,
 *               onComplete called immediately.
 *
 * Single named export: initLoader(onComplete)
 */

import gsap from 'gsap';

export function initLoader(onComplete) {
  const loader = document.getElementById('loader');

  // ── Session skip ─────────────────────────────────────────────────────────
  if (sessionStorage.getItem('loader_shown')) {
    loader.style.display = 'none';
    onComplete();
    return;
  }

  // ── Element refs ──────────────────────────────────────────────────────────
  const counter      = document.querySelector('.loader-counter');
  const barFill      = document.querySelector('.loader-bar-fill');
  const panelTop     = document.querySelector('.loader-panel--top');
  const panelBot     = document.querySelector('.loader-panel--bottom');
  const loaderContent = document.querySelector('.loader-content');

  // ── Count object for GSAP to tween ───────────────────────────────────────
  const count = { val: 0 };

  // ── Main timeline ─────────────────────────────────────────────────────────
  const tl = gsap.timeline({
    onComplete: () => {
      // Remove loader from DOM entirely so it never blocks interaction
      loader.remove();
      // Mark session so next visit skips instantly
      sessionStorage.setItem('loader_shown', '1');
      // Hand control to the rest of the app
      onComplete();
    }
  });

  // 1. Count 0 → 100  (~2.2s, eased)
  tl.to(count, {
    val: 100,
    duration: 2.2,
    ease: 'power2.inOut',
    onUpdate() {
      const v = Math.round(count.val);
      counter.textContent = v;
      barFill.style.width = v + '%';
    }
  });

  // 2. Pause at 100 before exit
  tl.to({}, { duration: 0.3 });

  // 3. Fade out counter + title (simultaneous with panel split)
  tl.to(loaderContent, {
    opacity: 0,
    duration: 0.3,
    ease: 'power2.in'
  });

  // 4. Top panel flies up  |  bottom panel flies down  (simultaneous)
  tl.to(panelTop, {
    yPercent: -100,
    duration: 0.9,
    ease: 'expo.inOut'
  }, '<');

  tl.to(panelBot, {
    yPercent: 100,
    duration: 0.9,
    ease: 'expo.inOut'
  }, '<');
}
