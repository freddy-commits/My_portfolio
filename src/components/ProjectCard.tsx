import Link from "next/link";
import { ProjectCaseStudy } from "@/data/portfolio";
import { isPlaceholder, PlaceholderText } from "./PlaceholderText";

interface ProjectCardProps {
  project: ProjectCaseStudy;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-[#1d304d] bg-[#0d1829] p-6 transition-colors hover:border-[#d4af37]/60">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#e8c868]">
            {project.category}
          </span>
          {project.clientType && (
            <span className="text-xs text-[#94a3b8]">
              <PlaceholderText text={project.clientType} />
            </span>
          )}
        </div>

        <h3 className="text-xl font-semibold tracking-tight text-[#f1f5f9]">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-[#e8c868]">
          {project.subtitle}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#94a3b8]">
          {isPlaceholder(project.summary) ? (
            <PlaceholderText text={project.summary} />
          ) : (
            project.summary
          )}
        </p>

        <ul className="mt-4 space-y-1.5 text-sm text-[#cbd5e1]">
          {project.highlights.slice(0, 3).map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]"
              />
              <span>
                {isPlaceholder(item) ? <PlaceholderText text={item} /> : item}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech, idx) => (
            <span
              key={idx}
              className="rounded-md border border-[#1d304d] bg-[#070e1a] px-2.5 py-1 font-mono text-xs text-[#94a3b8]"
            >
              {isPlaceholder(tech) ? <PlaceholderText text={tech} /> : tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-[#1d304d] pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#e8c868] transition-colors hover:text-[#f1f5f9]"
        >
          <span>Read case study</span>
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
