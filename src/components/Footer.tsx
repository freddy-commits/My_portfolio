import { portfolioData } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#1d304d] bg-[#070e1a]">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-[#94a3b8] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          &copy; 2026 {portfolioData.brand.name}.{" "}
          {portfolioData.brand.location}.
        </p>
        <p className="font-mono text-xs text-[#94a3b8]">
          Built with Next.js, TypeScript &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
