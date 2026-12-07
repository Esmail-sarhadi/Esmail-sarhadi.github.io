import { useReducedMotion } from "../lib/hooks.jsx";

/* Lightweight replacement for framer-motion's whileInView: one shared
   IntersectionObserver, CSS does the animating. Children are always in the DOM
   and visible without JS, so nothing is hidden if scripting fails. */
import { useEffect, useRef, useState } from "react";

let io = null;
const cbs = new WeakMap();
function observer() {
  if (io || typeof IntersectionObserver === "undefined") return io;
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const fn = cbs.get(e.target);
        if (fn) fn();
        io.unobserve(e.target);
      }
    },
    { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
  );
  return io;
}

/**
 * <Reveal delay={0.1} y={24}> ... </Reveal>
 * as="div" | "section" | "article" | ...   once: unobserve after reveal (default)
 */
export function Reveal({ as: Tag = "div", delay = 0, y = 22, x = 0, scale = 1, duration = 0.7, className = "", style, children, ...rest }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      setSeen(true);
      return;
    }
    const o = observer();
    if (!o) {
      setSeen(true);
      return;
    }
    // Already on screen at mount (e.g. the hero, or after a filter re-layout):
    // reveal on the next frame so the transition still plays.
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) {
      const id = requestAnimationFrame(() => setSeen(true));
      return () => cancelAnimationFrame(id);
    }
    cbs.set(el, () => setSeen(true));
    o.observe(el);
    return () => {
      o.unobserve(el);
      cbs.delete(el);
    };
  }, [reduce]);
  const hidden = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: seen || reduce ? 1 : 0,
        transform: seen || reduce ? "none" : hidden,
        transition: reduce ? "none" : `opacity ${duration}s cubic-bezier(.2,.8,.2,1) ${delay}s, transform ${duration}s cubic-bezier(.2,.8,.2,1) ${delay}s`,
        willChange: seen ? "auto" : "opacity, transform",
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function useReduced() {
  return useReducedMotion();
}
