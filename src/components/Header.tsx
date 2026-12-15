"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";

const links = [["Home", "/"], ["Projects", "/projects/"], ["About", "/about/"], ["Contact", "/contact/"]];

function toggleTheme() {
  const dark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", dark ? "dark" : "light");
}

export function Header() {
  const pathname = usePathname();
  return (
    <header>
      <div className="brand"><Link className="logo" href="/">AWT<span className="blue">.</span></Link><span>{profile.name}</span></div>
      <nav aria-label="Main navigation">
        {links.map(([label, href]) => {
          const active = href === "/" ? pathname === href : pathname.startsWith(href.replace(/\/$/, ""));
          return <Link key={href} href={href} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>{label}</Link>;
        })}
        <a href={profile.github}>GitHub</a>
        {profile.linkedin && <a href={profile.linkedin} aria-label="LinkedIn">in</a>}
        <button className="theme" onClick={toggleTheme} aria-label="Toggle theme">☀ / ☾</button>
      </nav>
    </header>
  );
}
