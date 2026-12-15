import Link from "next/link";
import { ImageSlot } from "./ImageSlot";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project">
      <div className="visual"><ImageSlot src={`/images/projects/${project.slug}.webp`} alt={`${project.title} screenshot`} /></div>
      <div className="content">
        <span className="category">{project.category}</span>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <div className="tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
        <div className="links"><Link href={`/projects/${project.slug}/`}>View project ↗</Link>{project.private ? <span>Private</span> : <a href={`https://github.com/abd-29/${project.repo}`}>GitHub ↗</a>}</div>
      </div>
    </article>
  );
}
