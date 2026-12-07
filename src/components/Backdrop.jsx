import { useEffect, useRef } from "react";
import { useReducedMotion } from "../lib/hooks.jsx";

/* Flowing light strands over a warm, blurred backdrop. The canvas drifts with
   the pointer and fades as the page scrolls, so the hero feels deep. */
export default function Backdrop() {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0, sy = 0;
    const apply = () => {
      raf = 0;
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.transform = `translate3d(${cx.toFixed(2)}px, ${(cy + sy).toFixed(2)}px, 0)`;
      if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.1) raf = requestAnimationFrame(apply);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(apply); };
    const onMove = (e) => {
      tx = (e.clientX / innerWidth - 0.5) * 26;
      ty = (e.clientY / innerHeight - 0.5) * 18;
      kick();
    };
    const onScroll = () => {
      const p = Math.min(1, scrollY / 1100);
      sy = p * 160;
      el.style.opacity = String(1 - p * 0.75);
      kick();
    };
    if (matchMedia("(pointer:fine)").matches) addEventListener("pointermove", onMove, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      removeEventListener("pointermove", onMove);
      removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return (
    <div className="backdrop" ref={ref} aria-hidden="true">
      <div className="orb a" />
      <div className="orb b" />
      <div className="orb c" />
      <div className="floor" />
      <svg className="strands" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="lg1" x1="0" x2="1">
            <stop offset="0" stopColor="#f6d7a4" stopOpacity="0" /><stop offset="0.35" stopColor="#f0b46e" /><stop offset="0.62" stopColor="#e08a5a" /><stop offset="1" stopColor="#f0b46e" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lg2" x1="0" x2="1">
            <stop offset="0" stopColor="#9fd8c8" stopOpacity="0" /><stop offset="0.5" stopColor="#8fd0bf" /><stop offset="1" stopColor="#9fd8c8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lg3" x1="0" x2="1">
            <stop offset="0" stopColor="#f6d7a4" stopOpacity="0" /><stop offset="0.5" stopColor="#e9b872" /><stop offset="1" stopColor="#f6d7a4" stopOpacity="0" />
          </linearGradient>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <g filter="url(#soft)">
          <path className="st s1" d="M-80 520 C 260 300, 520 760, 820 560 S 1300 300, 1540 520" />
          <path className="st s2" d="M-60 260 C 300 120, 600 420, 900 300 S 1300 80, 1520 220" />
          <path className="st s3" d="M-60 760 C 320 640, 700 880, 1000 720 S 1340 600, 1520 700" />
        </g>
        <g>
          <circle r="3.2" fill="#f6d7a4" className="dot"><animateMotion dur="14s" repeatCount="indefinite" path="M-80 520 C 260 300, 520 760, 820 560 S 1300 300, 1540 520" /></circle>
          <circle r="2.2" fill="#9fd8c8" className="dot"><animateMotion dur="19s" begin="-6s" repeatCount="indefinite" path="M-60 260 C 300 120, 600 420, 900 300 S 1300 80, 1520 220" /></circle>
          <circle r="2.6" fill="#f0b46e" className="dot"><animateMotion dur="23s" begin="-11s" repeatCount="indefinite" path="M-60 760 C 320 640, 700 880, 1000 720 S 1340 600, 1520 700" /></circle>
        </g>
      </svg>
      <style>{`
        .backdrop{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;will-change:transform,opacity;
          background:
            radial-gradient(62% 54% at 72% 26%, #4a2e1f 0%, transparent 70%),
            radial-gradient(46% 40% at 16% 86%, #2a1c18 0%, transparent 70%),
            linear-gradient(180deg,#171110 0%, var(--bg) 100%)}
        [data-theme="light"] .backdrop{background:
            radial-gradient(62% 54% at 72% 26%, #f0d6b4 0%, transparent 70%),
            radial-gradient(46% 40% at 16% 86%, #dcc7b8 0%, transparent 70%),
            linear-gradient(180deg,#f5eee3 0%, var(--bg) 100%)}
        .orb{position:absolute;border-radius:50%;filter:blur(70px)}
        .orb.a{width:760px;height:760px;right:-140px;top:-240px;background:radial-gradient(circle,#d98a4a 0%,transparent 62%);opacity:.5;animation:drift 16s ease-in-out infinite alternate}
        .orb.b{width:620px;height:620px;left:-220px;bottom:-280px;background:radial-gradient(circle,#7a4a3a 0%,transparent 62%);opacity:.42;animation:drift 21s ease-in-out -6s infinite alternate-reverse}
        .orb.c{width:420px;height:420px;left:38%;top:34%;background:radial-gradient(circle,#e9b872 0%,transparent 62%);opacity:.22;animation:drift 26s ease-in-out -12s infinite alternate}
        [data-theme="light"] .orb{opacity:.55}
        @keyframes drift{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(-50px,36px,0) scale(1.08)}}
        .floor{position:absolute;left:-10%;right:-10%;bottom:-2%;height:52%;
          background:
            repeating-linear-gradient(90deg, color-mix(in srgb,var(--gold) 16%,transparent) 0 1px, transparent 1px 90px),
            repeating-linear-gradient(0deg, color-mix(in srgb,var(--gold) 14%,transparent) 0 1px, transparent 1px 54px);
          transform:perspective(700px) rotateX(64deg);transform-origin:50% 0;
          -webkit-mask-image:linear-gradient(180deg,transparent,#000 30%,#000 70%,transparent);mask-image:linear-gradient(180deg,transparent,#000 30%,#000 70%,transparent);
          animation:floor 7s linear infinite}
        @keyframes floor{to{background-position:0 54px,0 54px}}
        .strands{position:absolute;inset:0;width:100%;height:100%}
        .st{fill:none;stroke-linecap:round}
        .s1{stroke:url(#lg1);stroke-width:2.4;stroke-dasharray:60 18;animation:flow 9s linear infinite}
        .s2{stroke:url(#lg2);stroke-width:1.5;opacity:.75;stroke-dasharray:34 26;animation:flow 13s linear infinite reverse}
        .s3{stroke:url(#lg3);stroke-width:1.2;opacity:.55;stroke-dasharray:22 30;animation:flow 17s linear infinite}
        @keyframes flow{to{stroke-dashoffset:-780}}
        .dot{filter:drop-shadow(0 0 8px currentColor)}
        @media (prefers-reduced-motion:reduce){.st{stroke-dasharray:none;animation:none}.orb,.floor{animation:none}}
      `}</style>
    </div>
  );
}
