import { useEffect, useMemo, useRef, useState } from "react";
import data from "../profile.json";
import { fmt, useInView, useLang, useReducedMotion, useSpot } from "../lib/hooks.jsx";

const U = data.user;
const C = data.contributions;

const T = {
  kicker: { en: "OPEN TO WORK", fa: "آمادهٔ همکاری" },
  title: { en: <>Firmware that <em>survives the field.</em></>, fa: <>فریم‌وری که <em>در میدان دوام می‌آورد.</em></> },
  lead: {
    en: "ESP32 and STM32 in C/C++. The RS-485 and Modbus links that pull data out of industrial equipment. LoRa networks for places with no Wi-Fi, and the dashboards an operator actually looks at.",
    fa: "ESP32 و STM32 با C/C++. لینک‌های RS-485 و Modbus که داده را از تجهیزات صنعتی بیرون می‌کشند. شبکه‌های LoRa برای جایی که وای‌فای نیست، و داشبوردهایی که اپراتور واقعاً به آن‌ها نگاه می‌کند.",
  },
  see: { en: "See the work", fa: "دیدن کارها" },
  start: { en: "Start a project", fa: "شروع یک پروژه" },
  roles: {
    en: ["Embedded systems engineer", "Industrial IoT · protocol bridges", "LoRa networks · field telemetry", "Tools that keep AI agents honest about hardware"],
    fa: ["مهندس سیستم‌های نهفته", "اینترنت اشیاء صنعتی · پل بین پروتکل‌ها", "شبکه‌های LoRa · تله‌متری میدانی", "ابزارهایی که عامل‌های هوش مصنوعی را در برابر سخت‌افزار صادق نگه می‌دارند"],
  },
  chips: ["ESP32", "STM32", "C / C++", "Modbus · RS-485", "LoRa", "MQTT", "SNMP v2", "IEC 60870"],
};

function Typer() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const lines = t(T.roles);
  const [state, setState] = useState({ i: 0, n: lines[0].length });
  useEffect(() => {
    if (reduce) return;
    const s = lines[state.i % lines.length];
    let id;
    if (state.n < s.length) id = setTimeout(() => setState({ ...state, n: state.n + 1 }), 38);
    else if (state.n === s.length) id = setTimeout(() => setState({ ...state, n: state.n - 1 }), 2300);
    else id = setTimeout(() => setState({ i: (state.i + 1) % lines.length, n: 1 }), 320);
    return () => clearTimeout(id);
  });
  const s = lines[state.i % lines.length] || "";
  return (
    <div className="role" aria-live="off">
      <span className="mono">{reduce ? s : s.slice(0, state.n)}</span>
      <span className="caret" aria-hidden="true" />
    </div>
  );
}

function Spark() {
  const { d, last } = useMemo(() => {
    const days = C.calendar, wk = [];
    for (let i = 0; i + 6 < days.length; i += 7) {
      let s = 0;
      for (let j = 0; j < 7; j++) s += days[i + j].contributionCount;
      wk.push(s);
    }
    const weeks = wk.slice(-40);
    const max = Math.max(...weeks, 1);
    const W = 300, H = 56;
    const pts = weeks.map((v, i) => [(i / (weeks.length - 1)) * W, H - 5 - (v / max) * (H - 12)]);
    const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
    return { d, last: pts[pts.length - 1] };
  }, []);
  const line = useRef(null);
  useEffect(() => {
    const p = line.current;
    if (!p || typeof p.getTotalLength !== "function") return;
    const L = p.getTotalLength();
    p.style.strokeDasharray = L;
    p.style.strokeDashoffset = L;
    requestAnimationFrame(() => {
      p.style.transition = "stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1) .7s";
      p.style.strokeDashoffset = "0";
    });
  }, []);
  return (
    <svg viewBox="0 0 300 56" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="sp" x1="0" x2="1"><stop offset="0" stopColor="var(--gold2)" /><stop offset="1" stopColor="var(--ember)" /></linearGradient>
      </defs>
      <path className="sp-fill" d={`${d} L300 56 L0 56 Z`} />
      <path ref={line} d={d} fill="none" stroke="url(#sp)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <circle className="sp-dot" cx={last[0]} cy={last[1]} r="3.2">
        <animate attributeName="r" values="3.2;4.8;3.2" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

const ROWS = [
  ["PROJECTS", { en: "PROJECTS", fa: "پروژه‌ها" }, U.own_repos, "linear-gradient(180deg,var(--gold2),var(--gold))"],
  ["STARS", { en: "STARS EARNED", fa: "ستاره" }, U.stars_received, "linear-gradient(180deg,var(--gold),var(--ember))"],
  ["FOLLOWERS", { en: "FOLLOWERS", fa: "دنبال‌کنندگان" }, U.followers, "linear-gradient(180deg,#c9f0d8,#6fbf8f)"],
  ["CONTRIB", { en: "CONTRIBUTIONS / YR", fa: "مشارکت در سال" }, C.last_year_total, "linear-gradient(180deg,#e9d3f3,#a877c9)"],
  ["SINCE", { en: "ON GITHUB SINCE", fa: "در گیت‌هاب از" }, U.created.slice(0, 4), "linear-gradient(180deg,#f7c9b0,#d9825a)"],
];

/* Entrance stagger, pure CSS: each element sets --d and the shared keyframe
   (declared once in Hero) animates it in. */
function In({ d = 0, as: Tag = "div", className = "", children, ...rest }) {
  return (
    <Tag className={`in-anim ${className}`} style={{ "--d": `${d}s` }} {...rest}>
      {children}
    </Tag>
  );
}

function Count({ target, seen, delay = 0 }) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(target);
  useEffect(() => {
    if (!seen || reduce) return;
    let raf = 0, started = 0;
    const step = (t) => {
      if (!started) started = t;
      const p = Math.min(1, Math.max(0, (t - started - delay * 1000) / 1300));
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, target, delay, reduce]);
  return fmt(v);
}

export default function Hero() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const hudRef = useRef(null);
  const hudSeen = useInView(hudRef, { threshold: 0.3 });
  const spot = useSpot(0);
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div>
          <In d={0.1}><span className="k"><i />{t(T.kicker)}</span></In>
          <In d={0.22} as="h1">{t(T.title)}</In>
          <In d={0.34}><Typer key={lang} /></In>
          <In d={0.46} as="p" className="lead">{t(T.lead)}</In>
          <In d={0.58} className="row">
            <a className="btn p" href="#work">{t(T.see)}</a>
            <a className="btn" href="#contact">{t(T.start)}</a>
          </In>
          <div className="chips">
            {T.chips.map((c, k) => (
              <In key={c} d={0.8 + k * 0.06} as="span" className="chip">{c}</In>
            ))}
          </div>
        </div>
        <aside ref={hudRef} className="hud glass rim spot in-anim hud-in" {...spot}>
          <h3><span>LIVE · GITHUB</span><i /></h3>
          {ROWS.map(([k, label, v, bg], idx) => (
            <div className="r" key={k}>
              <i style={{ background: bg }} />
              <span>{t(label)}</span>
              <b>{typeof v === "number" ? <Count target={v} seen={hudSeen} delay={0.6 + idx * 0.1} /> : v}</b>
            </div>
          ))}
          <div className="spark">
            <div className="lbl">ACTIVITY · LAST 40 WEEKS</div>
            <Spark />
          </div>
        </aside>
      </div>
      <style>{`
        .in-anim{animation:inUp .85s cubic-bezier(.2,.8,.2,1) var(--d,0s) both}
        @keyframes inUp{from{opacity:0;transform:translate3d(0,22px,0)}to{opacity:1;transform:none}}
        .role{display:flex;align-items:center;gap:2px;min-height:1.7em;font:500 clamp(15px,1.9vw,19px)/1.5 var(--mono);color:var(--mut);letter-spacing:.2px}
        .caret{display:inline-block;width:9px;height:1.05em;background:var(--gold);margin-inline-start:4px;vertical-align:-3px;animation:blink 1s steps(1,end) infinite}
        @keyframes blink{0%,49%{opacity:1}50%,100%{opacity:0}}
        .hud-in{animation-delay:.5s;animation-duration:.95s}
        .sp-fill{fill:var(--gold);opacity:0;animation:fadeIn .8s ease 1.2s forwards}
        .sp-dot{fill:var(--gold);transform:scale(0);transform-origin:center;transform-box:fill-box;animation:pop .4s cubic-bezier(.2,.8,.2,1) 2.2s forwards}
        @keyframes fadeIn{to{opacity:.14}}
        @keyframes pop{to{transform:scale(1)}}
        ${reduce ? ".in-anim,.sp-fill,.sp-dot{animation:none;opacity:1;transform:none}.sp-fill{opacity:.14}" : ""}
      `}</style>
    </section>
  );
}
