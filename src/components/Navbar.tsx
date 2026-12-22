"use client";

import Link from "next/link";
import { useState } from "react";
import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1d304d] bg-[#070e1a]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-[#f1f5f9] transition-colors hover:text-[#e8c868]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#d4af37]/50 bg-[#0d1829] font-mono text-sm font-bold text-[#e8c868]">
            {portfolioData.brand.monogram}
          </span>
          <span>{portfolioData.brand.name}</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#94a3b8] transition-colors hover:text-[#e8c868]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-md border border-[#1d304d] bg-[#0d1829] px-3 py-2 text-sm font-medium text-[#f1f5f9] transition-colors hover:border-[#d4af37]/60 hover:text-[#e8c868] sm:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#1d304d] bg-[#0d1829] px-4 py-3 sm:hidden"
        >
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-[#f1f5f9] transition-colors hover:bg-[#132238] hover:text-[#e8c868]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
