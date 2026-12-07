import { useMemo, useState } from "react";
import data from "../profile.json";
import { ALSO, FEATURED } from "../lib/content.js";
import { useLang, useSpot } from "../lib/hooks.jsx";
import { Icon } from "./Icon.jsx";
import { Reveal } from "./Reveal.jsx";

const BY = Object.fromEntries(data.repos.map((r) => [r.name, r]));
const FILTERS = [
  ["all", { en: "All", fa: "همه" }],
  ["firmware", { en: "Firmware", fa: "فریم‌ور" }],
  ["industrial", { en: "Industrial", fa: "صنعتی" }],
  ["radio", { en: "Radio", fa: "رادیو" }],
  ["app", { en: "Apps", fa: "اپلیکیشن" }],
  ["ai", { en: "AI tooling", fa: "ابزار هوش مصنوعی" }],
];
const ACCENT = { firmware: "gold", industrial: "ember", radio: "sage", app: "plum", ai: "slate" };

function ago(iso, lang) {
  const days = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 86400000));
  if (lang === "fa") {
    if (days < 1) return "امروز";
    if (days < 30) return `${days} روز پیش`;
    if (days < 365) return `${Math.round(days / 30)} ماه پیش`;
    return `${Math.round(days / 365)} سال پیش`;
  }
  if (days < 1) return "today";
  if (days < 30) return `${days}d ago`;
  if (days < 365) return `${Math.round(days / 30)} mo ago`;
  return `${Math.round(days / 365)}y ago`;
}

export default function Work() {
  const { lang, t } = useLang();
  const spot = useSpot(5);
  const [filter, setFilter] = useState("all");
  const items = useMemo(() => FEATURED.map((f) => ({ ...f, repo: BY[f.name] })).filter((f) => f.repo), []);
  const shown = items.filter((f) => filter === "all" || f.cat.includes(filter));

  return (
    <section id="work">
      <div className="wrap">
        <Reveal className="eyebrow" y={0}><span>{t({ en: "FEATURED PROJECTS", fa: "پروژه‌های منتخب" })}</span></Reveal>
        <Reveal as="h2" delay={0.06} y={18}>{t({ en: "Repositories, with live numbers.", fa: "مخزن‌ها، با اعداد زنده." })}</Reveal>
        <Reveal as="p" className="sub" delay={0.12} y={12}>
          {t({
            en: "Stars, forks, releases and last-push dates come from the GitHub API and refresh daily. Filter by what you need built.",
            fa: "ستاره، فورک، نسخه و تاریخ آخرین تغییر از API گیت‌هاب می‌آید و هر روز تازه می‌شود. بر اساس نیاز خود فیلتر کنید.",
          })}
        </Reveal>

        <div className="filters" role="tablist" aria-label={t({ en: "Filter projects", fa: "فیلتر پروژه‌ها" })}>
          {FILTERS.map(([key, label]) => (
            <button key={key} type="button" role="tab" aria-selected={filter === key} className={filter === key ? "on" : ""} onClick={() => setFilter(key)}>
              {t(label)}
            </button>
          ))}
        </div>

        {/* key={filter} remounts the grid so the staggered entrance replays on every filter */}
        <div className="proj" key={filter}>
          {shown.map((f, i) => {
            const r = f.repo;
            return (
              <Reveal key={f.name} as="a" className={`pc glass rim spot ac-${ACCENT[f.cat[0]]}`} delay={(i % 3) * 0.07 + Math.floor(i / 3) * 0.04} y={24} scale={0.98} duration={0.55}
                href={r.url} target="_blank" rel="noreferrer" aria-label={`${r.name}: ${f[lang]}`} {...spot}>
                <div className="top">
                  <span className="ico"><Icon name={f.art} size={40} /></span>
                  <div>
                    <div className="tag">{f.tag}</div>
                    <h3>{r.name}</h3>
                  </div>
                  <span className="star" title={`${r.stars} stars`}>
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.3l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.1l-3.8 2 .7-4.3-3.1-3 4.3-.6z" /></svg>
                    {r.stars}
                  </span>
                </div>
                <p>{f[lang]}</p>
                <div className="wire" aria-hidden="true" />
                <div className="meta">
                  <span className="lang" style={{ "--lc": r.language_color || "var(--dim)" }}>{r.language || "Docs"}</span>
                  <span>{r.forks} {t({ en: "forks", fa: "فورک" })} · {r.commits ?? "–"} {t({ en: "commits", fa: "کامیت" })}</span>
                  {r.release && <span className="rel">{r.release.tag}</span>}
                </div>
                <div className="meta" style={{ marginTop: 6, color: "var(--dim)", fontSize: 11 }}>
                  <span>{t({ en: "last push", fa: "آخرین تغییر" })} {ago(r.pushed_at, lang)}</span>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal as="details" className="glass rim" y={16}>
          <summary>{t({ en: "More repositories", fa: "مخزن‌های بیشتر" })}</summary>
          <div style={{ overflowX: "auto", paddingBottom: 14 }}>
            <table className="tbl">
              <thead>
                <tr>
                  <th>{t({ en: "Repository", fa: "مخزن" })}</th>
                  <th>{t({ en: "What it is", fa: "توضیح" })}</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {ALSO.map(([name, en, fa]) => {
                  const r = BY[name];
                  if (!r) return null;
                  return (
                    <tr key={name}>
                      <td><a href={r.url} target="_blank" rel="noreferrer">{name}</a></td>
                      <td>{lang === "fa" ? fa : en}</td>
                      <td>{r.language || "docs"} · ★ {r.stars}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
