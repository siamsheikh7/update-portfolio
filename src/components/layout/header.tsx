
"use client";

import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[#351525]/5 bg-[#F5F5F5]/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="#home"
          className="font-[family-name:var(--font-heading)] text-2xl font-bold"
        >
          Siam<span className="text-[#A52D50]">.</span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#351525]/70 transition hover:text-[#A52D50]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          href="#contact"
          className="hidden rounded-full bg-[#A52D50] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#351525] md:block"
        >
          Let&apos;s Talk
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[#351525] md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="flex flex-col gap-5 border-t border-[#351525]/10 bg-[#F5F5F5] px-8 py-6 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
