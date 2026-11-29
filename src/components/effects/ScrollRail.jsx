import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* A sideways scroll area with its own scroll bar, edge fades and drag to pan */
export function ScrollRail({ children, scrollerRef, label, controlsId }) {
  const track = useRef(null);
  const pan = useRef(null);
  const grip = useRef(null);
  const [view, setView] = useState({ overflow: false, at: 0, size: 1 });

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;

    const measure = () => {
      const spare = el.scrollWidth - el.clientWidth;
      setView({
        overflow: spare > 1,
        at: spare > 1 ? Math.min(1, Math.max(0, el.scrollLeft / spare)) : 0,
        size: el.clientWidth / el.scrollWidth,
      });
    };

    measure();
    el.addEventListener('scroll', measure, { passive: true });
    const watcher = new ResizeObserver(measure);
    watcher.observe(el);
    if (el.firstElementChild) watcher.observe(el.firstElementChild);
    return () => {
      el.removeEventListener('scroll', measure);
      watcher.disconnect();
    };
  }, [scrollerRef]);

  const spare = () => scrollerRef.current.scrollWidth - scrollerRef.current.clientWidth;
  const jump = (left, smooth) =>
    scrollerRef.current.scrollTo({ left, behavior: smooth ? 'smooth' : 'instant' });
  const nudge = (direction) =>
    scrollerRef.current.scrollBy({
      left: direction * scrollerRef.current.clientWidth * 0.6,
      behavior: 'smooth',
    });

  // dragging the thumb, or pressing anywhere on the track
  const moveThumb = (e) => {
    const rect = track.current.getBoundingClientRect();
    const thumb = rect.width * view.size;
    const share = (e.clientX - rect.left - grip.current) / (rect.width - thumb);
    jump(Math.min(1, Math.max(0, share)) * spare(), false);
  };

  const startThumb = (e) => {
    const rect = track.current.getBoundingClientRect();
    const thumb = rect.width * view.size;
    const thumbLeft = rect.left + view.at * (rect.width - thumb);
    const inside = e.clientX >= thumbLeft && e.clientX <= thumbLeft + thumb;
    grip.current = inside ? e.clientX - thumbLeft : thumb / 2;
    e.currentTarget.setPointerCapture(e.pointerId);
    moveThumb(e);
  };

  const onKey = (e) => {
    const moves = { ArrowLeft: () => nudge(-0.5), ArrowRight: () => nudge(0.5), Home: () => jump(0, true), End: () => jump(spare(), true) };
    if (!moves[e.key]) return;
    e.preventDefault();
    moves[e.key]();
  };

  // drag the empty canvas to move around; touch screens already swipe
  const startPan = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !view.overflow) return;
    if (e.target.closest('.board-node, button, a')) return;
    pan.current = { x: e.clientX, left: scrollerRef.current.scrollLeft };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const movePan = (e) => {
    if (pan.current) jump(pan.current.left - (e.clientX - pan.current.x), false);
  };
  const endPan = () => {
    pan.current = null;
  };

  const classes = [
    'h-scroll',
    view.overflow && view.at > 0.01 ? 'fade-left' : '',
    view.overflow && view.at < 0.99 ? 'fade-right' : '',
  ].join(' ');

  return (
    <div className={classes}>
      <div className="h-scroll-view">
        <div
          id={controlsId}
          ref={scrollerRef}
          className={`board-scroll ${view.overflow ? 'is-pannable' : ''}`}
          onPointerDown={startPan}
          onPointerMove={movePan}
          onPointerUp={endPan}
          onPointerCancel={endPan}
        >
          {children}
        </div>
      </div>

      {view.overflow && (
        <div className="h-rail">
          <button type="button" className="h-rail-btn" onClick={() => nudge(-1)} disabled={view.at <= 0.01} aria-label="Scroll left">
            <ChevronLeft size={16} strokeWidth={1.5} />
          </button>
          <div
            ref={track}
            className="h-rail-track"
            role="scrollbar"
            tabIndex={0}
            aria-label={label}
            aria-controls={controlsId}
            aria-orientation="horizontal"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(view.at * 100)}
            onKeyDown={onKey}
            onPointerDown={startThumb}
            onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && moveThumb(e)}
          >
            <span
              className="h-rail-thumb"
              style={{ width: `${view.size * 100}%`, left: `${view.at * (1 - view.size) * 100}%` }}
            />
          </div>
          <button type="button" className="h-rail-btn" onClick={() => nudge(1)} disabled={view.at >= 0.99} aria-label="Scroll right">
            <ChevronRight size={16} strokeWidth={1.5} />
          </button>
        </div>
      )}
    </div>
  );
}
