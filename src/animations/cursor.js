/**
 * cursor.js — Custom cursor: small white dot + lagging purple ring.
 * Skip on touch/coarse-pointer devices (phones, tablets).
 */

export function initCursor() {
  // Touch devices keep their native cursor behaviour
  if (window.matchMedia('(pointer: coarse)').matches) return;

  // ── DOM elements ────────────────────────────────────────────────────────────
  const cursorDot  = document.createElement('div');
  const cursorRing = document.createElement('div');
  cursorDot.className  = 'cursor-dot';
  cursorRing.className = 'cursor-ring';
  document.body.appendChild(cursorDot);
  document.body.appendChild(cursorRing);

  // ── Position state ──────────────────────────────────────────────────────────
  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  // Dot snaps instantly to cursor position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  // Ring follows with lerp (0.12 factor = slight drag)
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // ── Hover states on interactive elements ────────────────────────────────────
  const interactives = document.querySelectorAll(
    'a, button, .service-card, .hero-cta, .nav-cta, input, .submit-btn'
  );

  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorDot.classList.add('cursor-hover');
      cursorRing.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
      cursorDot.classList.remove('cursor-hover');
      cursorRing.classList.remove('cursor-hover');
    });
  });

  // ── Hide default OS cursor ───────────────────────────────────────────────────
  document.body.style.cursor = 'none';
  interactives.forEach(el => { el.style.cursor = 'none'; });
}
