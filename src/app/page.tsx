import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import { PlaceholderText } from "@/components/PlaceholderText";

export default function HomePage() {
  const { hero, about, skills, projects, contact } = portfolioData;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      {/* 1. Hero */}
      <section
        aria-labelledby="hero-heading"
        className="border-b border-[#1d304d] py-16 sm:py-24"
      >
        <p className="font-mono text-xs font-medium tracking-wider text-[#e8c868] uppercase">
          {hero.eyebrow}
        </p>
        <h1
          id="hero-heading"
          className="mt-3 text-4xl font-bold tracking-tight text-[#f1f5f9] sm:text-5xl"
        >
          {hero.name}
        </h1>
        <p className="mt-3 text-xl font-medium text-[#cbd5e1] sm:text-2xl">
          {hero.role}
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#94a3b8] sm:text-lg">
          {hero.pitch}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href={hero.primaryCta.href}
            className="inline-flex items-center justify-center rounded-lg bg-[#d4af37] px-5 py-3 text-sm font-semibold text-[#070e1a] transition-colors hover:bg-[#e8c868]"
          >
            {hero.primaryCta.label}
          </Link>
          <Link
            href={hero.secondaryCta.href}
            className="inline-flex items-center justify-center rounded-lg border border-[#d4af37]/50 bg-[#0d1829] px-5 py-3 text-sm font-semibold text-[#f1f5f9] transition-colors hover:border-[#e8c868] hover:text-[#e8c868]"
          >
            {hero.secondaryCta.label}
          </Link>
        </div>
      </section>

      {/* 2. About */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="scroll-mt-20 border-b border-[#1d304d] py-14 sm:py-20"
      >
        <h2
          id="about-heading"
          className="text-2xl font-bold tracking-tight text-[#f1f5f9] sm:text-3xl"
        >
          {about.heading}
        </h2>
        <div className="mt-6 grid gap-8 md:grid-cols-5">
          <div className="space-y-4 text-base leading-relaxed text-[#cbd5e1] md:col-span-3">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
          <dl className="space-y-4 rounded-xl border border-[#1d304d] bg-[#0d1829] p-5 md:col-span-2">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-xs font-medium tracking-wider text-[#e8c868] uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm text-[#f1f5f9]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Skills */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="scroll-mt-20 border-b border-[#1d304d] py-14 sm:py-20"
      >
        <h2
          id="skills-heading"
          className="text-2xl font-bold tracking-tight text-[#f1f5f9] sm:text-3xl"
        >
          {skills.heading}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[#94a3b8] sm:text-base">
          {skills.description}
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {skills.groups.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-[#1d304d] bg-[#0d1829] p-5"
            >
              <h3 className="font-mono text-xs font-semibold tracking-wider text-[#e8c868] uppercase">
                {group.category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-[#1d304d] bg-[#070e1a] px-3 py-1.5 text-sm font-medium text-[#f1f5f9]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Projects */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="scroll-mt-20 border-b border-[#1d304d] py-14 sm:py-20"
      >
        <h2
          id="projects-heading"
          className="text-2xl font-bold tracking-tight text-[#f1f5f9] sm:text-3xl"
        >
          {projects.heading}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[#94a3b8] sm:text-base">
          {projects.description}
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.items.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* 5. Contact */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-20 py-14 sm:py-20"
      >
        <h2
          id="contact-heading"
          className="text-2xl font-bold tracking-tight text-[#f1f5f9] sm:text-3xl"
        >
          {contact.heading}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[#94a3b8] sm:text-base">
          {contact.description}
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {contact.items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between rounded-xl border border-[#1d304d] bg-[#0d1829] p-5"
            >
              <span className="font-mono text-xs font-medium tracking-wider text-[#e8c868] uppercase">
                {item.label}
              </span>
              <div className="mt-2">
                {item.href && !item.isPlaceholder ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-sm font-medium text-[#f1f5f9] underline decoration-[#d4af37]/50 underline-offset-4 transition-colors hover:text-[#e8c868]"
                  >
                    {item.value}
                  </a>
                ) : (
                  <PlaceholderText text={item.value} />
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-[#1d304d] bg-[#0d1829] p-5 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-[#e8c868] uppercase">
              Curriculum Vitae
            </p>
            <p className="mt-1 text-sm text-[#94a3b8]">
              {contact.cv.href
                ? "Download a PDF copy of my CV."
                : "CV file pending upload."}
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            {contact.cv.href ? (
              <a
                href={contact.cv.href}
                download
                className="inline-flex items-center justify-center rounded-lg bg-[#d4af37] px-4 py-2.5 text-sm font-semibold text-[#070e1a] transition-colors hover:bg-[#e8c868]"
              >
                {contact.cv.label}
              </a>
            ) : (
              <PlaceholderText text={contact.cv.placeholder} />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
