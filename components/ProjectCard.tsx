import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 overflow-hidden transition-colors hover:border-zinc-700">
      {/* Poster */}
      <div className="relative aspect-video bg-zinc-800">
        {project.poster ? (
          <Image
            src={project.poster}
            alt={`${project.title} screenshot`}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-6 text-center">
            <span className="text-sm font-mono text-zinc-500">
              {project.title}
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg font-semibold text-zinc-100">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-zinc-800 px-2.5 py-0.5 text-xs font-mono text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action */}
        <div className="mt-auto flex gap-4 pt-2 text-sm font-medium">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300"
            >
              Live demo →
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 hover:text-emerald-400"
            >
              Source
            </a>
          )}
          {!project.liveUrl && !project.repoUrl && project.comingSoon && (
            <span className="text-zinc-400">Coming soon</span>
          )}
        </div>
      </div>
    </article>
  );
}