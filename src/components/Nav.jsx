import { useEffect, useState } from "react";
import { LINKS } from "../lib/content";
import { useLang, useScrollSpy, useTheme } from "../lib/hooks.jsx";

const NAV = [
  ["work", { en: "Work", fa: "کارها" }],
  ["caps", { en: "Capabilities", fa: "توانمندی‌ها" }],
  ["activity", { en: "Activity", fa: "فعالیت" }],
  ["contact", { en: "Contact", fa: "ارتباط" }],
];

export default function Nav() {
  const { lang, setLang, t } = useLang();
  const [theme, toggle] = useTheme();
  const active = useScrollSpy(NAV.map(([id]) => id));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(scrollY > 24);
    fn();
    addEventListener("scroll", fn, { passive: true });
    return () => removeEventListener("scroll", fn);
  }, []);

  return (
    <div className="nav-wrap">
      <div className="wrap">
        <nav className="glass rim" style={{ boxShadow: scrolled ? undefined : "none", transition: "box-shadow .3s, background .3s" }}>
          <a className="logo" href="#top" aria-label="Esmail Sarhadi">
            <i>E</i>
            <span>Esmail Sarhadi</span>
          </a>
          <div className="links">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>
                {t(label)}
              </a>
            ))}
          </div>
          <span className="pill" role="group" aria-label="Language">
            <button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")} lang="en">EN</button>
            <button type="button" className={lang === "fa" ? "on" : ""} onClick={() => setLang("fa")} lang="fa">فا</button>
          </span>
          <button type="button" className="icon-btn" onClick={toggle} aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}>
            {theme === "light" ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            )}
          </button>
          <a className="btn p" href={LINKS.github} target="_blank" rel="noreferrer" style={{ padding: "9px 14px" }}>
            GitHub
          </a>
        </nav>
      </div>
    </div>
  );
}
