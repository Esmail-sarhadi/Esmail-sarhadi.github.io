import { useMemo, useRef } from "react";
import data from "../profile.json";
import { CHIPS, GROUPS } from "../lib/content.js";
import { useInView, useLang, useReducedMotion } from "../lib/hooks.jsx";
import { Reveal } from "./Reveal.jsx";

const OWN = data.repos.filter((r) => !r.fork);
const hay = (r) => [r.name, r.description || "", ...(r.topics || []), ...(r.languages || []).map((l) => l.name)].join(" ").toLowerCase();

export default function Caps() {
  const { lang, t } = useLang();
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const seen = useInView(ref, { threshold: 0.15 });
  const groups = useMemo(
    () => GROUPS.map((g) => ({ ...g, members: OWN.filter((r) => g.match.some((k) => hay(r).includes(k))) })),
    []
  );
  const top = Math.max(...groups.map((g) => g.members.length), 1);
  const chips = CHIPS.filter(([, key]) => OWN.some((r) => hay(r).includes(key.toLowerCase())));

  return (
    <section id="caps">
      <div className="wrap">
        <Reveal className="eyebrow" y={0}><span>{t({ en: "CAPABILITY MAP", fa: "نقشهٔ توانمندی" })}</span></Reveal>
        <Reveal as="h2" delay={0.06} y={18}>{t({ en: "What the public repositories are about.", fa: "مخزن‌های عمومی دربارهٔ چه هستند." })}</Reveal>
        <Reveal as="p" className="sub" delay={0.12} y={12}>
          {t({ en: "Each count is computed by matching repository names, descriptions, topics and languages.", fa: "هر شمار با تطبیق نام، توضیح، موضوع‌ها و زبان مخزن‌ها محاسبه شده است." })}
        </Reveal>

        <div className="caps" ref={ref}>
          {groups.map((g, i) => {
            const n = g.members.length;
            const newest = g.members.map((m) => m.pushed_at).sort().at(-1)?.slice(0, 4);
            const ex = [...g.members].sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name)).slice(0, 3);
            const w = `${((n / top) * 100).toFixed(0)}%`;
            return (
              <Reveal key={g.key} className={`cap glass rim spot ac-${g.ac}`} delay={i * 0.08} y={24}>
                <div className="t">{g[lang][0]}</div>
                <div className="v"><b>{n}</b><span>{t({ en: "repos", fa: "مخزن" })}</span></div>
                <div className="bar">
                  <i style={{ width: reduce || seen ? w : 0, transition: `width 1.1s cubic-bezier(.2,.8,.2,1) ${0.25 + i * 0.1}s` }} />
                </div>
                <p>{g[lang][1]}</p>
                {newest && <div className="latest">{t({ en: "latest", fa: "آخرین" })} {newest}</div>}
                <ul>{ex.map((m) => <li key={m.name}>· {m.name}</li>)}</ul>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="chips" delay={0.3} y={0}>
          {chips.map(([label]) => <span className="chip" key={label}>{label}</span>)}
        </Reveal>
      </div>
    </section>
  );
}
