"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  FiArrowUpRight,
  FiArrowUp,
  FiMail,
  FiGithub,
  FiLinkedin,
  FiHeart,
  FiArrowRight,
} from "react-icons/fi";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/siamsheikh7",
    icon: FiGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/siam-sheikh/",
    icon: FiLinkedin,
  },
  {
    label: "Email",
    href: "mailto:siamsheikh2m02@gmail.com",
    icon: FiMail,
  },
];

const emptySubscribe = () => () => {};

export default function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );
  const reducedMotion = useReducedMotion() ?? false;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#351525] text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Main CTA */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-b border-white/10 py-16 sm:py-24"
        >
          <div className="mb-6 flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#D49AAA]" />
            <span className="text-xs font-semibold tracking-wide text-[#D49AAA]">
              Available for new opportunities
            </span>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                Let&apos;s build
                <br />
                <span className="text-[#D49AAA]">something great</span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-7 text-white/70">
                Have an exciting idea or project in mind? Let&apos;s work together
                and turn your vision into a clean, high-performing digital product.
              </p>
            </div>

            <a
              href="#contact"
              className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#A52D50] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#C44369] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D49AAA]"
            >
              Let&apos;s Talk
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <FiArrowUpRight size={18} />
              </span>
            </a>
          </div>
        </motion.div>

        {/* Footer main content */}
        <div className="grid gap-12 border-b border-white/10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#A52D50] font-[family-name:var(--font-heading)] text-lg font-bold text-white">
                S.
              </div>

              <div>
                <h3 className="text-lg font-bold tracking-tight">
                  Siam Sheikh
                </h3>
                <p className="text-xs text-white/60">
                  Software Engineer
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
              Building modern, meaningful, and high-performance digital
              experiences with clean architecture and thoughtful design.
            </p>

            {/* Social links */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.label === "Email" ? undefined : "_blank"}
                    rel={
                      social.label === "Email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition-colors duration-200 hover:border-[#D49AAA] hover:bg-[#A52D50] hover:text-white focus-visible:outline-2 focus-visible:outline-[#D49AAA]"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-6 text-sm font-semibold text-white">
              Quick links
            </h4>

            <ul className="grid grid-cols-2 gap-x-5 gap-y-3.5">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors duration-200 hover:text-[#D49AAA]"
                  >
                    <FiArrowRight
                      size={13}
                      className="text-[#D49AAA] transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-6 text-sm font-semibold text-white">
              Get in touch
            </h4>

            <p className="mb-5 text-sm leading-7 text-white/65">
              Have a question, opportunity, or collaboration idea? My inbox is
              always open.
            </p>

            <a
              href="mailto:siamsheikh2m02@gmail.com"
              className="group inline-flex items-center gap-2.5 break-all text-sm font-semibold text-[#D49AAA] transition-colors hover:text-white"
            >
              <FiMail size={16} className="shrink-0" />
              siamsheikh2m02@gmail.com
              <FiArrowUpRight
                size={15}
                className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
              <span className="text-xs font-medium text-white/75">
                Open to opportunities
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 py-7 sm:flex-row">
          <p className="text-center text-xs text-white/50 sm:text-left">
            © {currentYear} Siam Sheikh. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-white/50">
            Designed &amp; built with
            <FiHeart className="fill-[#D49AAA] text-[#D49AAA]" size={13} />
            by Siam Sheikh
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors duration-200 hover:border-[#D49AAA] hover:bg-[#A52D50] focus-visible:outline-2 focus-visible:outline-[#D49AAA]"
          >
            <FiArrowUp
              size={18}
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
