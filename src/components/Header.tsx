"use client";

import { useLanguage } from "./Language";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";

const links = [["Home", "/"], ["Projects", "/projects/"], ["About", "/about/"], ["Contact", "/contact/"]];

function toggleTheme() {
  const dark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", dark ? "dark" : "light");
}

export function Header() {
  const { language, toggle, t } = useLanguage();
  const pathname = usePathname();
  return (
    <header>
      <div className="brand"><Link className="logo" href="/">AWT<span className="blue">.</span></Link><span>{profile.name}</span></div>
      <nav aria-label={t("Main navigation")}>
        {links.map(([label, href]) => {
          const active = href === "/" ? pathname === href : pathname.startsWith(href.replace(/\/$/, ""));
          return <Link key={href} href={href} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>{t(label)}</Link>;
        })}
        <a href={profile.github}>GitHub</a>
        {profile.linkedin && <a href={profile.linkedin} aria-label="LinkedIn">in</a>}
        <button className="theme language" onClick={toggle} aria-label={language === "en" ? "Switch to French" : "Passer en anglais"}><strong>{language.toUpperCase()}</strong> / {language === "en" ? "FR" : "EN"}</button>
        <button className="theme" onClick={toggleTheme} aria-label={t("Toggle theme")}>☀ / ☾</button>
      </nav>
    </header>
  );
}
