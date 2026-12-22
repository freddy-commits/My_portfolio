import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolioData } from "@/data/portfolio";
import { isPlaceholder, PlaceholderText } from "@/components/PlaceholderText";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return portfolioData.projects.items.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioData.projects.items.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — ${portfolioData.brand.name}`,
    description: project.subtitle,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = portfolioData.projects.items.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#e8c868] transition-colors hover:text-[#f1f5f9]"
      >
        <span aria-hidden="true">&larr;</span>
        <span>Back to projects</span>
      </Link>

      {/* Header */}
      <header className="mt-6 border-b border-[#1d304d] pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-0.5 font-mono text-xs font-medium text-[#e8c868]">
            {project.category}
          </span>
          {project.clientType && (
            <PlaceholderText text={project.clientType} />
          )}
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#f1f5f9] sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-2 text-lg font-medium text-[#e8c868]">
          {project.subtitle}
        </p>
        <p className="mt-4 text-base leading-relaxed text-[#cbd5e1]">
          {isPlaceholder(project.summary) ? (
            <PlaceholderText text={project.summary} />
          ) : (
            project.summary
          )}
        </p>

        {/* Project Links */}
        {(project.liveLink || project.repoLink) && (
          <div className="mt-6 flex flex-wrap gap-4">
            {project.liveLink && (
              <div>
                {project.liveLink.url ? (
                  <a
                    href={project.liveLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg bg-[#d4af37] px-4 py-2 text-sm font-semibold text-[#070e1a] transition-colors hover:bg-[#e8c868]"
                  >
                    {project.liveLink.label}
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-2 rounded-lg border border-[#1d304d] bg-[#0d1829] px-3 py-2 text-xs">
                    <span className="font-medium text-[#94a3b8]">
                      {project.liveLink.label}:
                    </span>
                    <PlaceholderText text={project.liveLink.placeholder} />
                  </div>
                )}
              </div>
            )}

            {project.repoLink && (
              <div>
                {project.repoLink.url ? (
                  <a
                    href={project.repoLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg border border-[#d4af37]/50 bg-[#0d1829] px-4 py-2 text-sm font-semibold text-[#f1f5f9] transition-colors hover:border-[#e8c868] hover:text-[#e8c868]"
                  >
                    {project.repoLink.label}
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-2 rounded-lg border border-[#1d304d] bg-[#0d1829] px-3 py-2 text-xs">
                    <span className="font-medium text-[#94a3b8]">
                      {project.repoLink.label}:
                    </span>
                    <PlaceholderText text={project.repoLink.placeholder} />
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </header>

      {/* Structured Case Study Sections */}
      <div className="mt-10 space-y-10">
        {/* Problem */}
        <section aria-labelledby="section-problem">
          <h2
            id="section-problem"
            className="font-mono text-sm font-semibold tracking-wider text-[#e8c868] uppercase"
          >
            Problem
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#cbd5e1]">
            {isPlaceholder(project.problem) ? (
              <PlaceholderText text={project.problem} />
            ) : (
              project.problem
            )}
          </p>
        </section>

        {/* My Role */}
        <section aria-labelledby="section-role">
          <h2
            id="section-role"
            className="font-mono text-sm font-semibold tracking-wider text-[#e8c868] uppercase"
          >
            My Role
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#cbd5e1]">
            {isPlaceholder(project.myRole) ? (
              <PlaceholderText text={project.myRole} />
            ) : (
              project.myRole
            )}
          </p>
        </section>

        {/* Solution */}
        <section aria-labelledby="section-solution">
          <h2
            id="section-solution"
            className="font-mono text-sm font-semibold tracking-wider text-[#e8c868] uppercase"
          >
            Solution
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#cbd5e1]">
            {isPlaceholder(project.solution) ? (
              <PlaceholderText text={project.solution} />
            ) : (
              project.solution
            )}
          </p>
        </section>

        {/* Features */}
        <section aria-labelledby="section-features">
          <h2
            id="section-features"
            className="font-mono text-sm font-semibold tracking-wider text-[#e8c868] uppercase"
          >
            Features
          </h2>
          <ul className="mt-3 space-y-2.5 text-base text-[#cbd5e1]">
            {project.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]"
                />
                <span>
                  {isPlaceholder(feature) ? (
                    <PlaceholderText text={feature} />
                  ) : (
                    feature
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Stack */}
        <section aria-labelledby="section-stack">
          <h2
            id="section-stack"
            className="font-mono text-sm font-semibold tracking-wider text-[#e8c868] uppercase"
          >
            Stack
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech, idx) => (
              <li
                key={idx}
                className="rounded-md border border-[#1d304d] bg-[#0d1829] px-3 py-1.5 font-mono text-xs text-[#f1f5f9]"
              >
                {isPlaceholder(tech) ? <PlaceholderText text={tech} /> : tech}
              </li>
            ))}
          </ul>
        </section>

        {/* Challenges */}
        <section aria-labelledby="section-challenges">
          <h2
            id="section-challenges"
            className="font-mono text-sm font-semibold tracking-wider text-[#e8c868] uppercase"
          >
            Challenges
          </h2>
          <ul className="mt-3 space-y-3 text-base leading-relaxed text-[#cbd5e1]">
            {project.challenges.map((challenge, idx) => (
              <li
                key={idx}
                className="rounded-lg border border-[#1d304d] bg-[#0d1829] p-4"
              >
                {isPlaceholder(challenge) ? (
                  <PlaceholderText text={challenge} />
                ) : (
                  challenge
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* Outcome */}
        {project.outcome && (
          <section aria-labelledby="section-outcome">
            <h2
              id="section-outcome"
              className="font-mono text-sm font-semibold tracking-wider text-[#e8c868] uppercase"
            >
              Outcome
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#cbd5e1]">
              {isPlaceholder(project.outcome) ? (
                <PlaceholderText text={project.outcome} />
              ) : (
                project.outcome
              )}
            </p>
          </section>
        )}

        {/* Screenshots */}
        <section aria-labelledby="section-screenshots">
          <h2
            id="section-screenshots"
            className="font-mono text-sm font-semibold tracking-wider text-[#e8c868] uppercase"
          >
            Screenshots
          </h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            {project.screenshots.map((shot, idx) => (
              <figure
                key={idx}
                className="overflow-hidden rounded-xl border border-[#1d304d] bg-[#0d1829]"
              >
                {shot.imageSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={shot.imageSrc}
                    alt={shot.caption}
                    className="aspect-video w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-video w-full flex-col items-center justify-center border-b border-[#1d304d] bg-[#070e1a] p-6 text-center">
                    <span className="font-mono text-xs text-[#94a3b8]">
                      16:9 Screenshot Slot
                    </span>
                    <span className="mt-2">
                      <PlaceholderText text={shot.caption} />
                    </span>
                  </div>
                )}
                <figcaption className="px-4 py-3 text-xs text-[#94a3b8]">
                  {isPlaceholder(shot.caption) ? (
                    <PlaceholderText text={shot.caption} />
                  ) : (
                    shot.caption
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
