import { T } from "@/components/Language";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { ImageSlot } from "@/components/ImageSlot";
import { FinancialDetails } from "@/components/FinancialDetails";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return (
    <main className="detail">
      <Link className="back" href="/projects/"><T text={"← Back to projects"} /></Link>
      <div className="top">
        <div className="project-intro"><div className="eyebrow"><T text={project.category} /> · <T text="Personal project" /></div><h1>{project.title}<span className="blue">.</span></h1><p className="lead"><T text={project.description} /></p><div className="actions">{!project.private && <a className="btn primary" href={`https://github.com/abd-29/${project.repo}`}><T text={"View on GitHub ↗"} /></a>}</div></div>
        <div className="cover"><ImageSlot src={`/images/projects/${slug}.webp`} alt="Project screenshot" /></div>
      </div>
      {slug === "financial-assistant" ? <FinancialDetails /> : <section className="detail-grid"><article className="panel"><h2><T text={"Overview"} /></h2><p><T text={project.description} /></p><p><T text={"Detailed case study to be added."} /></p></article><article className="panel"><h2><T text={"Project at a glance"} /></h2><div className="tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div></article></section>}
    </main>
  );
}
