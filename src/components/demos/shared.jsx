import React, { useCallback, useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play, RotateCcw, ArrowUpRight } from 'lucide-react';
import { FEATURES } from '../../data/features';

export const EASE = [0.22, 1, 0.36, 1];

/* Plays a demo once when it scrolls into view. No looping. */
export function useTimeline(total, ms = 2400) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [step, setStep] = useState(reduced ? total - 1 : 0);
  const [playing, setPlaying] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (inView && !reduced && !started.current) {
      started.current = true;
      setPlaying(true);
    }
  }, [inView, reduced]);

  useEffect(() => {
    if (!playing || !inView) return undefined;
    const t = setTimeout(() => {
      if (step >= total - 1) setPlaying(false);
      else setStep(step + 1);
    }, ms);
    return () => clearTimeout(t);
  }, [playing, inView, step, total, ms]);

  const goTo = useCallback((i) => {
    started.current = true;
    setPlaying(false);
    setStep(i);
  }, []);

  const toggle = () => {
    started.current = true;
    if (playing) setPlaying(false);
    else {
      if (step >= total - 1) setStep(0);
      setPlaying(true);
    }
  };

  return { ref, step, playing, goTo, toggle, done: step >= total - 1 };
}

/* Types text while `active`; shows it whole otherwise */
export function Typed({ text, active, delay = 0, speed = 22 }) {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(active && !reduced ? 0 : text.length);

  useEffect(() => {
    if (!active || reduced) {
      setCount(text.length);
      return undefined;
    }
    setCount(0);
    let timer;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        setCount((c) => {
          if (c >= text.length) clearInterval(timer);
          return Math.min(c + 1, text.length);
        });
      }, speed);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [text, active, delay, speed, reduced]);

  return (
    <>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <span className="sr-only">{text}</span>
    </>
  );
}

/* A number that tweens to its new value */
export function CountUp({ value, format = (n) => Math.round(n).toLocaleString('en-US') }) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(value);
  const from = useRef(value);

  useEffect(() => {
    if (reduced) {
      from.current = value;
      setShown(value);
      return undefined;
    }
    const controls = animate(from.current, value, {
      duration: 0.8,
      ease: EASE,
      onUpdate: (v) => {
        from.current = v;
        setShown(v);
      },
    });
    return () => controls.stop();
  }, [value, reduced]);

  return <>{format(shown)}</>;
}

export function DemoBlock({ id, name, title, text, links = [], steps, timeline, note, children }) {
  return (
    <article id={`demo-${id}`} className="demo" ref={timeline.ref}>
      <header className="demo-head">
        <div>
          <p className="demo-name">{name}</p>
          <h3 className="demo-title">{title}</h3>
          <p className="demo-text">{text}</p>
        </div>
        {links.length > 0 && (
          <div className="demo-links">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                {l.label}
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="demo-stage">{children}</div>

      <div className="demo-controls">
        <button type="button" className="btn btn-secondary demo-play" onClick={timeline.toggle}>
          {timeline.playing ? (
            <Pause size={16} strokeWidth={1.5} />
          ) : timeline.done ? (
            <RotateCcw size={16} strokeWidth={1.5} />
          ) : (
            <Play size={16} strokeWidth={1.5} />
          )}
          {timeline.playing ? 'Pause' : timeline.done ? 'Replay' : 'Play'}
        </button>
        <ol className="demo-steps">
          {steps.map((label, i) => (
            <li key={label}>
              <button
                type="button"
                className={`demo-step ${timeline.step === i ? 'mark is-current' : ''} ${
                  i < timeline.step ? 'is-done' : ''
                }`}
                aria-current={timeline.step === i ? 'step' : undefined}
                onClick={() => timeline.goTo(i)}
              >
                {label}
              </button>
            </li>
          ))}
        </ol>
      </div>

      {note && <p className="demo-note">{note}</p>}

      <ul className="feature-grid">
        {(FEATURES[id] || []).map((f) => (
          <li key={f.title} className="feature-card">
            <span className="feature-icon">
              <f.icon size={18} strokeWidth={1.5} />
            </span>
            <strong>{f.title}</strong>
            <p>{f.text}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
