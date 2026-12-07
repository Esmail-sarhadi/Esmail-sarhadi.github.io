import data from "../profile.json";
import { LINKS } from "../lib/content.js";
import { useLang } from "../lib/hooks.jsx";
import { Reveal } from "./Reveal.jsx";

const ITEMS = [
  ["EMAIL", { en: "EMAIL", fa: "ایمیل" }, "sarhadiesmail@gmail.com", LINKS.email],
  ["LINKEDIN", { en: "LINKEDIN", fa: "لینکدین" }, "in/esmail-sarhadi", LINKS.linkedin],
  ["WEBSITE", { en: "WEBSITE", fa: "وب‌سایت" }, "esmailsarhadi.mycvresume.ir", LINKS.resume],
  ["X", { en: "X", fa: "ایکس" }, "@esmail62535258", LINKS.x],
];

export default function Contact() {
  const { t } = useLang();
  return (
    <section id="contact">
      <div className="wrap">
        <Reveal className="cta glass rim" y={26} duration={0.8}>
          <div className="eyebrow"><span>{t({ en: "ESTABLISH UPLINK", fa: "برقراری ارتباط" })}</span></div>
          <h2>{t({ en: <>Let's build something that <em style={{ fontStyle: "normal", color: "var(--gold)" }}>survives the field.</em></>, fa: <>بیایید چیزی بسازیم که <em style={{ fontStyle: "normal", color: "var(--gold)" }}>در میدان دوام بیاورد.</em></> })}</h2>
          <p className="sub" style={{ marginTop: 14 }}>{t({ en: "Open to remote and on-site work · Zahedan, Iran", fa: "آمادهٔ همکاری از راه دور و حضوری · زاهدان، ایران" })}</p>
          <div className="links">
            {ITEMS.map(([k, label, value, href], i) => (
              <a key={k} href={href} className="in-anim" style={{ "--d": `${0.25 + i * 0.08}s`, animationName: "inUp" }}>
                <span>{t(label)}</span>
                <b>{value}</b>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer>
      <div className="wrap">
        {t({ en: "HARDWARE FIRST. FIRMWARE HONEST. SYSTEMS THAT RUN.", fa: "اول سخت‌افزار. فریم‌ور صادق. سامانه‌هایی که کار می‌کنند." })}
        <div style={{ marginTop: 6 }}>
          {t({
            en: `Data refreshed ${data.generated_at.slice(0, 10)} · numbers and graphics generated from the GitHub API`,
            fa: `داده‌ها در ${data.generated_at.slice(0, 10)} تازه شده · اعداد و گرافیک‌ها از API گیت‌هاب تولید شده‌اند`,
          })}
        </div>
      </div>
    </footer>
  );
}
