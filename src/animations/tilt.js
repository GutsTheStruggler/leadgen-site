/**
 * tilt.js — Vanilla JS 3D tilt effect for .service-card elements.
 * No library dependency. Desktop only (pointer: fine).
 */

export function initTilt() {
  // Skip on touch devices
  if (!window.matchMedia('(pointer: fine)').matches) return;

  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect    = card.getBoundingClientRect();
      const x       = e.clientX - rect.left;
      const y       = e.clientY - rect.top;
      const centerX = rect.width  / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) *  8;

      card.style.transform =
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform =
        `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
    });
  });
}
