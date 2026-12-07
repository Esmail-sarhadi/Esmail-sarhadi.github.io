import { useMemo } from "react";
import data from "../profile.json";
import { TIMELINE } from "../lib/content.js";
import { fmt, useLang, useReducedMotion } from "../lib/hooks.jsx";
import { Reveal } from "./Reveal.jsx";

const U = data.user;
const C = data.contributions;

const level = (n) => (n <= 0 ? 0 : n <= 2 ? 1 : n <= 8 ? 2 : n <= 30 ? 3 : 4);

function Heatmap() {
  const { lang, t } = useLang();
  const reduce = useReducedMotion();
  const { weeks, months, total } = useMemo(() => {
    const days = C.calendar;
    const first = new Date(days[0].date + "T00:00:00Z");
    const lead = first.getUTCDay(); // GitHub weeks start on Sunday
    const grid = [...Array(lead).fill(null), ...days];
    const weeks = Array.from({ length: Math.ceil(grid.length / 7) }, (_, i) => grid.slice(i * 7, i * 7 + 7)).slice(0, 53);
    const months = [];
    let last = -9;
    weeks.forEach((wk, wi) => wk.forEach((d) => {
      if (d && d.date.endsWith("-01") && wi - last > 2) {
        last = wi;
        months.push([wi, new Date(d.date + "T00:00:00Z").toLocaleDateString(lang === "fa" ? "fa-IR" : "en-US", { month: "short", timeZone: "UTC" })]);
      }
    }));
    return { weeks, months, total: days.reduce((s, d) => s + d.contributionCount, 0) };
  }, [lang]);
  return (
    <Reveal className="hm glass rim" role="img" y={20}
      aria-label={`${fmt(total)} ${t({ en: "contributions in the last 12 months", fa: "مشارکت در ۱۲ ماه گذشته" })}`}>
      <div className="months" style={{ gridAutoColumns: 16 }}>
        {months.map(([wi, m]) => <span key={wi} style={{ gridColumn: wi + 1 }}>{m}</span>)}
      </div>
      <div className="grid">
        {weeks.map((wk, wi) =>
          Array.from({ length: 7 }, (_, di) => {
            const d = wk[di];
            if (!d) return <span key={`${wi}-${di}`} className="c" style={{ visibility: "hidden" }} />;
            const n = d.contributionCount;
            return (
              <span key={d.date} className={`c l${level(n)}`} title={`${d.date}: ${n}`}
                style={reduce ? undefined : { animation: `pop .4s cubic-bezier(.2,.8,.2,1) ${0.15 + wi * 0.012}s both` }} />
            );
          })
        )}
      </div>
      <div className="legend">
        <span>{t({ en: "Less", fa: "کم" })}</span>
        {[0, 1, 2, 3, 4].map((l) => <i key={l} style={{ "--lv": `var(--l${l})` }} />)}
        <span>{t({ en: "More", fa: "زیاد" })}</span>
      </div>
      <style>{`@keyframes pop{from{transform:scale(.2);opacity:0}to{transform:none;opacity:1}}`}</style>
    </Reveal>
  );
}

const FACTS = [
  ["Active days", { en: "Active days", fa: "روزهای فعال" }, C.active_days_last_year],
  ["Commits", { en: "Commits", fa: "کامیت" }, C.last_year_commits],
  ["Pull requests", { en: "Pull requests", fa: "پول‌ریکوئست" }, C.last_year_prs],
  ["Stars", { en: "Stars earned", fa: "ستاره" }, U.stars_received],
  ["Projects", { en: "Public projects", fa: "پروژه‌های عمومی" }, U.own_repos],
  ["Since", { en: "On GitHub since", fa: "در گیت‌هاب از" }, U.created.slice(0, 4)],
];

export default function Activity() {
  const { lang, t } = useLang();
  const reduce = useReducedMotion();
  return (
    <section id="activity">
      <div className="wrap">
        <Reveal className="eyebrow" y={0}><span>{t({ en: "ACTIVITY", fa: "فعالیت" })}</span></Reveal>
        <Reveal as="h2" delay={0.06} y={18}>{t({ en: "A year of contributions, shown as it is.", fa: "یک سال مشارکت، همان‌طور که هست." })}</Reveal>
        <Reveal as="p" className="sub" delay={0.12} y={12}>
          {t({ en: "Including the quiet months and the spike days. Nothing smoothed.", fa: "همراه با ماه‌های ساکت و روزهای اوج. بدون صاف‌کردن." })}
        </Reveal>
        <div className="act">
          <Heatmap />
          <div>
            <div className="facts">
              {FACTS.map(([k, label, v], i) => (
                <Reveal key={k} className="fact glass rim" delay={0.1 + i * 0.07} y={16}>
                  <span>{t(label)}</span>
                  <b>{typeof v === "number" ? fmt(v) : v}</b>
                </Reveal>
              ))}
            </div>
            <Reveal className="tl glass rim" delay={0.2} y={20}>
              <h3>{t({ en: "TRACK RECORD", fa: "سوابق" })}</h3>
              <div className="list">
                {TIMELINE.map((e, i) => (
                  <div key={e.year} className="ev" style={reduce ? undefined : { animation: `slideIn .55s cubic-bezier(.2,.8,.2,1) ${0.35 + i * 0.1}s both`, "--sx": lang === "fa" ? "14px" : "-14px" }}>
                    <b>{e.year}</b><strong>{e[lang][0]}</strong>
                    <p>{e[lang][1]}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
      <style>{`@keyframes slideIn{from{opacity:0;transform:translateX(var(--sx,-14px))}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
