import { createContext, useContext, useEffect, useMemo, useState } from "react";

const LangCtx = createContext({ lang: "en", setLang: () => {}, t: (o) => (typeof o === "string" ? o : o.en) });

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      // A ?lang= link (e.g. the Persian redirect from the old Pages site) wins
      // over the remembered choice; the browser language is the first-visit default.
      const fromUrl = new URLSearchParams(location.search).get("lang");
      if (fromUrl === "fa" || fromUrl === "en") return fromUrl;
      return localStorage.getItem("lang") || "en";
    } catch {
      return "en";
    }
  });
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "fa" ? "rtl" : "ltr");
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* storage unavailable: the choice just is not remembered */
    }
  }, [lang]);
  const value = useMemo(
    () => ({ lang, setLang, t: (o) => (o && typeof o === "object" ? o[lang] ?? o.en : o) }),
    [lang]
  );
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);

/* ---------- theme: follow the OS until the visitor chooses ---------- */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    } catch {
      return "dark";
    }
  });
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f1e9dc" : "#0b0908");
  }, [theme]);
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: light)");
    const onChange = (e) => {
      let saved = null;
      try {
        saved = localStorage.getItem("theme");
      } catch {
        /* ignore */
      }
      if (!saved) setTheme(e.matches ? "light" : "dark");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  const toggle = () =>
    setTheme((cur) => {
      const next = cur === "light" ? "dark" : "light";
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* ignore */
      }
      return next;
    });
  return [theme, toggle];
}

/* ---------- scroll spy + reveal ---------- */
export function useInView(ref, options = { threshold: 0.18, rootMargin: "0px 0px -6% 0px" }) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setSeen(true);
        io.disconnect();
      }
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
  return seen;
}

export function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (vis) setActive(vis.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2, 0.6] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

export function useReducedMotion() {
  const [reduce, setReduce] = useState(() => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const fn = () => setReduce(mq.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);
  return reduce;
}

export const fmt = (n) => (n == null ? "–" : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","));

/* Count from the value that is already on screen, so nothing ever reads 0. */
export function useCountUp(target, start, duration = 1400) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(target);
  useEffect(() => {
    if (!start) return;
    if (reduce) {
      setV(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const from = 0;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      const e = 1 - Math.pow(1 - p, 3);
      setV(Math.round(from + (target - from) * e));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration, reduce]);
  return v;
}

/* Pointer position as CSS vars, for the specular highlight and 3D tilt. */
export function useSpot(maxTilt = 0) {
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    if (maxTilt) {
      el.style.transform = `perspective(1000px) rotateX(${((0.5 - y) * maxTilt).toFixed(2)}deg) rotateY(${((x - 0.5) * maxTilt * 1.2).toFixed(2)}deg)`;
    }
  };
  const onLeave = (e) => {
    if (maxTilt) e.currentTarget.style.transform = "";
  };
  return { onPointerMove: onMove, onPointerLeave: onLeave };
}
