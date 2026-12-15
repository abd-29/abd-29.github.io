"use client";
import { useState } from "react";
import { projects, filterProjects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

const categories = ["All", ...new Set(projects.map(project => project.category))];

export default function ProjectsPage() {
  const [category, setCategory] = useState("All");
  const visible = filterProjects(category);
  return (
    <main className="projects">
      <h1 className="page-title">Projects<span className="blue">.</span></h1>
      <p className="subtitle">A selection of my work in data engineering, software development and artificial intelligence.</p>
      <div className="toolbar"><div className="filters" aria-label="Filter projects">{categories.map(item => <button key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}</div><span className="count" aria-live="polite">{visible.length} projects</span></div>
      <div className="cards">{visible.map(project => <ProjectCard key={project.slug} project={project} />)}</div>
    </main>
  );
}
