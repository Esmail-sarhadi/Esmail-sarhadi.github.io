import { useEffect } from "react";
import Activity from "./components/Activity.jsx";
import Backdrop from "./components/Backdrop.jsx";
import Caps from "./components/Caps.jsx";
import Contact, { Footer } from "./components/Contact.jsx";
import Hero from "./components/Hero.jsx";
import Method from "./components/Method.jsx";
import Nav from "./components/Nav.jsx";
import Work from "./components/Work.jsx";
import { LangProvider, useLang } from "./lib/hooks.jsx";

function Page() {
  const { lang, t } = useLang();
  useEffect(() => {
    document.title = t({
      en: "Esmail Sarhadi — Embedded Systems & Industrial IoT",
      fa: "اسماعیل سرحدی — مهندس سیستم‌های نهفته و اینترنت اشیاء صنعتی",
    });
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "fa" ? "rtl" : "ltr");
  }, [lang, t]);
  return (
    <>
      <a className="skip" href="#work">{t({ en: "Skip to content", fa: "رفتن به محتوا" })}</a>
      <Backdrop />
      <Nav />
      <main style={{ position: "relative", zIndex: 1 }}>
        <Hero />
        <Method />
        <Work />
        <Caps />
        <Activity />
        <Contact />
      </main>
      <div style={{ position: "relative", zIndex: 1 }}><Footer /></div>
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
