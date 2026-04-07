/**
 * hero.js — Three.js torus-knot particle field for the hero section.
 *
 * Features:
 *  - Two-layer particle system (3 000 purple + 1 500 cyan)
 *  - Continuous rotation on X/Y axes
 *  - Camera mouse-parallax (smooth lerp toward cursor)
 *  - ScrollTrigger: scale → 0, opacity → 0, camera.z → 12 on scroll
 *  - Mobile fallback: gradient CSS class instead of WebGL
 *  - GSAP entry animation baked in
 */

import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isMobile, isHighDPI } from '../utils/device.js';
import { colors, copy } from '../config.js';

gsap.registerPlugin(ScrollTrigger);

// ─── Module-level state ───────────────────────────────────────────────────────

let renderer, scene, camera;
let pointsPrimary, pointsSecondary;   // the two particle layers
let rafId = null;
let isDisposed = false;

// Normalised mouse position (-1 … +1)
const mouse = { x: 0, y: 0 };

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Initialise the Three.js scene, start the render loop,
 * register scroll effects, and run the GSAP entry animation.
 *
 * On mobile: applies a gradient fallback instead of booting WebGL.
 */
export function initHero() {
  const container = document.getElementById('hero-canvas-container');
  if (!container) return;

  // ── Mobile fallback ──────────────────────────────────────────────────────
  if (isMobile) {
    container.classList.add('hero-gradient-fallback');
    _runEntryAnimation();
    return;
  }

  // ── Renderer ─────────────────────────────────────────────────────────────
  renderer = new THREE.WebGLRenderer({
    antialias: !isHighDPI, // antialias only on non-retina (per spec)
    alpha: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0); // transparent — CSS bg shows through

  // Mount canvas as fixed overlay behind all content
  const canvas = renderer.domElement;
  canvas.style.position     = 'fixed';
  canvas.style.top          = '0';
  canvas.style.left         = '0';
  canvas.style.zIndex       = '0';
  canvas.style.pointerEvents = 'none';
  document.body.appendChild(canvas);

  // ── Scene ─────────────────────────────────────────────────────────────────
  scene = new THREE.Scene();
  scene.background = null;

  // ── Camera ────────────────────────────────────────────────────────────────
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  // ── Particle geometry ─────────────────────────────────────────────────────
  const knot = new THREE.TorusKnotGeometry(2, 0.5, 200, 20);
  const knotPositions = knot.attributes.position;

  function buildParticlePositions(count, scatter) {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const src = i % knotPositions.count;
      arr[i * 3]     = knotPositions.getX(src) + (Math.random() - 0.5) * scatter;
      arr[i * 3 + 1] = knotPositions.getY(src) + (Math.random() - 0.5) * scatter;
      arr[i * 3 + 2] = knotPositions.getZ(src) + (Math.random() - 0.5) * scatter;
    }
    return arr;
  }

  // Primary layer — 3 000 purple points
  const geo1 = new THREE.BufferGeometry();
  geo1.setAttribute('position', new THREE.BufferAttribute(buildParticlePositions(3000, 0.8), 3));
  const mat1 = new THREE.PointsMaterial({
    size: 0.015,
    color: new THREE.Color(colors.accentPrimary),
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  pointsPrimary = new THREE.Points(geo1, mat1);
  scene.add(pointsPrimary);

  // Secondary layer — 1 500 cyan points (smaller, more subtle)
  const geo2 = new THREE.BufferGeometry();
  geo2.setAttribute('position', new THREE.BufferAttribute(buildParticlePositions(1500, 0.8), 3));
  const mat2 = new THREE.PointsMaterial({
    size: 0.008,
    color: new THREE.Color(colors.accentSecondary),
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  pointsSecondary = new THREE.Points(geo2, mat2);
  scene.add(pointsSecondary);

  // Dispose the helper geometry — vertex data is already copied
  knot.dispose();

  // ── Resize handler ────────────────────────────────────────────────────────
  window.addEventListener('resize', _onResize);

  // ── Mouse handler ─────────────────────────────────────────────────────────
  window.addEventListener('mousemove', _onMouseMove);

  // ── ScrollTrigger: disperse particles on scroll ───────────────────────────
  // Drive scale, opacity, and camera depth as the user scrolls 0% → 40% of page.
  gsap.to([pointsPrimary.scale, pointsSecondary.scale], {
    x: 0, y: 0, z: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: '40%',
      scrub: 1.5,
    },
  });

  gsap.to([mat1, mat2], {
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: '40%',
      scrub: 1.5,
    },
  });

  gsap.to(camera.position, {
    z: 12,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: '40%',
      scrub: 1.5,
    },
  });

  // ── Start render loop ─────────────────────────────────────────────────────
  _animate();

  // ── Entry animation ───────────────────────────────────────────────────────
  _runEntryAnimation();
}

// ─── Private helpers ──────────────────────────────────────────────────────────

function _onResize() {
  if (isDisposed) return;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function _onMouseMove(e) {
  mouse.x = (e.clientX / window.innerWidth)  * 2 - 1;
  mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
}

function _animate() {
  if (isDisposed) return;
  rafId = requestAnimationFrame(_animate);

  // Continuous rotation
  pointsPrimary.rotation.x   += 0.0008;
  pointsPrimary.rotation.y   += 0.0012;
  pointsSecondary.rotation.x += 0.0008;
  pointsSecondary.rotation.y += 0.0012;

  // Camera mouse-parallax (smooth lerp)
  camera.position.x += (mouse.x * 0.3 - camera.position.x) * 0.05;
  camera.position.y += (-mouse.y * 0.3 - camera.position.y) * 0.05;
  camera.lookAt(scene.position);

  renderer.render(scene, camera);
}

/** GSAP staggered fade-up for hero text — runs on both desktop and mobile. */
function _runEntryAnimation() {
  const tl = gsap.timeline({ delay: 0.3, defaults: { ease: 'power3.out' } });

  gsap.set(['.hero-eyebrow', '.hero-headline', '.hero-sub', '.hero-cta'], {
    opacity: 0,
    y: 30,
  });

  tl.to('.hero-eyebrow',  { opacity: 1, y: 0, duration: 0.6 })
    .to('.hero-headline', { opacity: 1, y: 0, duration: 0.8 }, '-=0.3')
    .to('.hero-sub',      { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
    .to('.hero-cta',      { opacity: 1, y: 0, duration: 0.5 }, '-=0.3');
}

// ─── Cleanup ──────────────────────────────────────────────────────────────────

export function disposeHero() {
  isDisposed = true;
  cancelAnimationFrame(rafId);
  window.removeEventListener('resize',    _onResize);
  window.removeEventListener('mousemove', _onMouseMove);
  if (renderer) {
    pointsPrimary.geometry.dispose();
    pointsPrimary.material.dispose();
    pointsSecondary.geometry.dispose();
    pointsSecondary.material.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  }
}
