import { Reveal } from "./Reveal.jsx";
import { useLang, useSpot } from "../lib/hooks.jsx";

const ITEMS = [
  { n: "01", title: { en: "FIELD FIRST", fa: "اول میدان" },
    body: {
      en: "Design for the layer where things break: watchdogs, brown-out recovery and an OTA path, because a device you have to drive to is a device that stays broken.",
      fa: "برای لایه‌ای طراحی کن که خراب می‌شود: واچ‌داگ، بازیابی از افت ولتاژ و مسیر OTA؛ چون دستگاهی که برای تعمیرش باید رانندگی کنی، همان دستگاهی است که خراب می‌ماند.",
    } },
  { n: "02", title: { en: "MEASURED, NOT ASSUMED", fa: "اندازه‌گیری، نه حدس" },
    body: {
      en: "Every number on this page is generated from the GitHub API. In firmware the same rule holds: a pin, a partition table or a timing budget is checked by a tool, not by memory.",
      fa: "هر عدد این صفحه از API گیت‌هاب تولید می‌شود. در فریم‌ور هم همین قاعده است: پین، جدول پارتیشن یا بودجهٔ زمان را ابزار چک می‌کند، نه حافظه.",
    } },
  { n: "03", title: { en: "BUILT FOR THE OPERATOR", fa: "ساخته‌شده برای اپراتور" },
    body: {
      en: "Dashboards and web UIs made for the person standing in front of the machine: live state, plain language, no login maze.",
      fa: "داشبورد و رابط وب برای کسی که جلوی دستگاه ایستاده: وضعیت زنده، زبان ساده، بدون هزارتوی ورود.",
    } },
];

export default function Method() {
  const { t } = useLang();
  const spot = useSpot(6);
  return (
    <section id="method">
      <div className="wrap">
        <Reveal className="eyebrow" y={0} x={-16} duration={0.6}>
          <span>{t({ en: "HOW THE WORK IS DONE", fa: "شیوهٔ کار" })}</span>
        </Reveal>
        <Reveal as="h2" delay={0.08} y={18}>
          {t({ en: "Three rules that survive contact with hardware.", fa: "سه قاعده که در برخورد با سخت‌افزار دوام می‌آورند." })}
        </Reveal>
        <div className="tri">
          {ITEMS.map((it, i) => (
            <Reveal key={it.n} as="article" className="tile glass rim spot" delay={0.12 + i * 0.12} y={30} {...spot}>
              <span className="n">{it.n}</span>
              <h3>{t(it.title)}</h3>
              <p>{t(it.body)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
