import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { PRODUCTS, KIT_CHAINS } from '../../data/products';
import { ProductIcon } from '../CrownLogo';

const COLORS = ['#ffb020', '#ff4d8d', '#8b5cf6', '#22d3ee', '#34d399'];

/* Aurora light plus a particle network that reacts to the pointer */
export function Aurora() {
  const canvas = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext('2d');
    const pointer = { x: -999, y: -999 };
    let width = 0;
    let height = 0;
    let dots = [];
    let frame;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      el.width = width * ratio;
      el.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(90, Math.round((width * height) / 16000));
      dots = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
        color: COLORS[i % COLORS.length],
      }));
    };

    const line = (a, b, strength) => {
      ctx.globalAlpha = strength;
      ctx.strokeStyle = a.color || '#8b5cf6';
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      dots.forEach((d, i) => {
        if (!reduced) {
          d.x = (d.x + d.vx + width) % width;
          d.y = (d.y + d.vy + height) % height;
        }
        ctx.globalAlpha = 0.8;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < dots.length; j++) {
          const gap = Math.hypot(d.x - dots[j].x, d.y - dots[j].y);
          if (gap < 120) line(d, dots[j], (1 - gap / 120) * 0.22);
        }
        const near = Math.hypot(d.x - pointer.x, d.y - pointer.y);
        if (near < 180) line(d, pointer, (1 - near / 180) * 0.6);
      });
      if (!reduced) frame = requestAnimationFrame(draw);
    };

    const move = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onResize = () => {
      resize();
      if (reduced) draw();
    };

    resize();
    draw();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', move);
    };
  }, [reduced]);

  return (
    <div className="aurora" aria-hidden="true">
      <span className="aurora-blob b1" />
      <span className="aurora-blob b2" />
      <span className="aurora-blob b3" />
      <span className="aurora-blob b4" />
      <span className="aurora-blob b5" />
      <canvas ref={canvas} />
    </div>
  );
}

const REVEAL =
  '.section-header-row, .product-card, .demo-head, .demo-stage, .demo-controls, .eco-item, .hub-card, .feature-card, .dev-card, .footer-cta, .footer-grid > *';
const SPOTLIGHT = '.product-card, .hero-stat-item, .demo-stage, .hub-card, .feature-card, .dev-card';
const TILT = '.product-card, .hero-terminal, .feature-card, .dev-project';

/* Scroll reveals, cursor spotlight and 3D tilt, using attributes React leaves alone */
export function useInteractiveEffects() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;

    const seen = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            e.target.style.setProperty('--delay', `${Math.min(i, 6) * 80}ms`);
            e.target.dataset.reveal = 'in';
            seen.unobserve(e.target);
          });
      },
      { threshold: 0.08 }
    );

    document.querySelectorAll(REVEAL).forEach((el) => {
      el.dataset.reveal = 'wait';
      seen.observe(el);
    });

    let tilted = null;
    const reset = () => {
      if (!tilted) return;
      tilted.style.removeProperty('--rx');
      tilted.style.removeProperty('--ry');
      tilted = null;
    };

    const move = (e) => {
      if (e.pointerType === 'touch' || !(e.target instanceof Element)) return;
      const spot = e.target.closest(SPOTLIGHT);
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
        spot.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
      const card = e.target.closest(TILT);
      if (card !== tilted) reset();
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
        card.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 8}deg`);
        tilted = card;
      }
    };

    document.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);
    return () => {
      seen.disconnect();
      document.querySelectorAll('[data-reveal]').forEach((el) => delete el.dataset.reveal);
      document.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', reset);
    };
  }, [reduced]);
}

const ROLES = [
  'databases in C++',
  'phone to laptop bridges',
  'Android nutrition apps',
  'Web3 developer tools',
  'system design canvases',
  'expense & wealth trackers',
];

export function RotatingRole() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(t);
  }, [reduced]);

  return (
    <p className="role-line">
      <span className="role-live" />
      Prince Maurya builds{' '}
      <span className="role-window">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={ROLES[index]}
            className="role-word"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
          >
            {ROLES[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}

export function AnimatedTitle({ text }) {
  return (
    <h1 className="hero-title">
      {text.split(' ').map((word, i) => (
        <React.Fragment key={`${word}-${i}`}>
          <span className="title-word" style={{ '--i': i }}>
            {word}
          </span>{' '}
        </React.Fragment>
      ))}
    </h1>
  );
}

export function OrbitIcons() {
  return (
    <div className="orbit" aria-hidden="true">
      {PRODUCTS.map((p, i) => (
        <span key={p.id} className={`orbit-chip o${i + 1}`}>
          <ProductIcon id={p.id} size={48} />
        </span>
      ))}
    </div>
  );
}

const TECH = [
  'C++17',
  'Binary .tbl storage',
  'Android',
  'Firebase Cloud Messaging',
  'Firebase Realtime DB',
  'AI nutrition prediction',
  'Hardhat',
  'Ethers.js',
  'Viem',
  'Wagmi',
  'React',
  'TypeScript',
  'Tailwind CSS',
  ...KIT_CHAINS,
];

export function Marquee() {
  return (
    <div className="marquee" aria-label={`Technology used: ${TECH.join(', ')}`}>
      {[false, true].map((reverse) => (
        <div key={String(reverse)} className={`marquee-row ${reverse ? 'is-reverse' : ''}`} aria-hidden="true">
          {[0, 1].map((copy) => (
            <ul key={copy}>
              {(reverse ? [...TECH].reverse() : TECH).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}
