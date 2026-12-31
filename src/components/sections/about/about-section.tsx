"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
} from "react-icons/si";
import { FiArrowUpRight, FiCode, FiLayers } from "react-icons/fi";

const stackItems: {
  name: string;
  role: string;
  Icon: IconType;
  color: string;
}[] = [
  { name: "React", role: "UI Architecture", Icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", role: "App Router & SSR", Icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "TypeScript", role: "Type Safety", Icon: SiTypescript, color: "#3178C6" },
  { name: "Tailwind CSS", role: "Design Systems", Icon: SiTailwindcss, color: "#38BDF8" },
  { name: "JavaScript", role: "Web Standards", Icon: SiJavascript, color: "#E8C928" },
  { name: "Node.js", role: "API & Runtime", Icon: SiNodedotjs, color: "#5FA04E" },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

function TechnologyVisual() {
  return (
    <div className="mx-auto w-full max-w-[540px] overflow-hidden rounded-2xl border border-[#E9DCE1] bg-[#351525] p-6 text-white shadow-[0_20px_50px_rgba(53,21,37,0.12)] sm:p-8">
      {/* Studio header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E87991]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E8C928]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#61C58A]" />
          <span className="ml-2 font-mono text-xs text-white/55">
            stack.config.ts
          </span>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#D49AAA]">
          Production Stack
        </span>
      </div>

      {/* Code snippet */}
      <div className="mt-5 rounded-xl border border-white/10 bg-[#270F1B] p-4 font-mono text-xs leading-6 sm:text-sm">
        <p className="text-[#D49AAA]">
          const <span className="text-white">engineer</span> = {"{"}
        </p>
        <p className="pl-4 text-white/80">
          focus: <span className="text-[#61DAFB]">&quot;Modern Web Applications&quot;</span>,
        </p>
        <p className="pl-4 text-white/80">
          craft: <span className="text-[#61C58A]">&quot;Clean Code &amp; Responsive UI&quot;</span>,
        </p>
        <p className="text-[#D49AAA]">{"};"}</p>
      </div>

      {/* Core stack grid */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stackItems.map(({ name, role, Icon, color }) => (
          <div
            key={name}
            className="rounded-xl border border-white/10 bg-white/5 p-3.5 transition-colors duration-200 hover:border-[#D49AAA]/50 hover:bg-white/10"
          >
            <Icon size={22} style={{ color }} />
            <p className="mt-3 text-sm font-semibold text-white">{name}</p>
            <p className="mt-0.5 text-[11px] text-white/55">{role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-[#F5F5F5] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* LEFT: Technology showcase */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={isInView || reducedMotion ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="order-2 lg:order-1"
        >
          <TechnologyVisual />
        </motion.div>

        {/* RIGHT: About content */}
        <div className="order-1 lg:order-2">
          <motion.div
            variants={reveal}
            initial={reducedMotion ? false : "hidden"}
            animate={isInView || reducedMotion ? "visible" : "hidden"}
            className="mb-4 flex items-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[#A52D50]" />
            <span className="text-xs font-semibold tracking-wide text-[#A52D50]">
              01 / About me
            </span>
          </motion.div>

          <motion.h2
            variants={reveal}
            initial={reducedMotion ? false : "hidden"}
            animate={isInView || reducedMotion ? "visible" : "hidden"}
            transition={{ delay: 0.08, duration: 0.6 }}
            className="max-w-xl text-3xl font-bold leading-[1.12] tracking-tight text-[#351525] sm:text-4xl lg:text-5xl"
          >
            Turning ideas into{" "}
            <span className="text-[#A52D50]">digital experiences.</span>
          </motion.h2>

          <motion.p
            variants={reveal}
            initial={reducedMotion ? false : "hidden"}
            animate={isInView || reducedMotion ? "visible" : "hidden"}
            transition={{ delay: 0.16, duration: 0.6 }}
            className="mt-5 max-w-xl text-base leading-7 text-[#351525]/70"
          >
            I&apos;m Siam Sheikh, a Software Engineer and Web Developer
            passionate about building modern, responsive, and user-focused
            digital products. I enjoy transforming ideas into clean,
            functional experiences using modern web technologies.
          </motion.p>

          {/* Experience / focus cards */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={isInView || reducedMotion ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.24, duration: 0.55 }}
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            <div className="rounded-2xl border border-[#E9DCE1] bg-white p-5 transition-colors duration-200 hover:border-[#D49AAA] sm:p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#A52D50]/10 text-[#A52D50]">
                <FiLayers size={19} />
              </div>
              <p className="text-xl font-bold tabular-nums text-[#351525] sm:text-2xl">
                5+ Years
              </p>
              <p className="mt-1 text-xs text-[#351525]/60 sm:text-sm">
                Web development experience
              </p>
            </div>

            <div className="rounded-2xl border border-[#E9DCE1] bg-white p-5 transition-colors duration-200 hover:border-[#D49AAA] sm:p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#A52D50]/10 text-[#A52D50]">
                <FiCode size={19} />
              </div>
              <p className="text-xl font-bold text-[#351525] sm:text-2xl">
                React &amp; Next.js
              </p>
              <p className="mt-1 text-xs text-[#351525]/60 sm:text-sm">
                Frontend development focus
              </p>
            </div>
          </motion.div>

          {/* Technology tags */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={isInView || reducedMotion ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.55 }}
            className="mt-7"
          >
            <p className="mb-3 text-xs font-semibold text-[#351525]/55">
              Technologies I work with
            </p>
            <div className="flex flex-wrap gap-2">
              {["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#E9DCE1] bg-white px-3.5 py-1.5 text-xs font-medium text-[#351525]/80 transition-colors duration-200 hover:border-[#A52D50] hover:text-[#A52D50]"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={isInView || reducedMotion ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.36, duration: 0.55 }}
            className="mt-8"
          >
            <Link
              href="#experience"
              className="group inline-flex items-center gap-3 rounded-full bg-[#A52D50] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#351525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A52D50]"
            >
              More About Me
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <FiArrowUpRight size={15} />
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
