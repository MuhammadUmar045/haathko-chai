'use client';

import { useEffect, useRef, useState } from 'react';

/** True when the visitor's system asks for reduced motion. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

/* One shared, rAF-throttled scroll loop for every component. */
type Sub = (y: number) => void;
const subs = new Set<Sub>();
let bound = false;
let ticking = false;

function emit() {
  const y = window.scrollY;
  subs.forEach((fn) => fn(y));
}

function bind() {
  if (bound) return;
  bound = true;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { emit(); ticking = false; });
  }, { passive: true });
  window.addEventListener('resize', emit);
}

/** Call fn on every scroll frame (and once on mount). */
export function useScroll(fn: Sub, deps: unknown[] = []) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    bind();
    const sub: Sub = (y) => ref.current(y);
    subs.add(sub);
    sub(window.scrollY);
    return () => { subs.delete(sub); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Run fn once when the element first comes into view. */
export function useInView<T extends Element>(fn: () => void, threshold = 0.35) {
  const ref = useRef<T>(null);
  const cb = useRef(fn);
  cb.current = fn;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { cb.current(); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { cb.current(); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}

/** Seeded random, so generated drawings look the same on server and client. */
export function seeded(seed = 7) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
