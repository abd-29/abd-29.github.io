import { T } from "@/components/Language";
import Link from "next/link";
import { Orbit } from "@/components/Orbit";
import { Typewriter } from "@/components/Typewriter";
import { ImageSlot } from "@/components/ImageSlot";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <main>
      <Orbit />
      <div className="hero">
        <img className="art" src="/images/home/engineering.webp" alt="Database, analytics and code illustration" />
        <div className="portrait"><ImageSlot src="/images/home/portrait.webp" alt="Portrait" /></div>
        <section className="intro">
          <div className="hello"><T text={"Hello, I'm"} /> <span className="blue">—</span></div>
          <h1>{profile.name}</h1>
          <h2><Typewriter text="Data Engineer" /></h2>
          <p><T text={"I build data pipelines, intelligent applications and reliable software solutions, combining engineering with a strong mathematical foundation."} /></p>
          <div className="actions"><Link className="btn primary" href="/projects/"><T text={"Explore my work →"} /></Link><a className="btn" href={profile.cv} download><T text={"Download CV ↓"} /></a></div>
        </section>
      </div>
      <svg className="wave" preserveAspectRatio="none" viewBox="0 0 1600 180" aria-hidden="true"><path d="M0 0C250 45 210 130 480 150S900 230 1150 120 1450 35 1600 60V180H0Z" fill="#9faef5" opacity=".23" /></svg>
    </main>
  );
}
