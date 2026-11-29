import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const TRAIL = 8;
const LINKS = 'a, button, [role="tab"], [role="scrollbar"], label, select, summary, .product-card';
const TEXT = 'input:not([type="button"]):not([type="checkbox"]), textarea, [contenteditable="true"]';
const GRAB = '.board-node, .h-rail-thumb, .board-scroll.is-pannable';

/* A glowing pointer with a spinning ring and a comet tail, for mouse users only */
export function CustomCursor() {
  const root = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const el = root.current;
    const html = document.documentElement;
    const dot = el.querySelector('.cursor-dot');
    const ring = el.querySelector('.cursor-ring');
    const tail = Array.from(el.querySelectorAll('.cursor-tail'));

    const target = { x: 0, y: 0 };
    const lagging = { x: 0, y: 0 };
    const chain = tail.map(() => ({ x: 0, y: 0 }));
    let frame = null;
    let visible = false;

    const place = (node, p) => {
      node.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
    };

    // runs only while something is still catching up with the pointer
    const tick = () => {
      const ease = reduced ? 1 : 0.22;
      lagging.x += (target.x - lagging.x) * ease;
      lagging.y += (target.y - lagging.y) * ease;
      place(ring, lagging);

      let lead = target;
      let moving = Math.abs(target.x - lagging.x) + Math.abs(target.y - lagging.y) > 0.2;
      chain.forEach((p, i) => {
        p.x += (lead.x - p.x) * 0.38;
        p.y += (lead.y - p.y) * 0.38;
        moving = moving || Math.abs(lead.x - p.x) + Math.abs(lead.y - p.y) > 0.2;
        place(tail[i], p);
        lead = p;
      });

      frame = moving ? requestAnimationFrame(tick) : null;
    };

    const show = () => {
      if (visible) return;
      visible = true;
      Object.assign(lagging, target);
      chain.forEach((p) => Object.assign(p, target));
      html.classList.add('has-cursor');
      el.classList.add('is-visible');
    };

    const hide = () => {
      visible = false;
      html.classList.remove('has-cursor');
      el.classList.remove('is-visible', 'is-down');
    };

    // the cursor takes the colors of whichever app it is over
    const describe = (node) => {
      if (!(node instanceof Element)) return;
      let mode = 'default';
      if (node.closest(TEXT)) mode = 'text';
      else if (node.closest(GRAB)) mode = 'grab';
      else if (node.closest(LINKS)) mode = 'link';
      el.dataset.mode = mode;

      const style = getComputedStyle(node);
      const first = style.getPropertyValue('--a1').trim();
      const second = style.getPropertyValue('--a2').trim();
      el.style.setProperty('--c1', first || '#ffb020');
      el.style.setProperty('--c2', second || '#ec4899');
    };

    const move = (e) => {
      if (e.pointerType !== 'mouse') {
        hide();
        return;
      }
      target.x = e.clientX;
      target.y = e.clientY;
      show();
      place(dot, target);
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const over = (e) => describe(e.target);

    const down = (e) => {
      if (e.pointerType !== 'mouse') return;
      el.classList.add('is-down');
      if (reduced) return;
      const burst = document.createElement('span');
      burst.className = 'cursor-burst';
      burst.style.left = `${e.clientX}px`;
      burst.style.top = `${e.clientY}px`;
      for (let i = 0; i < 10; i++) {
        const spark = document.createElement('i');
        spark.style.setProperty('--turn', `${i * 36}deg`);
        burst.appendChild(spark);
      }
      el.appendChild(burst);
      setTimeout(() => burst.remove(), 700);
    };

    const up = () => el.classList.remove('is-down');

    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, { passive: true });
    document.addEventListener('pointerdown', down, true);
    document.addEventListener('pointerup', up, true);
    html.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);

    return () => {
      cancelAnimationFrame(frame);
      hide();
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerdown', down, true);
      document.removeEventListener('pointerup', up, true);
      html.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
    };
  }, [enabled, reduced]);

  if (!enabled) return null;

  return (
    <div className="cursor" ref={root} aria-hidden="true">
      {!reduced &&
        Array.from({ length: TRAIL }, (_, i) => (
          <span key={i} className="cursor-tail" style={{ '--i': i }}>
            <i />
          </span>
        ))}
      <span className="cursor-ring">
        <i />
        <b>Drag</b>
      </span>
      <span className="cursor-dot">
        <i />
      </span>
    </div>
  );
}
