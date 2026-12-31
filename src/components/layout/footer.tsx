
"use client";

import { motion } from "motion/react";
import {
  FiArrowUpRight,
  FiArrowUp,
  FiMail,
  FiGithub,
  FiLinkedin,
  FiHeart,
  FiCode,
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

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#351525] text-white">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#A52D50]/20 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#A52D50]/15 blur-[100px]" />

      <div className="relative mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="border-b border-white/10 py-20 sm:py-28"
        >
          <div className="mb-7 flex items-center gap-3">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#D49AAA]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#D49AAA]">
              AVAILABLE FOR NEW OPPORTUNITIES
            </span>
          </div>

          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-7xl lg:text-8xl">
                LET&apos;S BUILD
                <br />
                <span className="text-[#D49AAA]">
                  SOMETHING GREAT.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
                Have an exciting idea or project in mind?
                Let&apos;s work together and turn your vision
                into something extraordinary.
              </p>
            </div>

            <a
              href="#contact"
              className="group flex w-fit shrink-0 items-center gap-4 rounded-full bg-[#A52D50] px-8 py-5 text-sm font-bold text-white shadow-[0_10px_35px_rgba(165,45,80,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#C44369]"
            >
              Let&apos;s Talk
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                <FiArrowUpRight size={20} />
              </span>
            </a>
          </div>
        </motion.div>

        {/* Footer main content */}
        <div className="grid gap-12 border-b border-white/10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-20">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A52D50] text-xl font-bold text-white">
                S.
              </div>

              <div>
                <h3 className="text-xl font-bold tracking-tight">
                  Siam Sheikh
                </h3>
                <p className="mt-0.5 text-xs tracking-wide text-white/50">
                  SOFTWARE ENGINEER
                </p>
              </div>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/55">
              Building modern, meaningful and high-performance
              digital experiences with creativity and technology.
            </p>

            {/* Social links */}
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={
                      social.label === "Email" ? undefined : "_blank"
                    }
                    rel={
                      social.label === "Email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-[#D49AAA] hover:bg-[#A52D50] hover:text-white"
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-7 text-sm font-bold tracking-wider text-white">
              QUICK LINKS
            </h4>

            <ul className="grid grid-cols-2 gap-x-5 gap-y-4">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/55 transition-colors duration-300 hover:text-[#D49AAA]"
                  >
                    <FiArrowRight
                      size={14}
                      className="text-[#A52D50] transition-transform duration-300 group-hover:translate-x-1"
                    />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-7 text-sm font-bold tracking-wider text-white">
              GET IN TOUCH
            </h4>

            <p className="mb-5 text-sm leading-7 text-white/55">
              Have a question, opportunity or collaboration
              idea? My inbox is always open.
            </p>

            <a
              href="mailto:siamsheikh2m02@gmail.com"
              className="group inline-flex items-center gap-3 break-all text-sm font-semibold text-[#D49AAA] transition-colors hover:text-white"
            >
              <FiMail size={18} className="shrink-0" />
              siamsheikh2m02@gmail.com
              <FiArrowUpRight
                size={16}
                className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5">
              <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.7)]" />
              <span className="text-xs font-medium text-white/65">
                Open to opportunities
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-5 py-7 sm:flex-row">
          <p className="text-center text-xs text-white/40 sm:text-left">
            © {currentYear} Siam Sheikh. All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-xs text-white/40">
            Designed & Built with
            <FiHeart className="fill-[#D49AAA] text-[#D49AAA]" size={13} />
            by Siam Sheikh
          </p>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D49AAA] hover:bg-[#A52D50]"
          >
            <FiArrowUp
              size={20}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
