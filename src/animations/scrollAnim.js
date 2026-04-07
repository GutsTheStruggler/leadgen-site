/**
 * scrollAnim.js — GSAP ScrollTrigger animations for all sections below the hero.
 *
 * Hero scroll effects (particle dispersion, camera zoom) live in src/three/hero.js.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations() {
  _initStats();
  _initHowItWorks();
  _initServices();
  _initContact();
}

// ─── Stats strip ──────────────────────────────────────────────────────────────

function _initStats() {
  gsap.set('.stat-item', { opacity: 0, y: 40 });

  gsap.to('.stat-item', {
    scrollTrigger: {
      trigger: '#stats',
      start: 'top 75%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    y: 0,
    duration: 0.7,
    stagger: 0.15,
    ease: 'power2.out',
  });

  // CountUp — fires once
  ScrollTrigger.create({
    trigger: '#stats',
    start: 'top 70%',
    once: true,
    onEnter: () => {
      document.querySelectorAll('.stat-item').forEach(item => {
        const target    = parseFloat(item.dataset.count);
        const suffix    = item.dataset.suffix;
        const el        = item.querySelector('.stat-number');
        const isDecimal = target % 1 !== 0;

        gsap.to({ val: 0 }, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate: function () {
            el.textContent = isDecimal
              ? this.targets()[0].val.toFixed(1) + suffix
              : Math.round(this.targets()[0].val) + suffix;
          },
        });
      });
    },
  });
}

// ─── How It Works ─────────────────────────────────────────────────────────────

function _initHowItWorks() {
  gsap.set('.hiw-step', { opacity: 0, x: -60 });
  gsap.set('.section-header', { opacity: 0, y: 50 });

  gsap.to('.section-header', {
    scrollTrigger: {
      trigger: '#how-it-works',
      start: 'top 70%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power2.out',
  });

  document.querySelectorAll('.hiw-step').forEach(step => {
    gsap.to(step, {
      scrollTrigger: {
        trigger: step,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
      opacity: 1,
      x: 0,
      duration: 0.8,
      delay: 0.1,
      ease: 'power3.out',
    });
  });

  document.querySelectorAll('.step-number').forEach(num => {
    ScrollTrigger.create({
      trigger: num.closest('.hiw-step'),
      start: 'top 60%',
      end: 'bottom 40%',
      onEnter:     () => gsap.to(num, { webkitTextStrokeColor: 'rgba(108,99,255,0.9)', duration: 0.4 }),
      onLeave:     () => gsap.to(num, { webkitTextStrokeColor: 'rgba(108,99,255,0.2)', duration: 0.4 }),
      onEnterBack: () => gsap.to(num, { webkitTextStrokeColor: 'rgba(108,99,255,0.9)', duration: 0.4 }),
      onLeaveBack: () => gsap.to(num, { webkitTextStrokeColor: 'rgba(108,99,255,0.2)', duration: 0.4 }),
    });
  });
}

// ─── Services ─────────────────────────────────────────────────────────────────

function _initServices() {
  gsap.set('.service-card', { opacity: 0, y: 60 });

  gsap.to('.service-card', {
    scrollTrigger: {
      trigger: '#services',
      start: 'top 70%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
  });
}

// ─── Contact CTA ──────────────────────────────────────────────────────────────

function _initContact() {
  gsap.set('.contact-container > *', { opacity: 0, y: 40 });

  gsap.to('.contact-container > *', {
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 70%',
      toggleActions: 'play none none none',
    },
    opacity: 1,
    y: 0,
    duration: 0.7,
    stagger: 0.12,
    ease: 'power2.out',
  });

  // Form submit animation
  document.getElementById('contact-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const btn       = document.getElementById('submit-btn');
    const btnText   = btn.querySelector('.btn-text');
    const btnArrow  = btn.querySelector('.btn-arrow');
    const btnSuccess = btn.querySelector('.btn-success');

    gsap.to(btn, { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 });

    setTimeout(() => {
      btnText.style.display   = 'none';
      btnArrow.style.display  = 'none';
      btnSuccess.style.display = 'inline';
      gsap.from(btnSuccess, { opacity: 0, y: 10, duration: 0.4 });
      btn.style.background = 'linear-gradient(135deg, #1a8a5a, #00D4FF)';
    }, 200);
  });
}
