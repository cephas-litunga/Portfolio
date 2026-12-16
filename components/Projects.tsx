import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="mb-2 text-sm font-mono uppercase tracking-widest text-emerald-400">
        Projects
      </h2>
      <p className="mb-10 text-2xl font-semibold text-zinc-100">
        Things I&apos;ve built and shipped
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}