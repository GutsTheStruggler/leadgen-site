// OG image generator — run with: node scripts/generate-og.js
// Requires: npm install canvas
// Output: public/og-image.png (1200×630)

import { createCanvas } from 'canvas';
import { writeFileSync, mkdirSync } from 'fs';

const canvas = createCanvas(1200, 630);
const ctx = canvas.getContext('2d');

// ── Background ─────────────────────────────────────────────────────────────
ctx.fillStyle = '#080810';
ctx.fillRect(0, 0, 1200, 630);

// ── Purple radial gradient — top-left glow ─────────────────────────────────
const grad = ctx.createRadialGradient(300, 200, 0, 300, 200, 500);
grad.addColorStop(0, 'rgba(108,99,255,0.3)');
grad.addColorStop(1, 'transparent');
ctx.fillStyle = grad;
ctx.fillRect(0, 0, 1200, 630);

// ── Cyan radial gradient — bottom-right glow ───────────────────────────────
const grad2 = ctx.createRadialGradient(1000, 500, 0, 1000, 500, 400);
grad2.addColorStop(0, 'rgba(0,212,255,0.12)');
grad2.addColorStop(1, 'transparent');
ctx.fillStyle = grad2;
ctx.fillRect(0, 0, 1200, 630);

// ── Logo mark — purple rounded square with "L" ────────────────────────────
const lx = 80, ly = 80, ls = 60, lr = 14;
ctx.beginPath();
ctx.roundRect(lx, ly, ls, ls, lr);
ctx.fillStyle = '#6C63FF';
ctx.fill();
ctx.fillStyle = '#FFFFFF';
ctx.font = 'bold 40px system-ui, sans-serif';
ctx.fillText('L', lx + 14, ly + 44);

// ── Site name beside logo ─────────────────────────────────────────────────
ctx.fillStyle = '#F0F0FF';
ctx.font = 'bold 28px system-ui, sans-serif';
ctx.fillText('LEADGEN', lx + 76, ly + 40);

// ── Main headline ─────────────────────────────────────────────────────────
ctx.fillStyle = '#F0F0FF';
ctx.font = 'bold 80px system-ui, sans-serif';
ctx.fillText('We turn attention', 80, 290);
ctx.fillText('into pipeline.', 80, 385);

// ── Gradient accent on "pipeline." ────────────────────────────────────────
const textGrad = ctx.createLinearGradient(80, 0, 680, 0);
textGrad.addColorStop(0, '#6C63FF');
textGrad.addColorStop(1, '#00D4FF');
ctx.fillStyle = textGrad;
ctx.font = 'bold 80px system-ui, sans-serif';
ctx.fillText('into pipeline.', 80, 385);

// ── Subtitle ──────────────────────────────────────────────────────────────
ctx.fillStyle = '#8888AA';
ctx.font = '30px system-ui, sans-serif';
ctx.fillText('Génération de Leads B2B de Précision', 80, 450);

// ── Accent divider line ───────────────────────────────────────────────────
const lineGrad = ctx.createLinearGradient(80, 0, 560, 0);
lineGrad.addColorStop(0, '#6C63FF');
lineGrad.addColorStop(1, '#00D4FF');
ctx.strokeStyle = lineGrad;
ctx.lineWidth = 3;
ctx.beginPath();
ctx.moveTo(80, 480);
ctx.lineTo(480, 480);
ctx.stroke();

// ── URL footer ────────────────────────────────────────────────────────────
ctx.fillStyle = 'rgba(108,99,255,0.8)';
ctx.font = '22px system-ui, monospace';
ctx.fillText('leadgen-site-zeta.vercel.app', 80, 570);

// ── Write file ────────────────────────────────────────────────────────────
mkdirSync('public', { recursive: true });
writeFileSync('public/og-image.png', canvas.toBuffer('image/png'));
console.log('✅ OG image generated → public/og-image.png (1200×630)');
