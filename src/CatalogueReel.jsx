import React, { useEffect, useRef, useState } from 'react';
import './catalogue-reel.css';

const motionQuery = '(prefers-reduced-motion: no-preference)';

export default function CatalogueReel({ items, renderCard, paused, suspended }) {
  const [motion, setMotion] = useState(() => window.matchMedia(motionQuery).matches);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const controls = useRef(null);
  const state = useRef({ paused, suspended });

  useEffect(() => {
    const preference = window.matchMedia(motionQuery);
    const update = () => setMotion(preference.matches);
    if (['#work', '#catalogue'].includes(window.location.hash)) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    state.current = { paused, suspended };
    controls.current?.update();
  }, [paused, suspended]);

  useEffect(() => {
    if (!motion) return;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const cards = [...track.children];
    let width = 0;
    let pitch = 0;
    let cardWidth = 0;
    let offset = 0;
    let velocity = 0;
    let inView = false;
    let hovered = false;
    let keyboardFocus = false;
    let pointer = null;
    let blockClick = false;
    let frame = 0;
    let lastTime = 0;

    function draw() {
      const period = pitch * items.length;
      if (!period) return;
      offset = ((offset % period) + period) % period;
      track.style.transform = `translate3d(${-offset}px,0,0)`;
      cards.forEach((card, index) => {
        const x = index * pitch + cardWidth / 2 - offset;
        const position = Math.max(-1, Math.min(1, (x - width / 2) / (width / 2)));
        const edge = position ** 2;
        card.style.transform = `perspective(1000px) rotateY(${-12 * position}deg) scaleY(${1 + edge * .07})`;
      });
    }

    function canAdvance() {
      const { paused: stopped, suspended: hidden } = state.current;
      return inView && !document.hidden && !hidden && !stopped && !pointer && !keyboardFocus &&
        (Math.abs(velocity) > .025 || !hovered);
    }

    function schedule() {
      if (!frame && canAdvance()) frame = requestAnimationFrame(advance);
    }

    function advance(now) {
      frame = 0;
      if (!canAdvance()) {
        lastTime = 0;
        return;
      }
      const elapsed = lastTime ? Math.min(32, now - lastTime) : 0;
      lastTime = now;
      const drift = hovered ? 0 : Math.min(43, Math.max(21, width * .027)) / 1000;
      offset += (drift + velocity) * elapsed;
      velocity *= Math.exp(-elapsed / 290);
      if (Math.abs(velocity) <= .025) velocity = 0;
      draw();
      schedule();
      if (!frame) lastTime = 0;
    }

    function measure() {
      width = viewport.clientWidth;
      const previous = pitch;
      cardWidth = Number.parseFloat(getComputedStyle(cards[0]).width);
      pitch = cardWidth + Number.parseFloat(getComputedStyle(track).columnGap);
      if (previous) offset *= pitch / previous;
      draw();
    }

    function pointerdown(event) {
      if (!event.isPrimary || event.button !== 0) return;
      blockClick = false;
      velocity = 0;
      pointer = { id: event.pointerId, startX: event.clientX, startY: event.clientY, x: event.clientX, time: performance.now(), dragging: false };
    }

    function pointermove(event) {
      if (!pointer || pointer.id !== event.pointerId) return;
      const dx = event.clientX - pointer.startX;
      if (!pointer.dragging) {
        if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(event.clientY - pointer.startY)) return;
        pointer.dragging = true;
        viewport.setPointerCapture(event.pointerId);
        viewport.classList.add('reel-dragging');
      }
      const now = performance.now();
      const delta = pointer.x - event.clientX;
      offset += delta;
      velocity = Math.max(-1.8, Math.min(1.8, delta / Math.max(10, now - pointer.time)));
      pointer.x = event.clientX;
      pointer.time = now;
      draw();
    }

    function pointerend(event) {
      if (!pointer || event.pointerId !== pointer.id) return;
      // Touch first captures on the card, then the rail takes over for the drag.
      if (event.type === 'lostpointercapture' && event.target !== viewport) return;
      blockClick = pointer.dragging;
      if (event.type !== 'pointerup' || performance.now() - pointer.time > 100) velocity = 0;
      pointer = null;
      viewport.classList.remove('reel-dragging');
      schedule();
    }

    function click(event) {
      if (blockClick && event.detail > 0) {
        event.preventDefault();
        event.stopPropagation();
        blockClick = false;
      }
    }

    function focus(event) {
      if (!event.target.matches(':focus-visible')) return;
      const index = cards.indexOf(event.target.closest('.catalogue-reel-item'));
      if (index < 0) return;
      keyboardFocus = true;
      velocity = 0;
      offset = width >= pitch * 2.5 ? 0 : index * pitch;
      viewport.scrollLeft = 0;
      draw();
    }

    function blur(event) {
      if (viewport.contains(event.relatedTarget)) return;
      keyboardFocus = false;
      schedule();
    }

    function enter(event) {
      if (event.pointerType === 'mouse') hovered = true;
    }

    function leave(event) {
      hovered = false;
      if (pointer && !pointer.dragging) pointerend(event);
      schedule();
    }

    const listen = {
      pointerdown, pointermove, pointerup: pointerend, pointercancel: pointerend,
      lostpointercapture: pointerend, pointerenter: enter, pointerleave: leave,
      click, focusin: focus, focusout: blur,
    };
    for (const [event, handler] of Object.entries(listen)) viewport.addEventListener(event, handler, event === 'click');

    const resize = new ResizeObserver(measure);
    resize.observe(viewport);
    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) viewport.classList.add('reel-visible');
      schedule();
    }, { threshold: .08 });
    intersection.observe(viewport);
    document.addEventListener('visibilitychange', schedule);
    measure();

    controls.current = {
      update() {
        if (state.current.paused || state.current.suspended) velocity = 0;
        schedule();
      },
    };

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      document.removeEventListener('visibilitychange', schedule);
      for (const [event, handler] of Object.entries(listen)) viewport.removeEventListener(event, handler, event === 'click');
      controls.current = null;
    };
  }, [motion, items.length]);

  if (!motion) {
    return <div className="catalogue-list">{items.map(item => renderCard(item, false))}</div>;
  }

  return (
    <div className="catalogue-reel" ref={viewportRef}>
      <div className="catalogue-list catalogue-reel-track" ref={trackRef}>
        {[false, true].flatMap(duplicate => items.map(item => (
          <div className="catalogue-reel-item" key={`${item.id}-${duplicate}`} aria-hidden={duplicate || undefined}>
            {renderCard(item, duplicate)}
          </div>
        )))}
      </div>
    </div>
  );
}
