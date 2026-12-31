"use client";

import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[#351525]/10 bg-[#F5F5F5]/90 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          href="#home"
          className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight text-[#351525] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A52D50]"
        >
          Siam<span className="text-[#A52D50]">.</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#351525]/75 transition-colors duration-200 hover:text-[#A52D50] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A52D50]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          href="#contact"
          className="hidden rounded-full bg-[#A52D50] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#351525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A52D50] md:inline-flex"
        >
          Let&apos;s Talk
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-[#351525] transition-colors hover:bg-[#351525]/5 focus-visible:outline-2 focus-visible:outline-[#A52D50] md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="flex flex-col gap-1 border-t border-[#351525]/10 bg-[#F5F5F5] px-5 py-4 md:hidden"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#351525]/85 transition-colors hover:bg-white hover:text-[#A52D50]"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-[#A52D50] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#351525]"
          >
            Let&apos;s Talk
          </Link>
        </div>
      )}
    </header>
  );
}
