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
import {
  FiArrowUpRight,
  FiCode,
  FiLayers,
  FiStar,
} from "react-icons/fi";

const technologies: {
  name: string;
  Icon: IconType;
  color: string;
  position: string;
  delay: number;
}[] = [
  {
    name: "TypeScript",
    Icon: SiTypescript,
    color: "#3178C6",
    position: "left-[5%] top-[17%]",
    delay: 0,
  },
  {
    name: "JavaScript",
    Icon: SiJavascript,
    color: "#E8C928",
    position: "right-[5%] top-[15%]",
    delay: 0.5,
  },
  {
    name: "Tailwind CSS",
    Icon: SiTailwindcss,
    color: "#38BDF8",
    position: "left-[1%] bottom-[20%]",
    delay: 1,
  },
  {
    name: "Node.js",
    Icon: SiNodedotjs,
    color: "#5FA04E",
    position: "right-[3%] bottom-[18%]",
    delay: 1.5,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" as const },
  },
};

function TechBubble({
  name,
  Icon,
  color,
  position,
  delay,
  reducedMotion,
}: {
  name: string;
  Icon: IconType;
  color: string;
  position: string;
  delay: number;
  reducedMotion: boolean;
}) {
  return (
    <motion.div
      className={`absolute ${position} z-20`}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      animate={
        reducedMotion
          ? undefined
          : { y: [0, -12, 0], rotate: [0, 4, 0] }
      }
      transition={{
        opacity: { duration: 0.5, delay },
        scale: { duration: 0.5, delay },
        y: { duration: 4 + delay, repeat: Infinity, ease: "easeInOut" },
        rotate: {
          duration: 5 + delay,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
    >
      <div className="group flex items-center gap-2.5 rounded-2xl border border-white/15 bg-[#351525]/85 px-3 py-3 shadow-[0_15px_45px_rgba(20,0,10,0.3)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#D49AAA]/60 sm:gap-3 sm:px-4">
        <Icon size={23} color={color} />
        <span className="text-xs font-semibold text-white sm:text-sm">
          {name}
        </span>
      </div>
    </motion.div>
  );
}

function TechnologyVisual({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[570px]">
      {/* Background glow */}
      <div className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A52D50]/20 blur-[85px]" />

      {/* Decorative background text */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[100px] font-black tracking-tighter text-[#A52D50]/[0.045] sm:text-[145px]">
        CODE
      </div>

      {/* Orbit rings */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#A52D50]/25"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D49AAA]/40"
        animate={reducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      {/* Orbit dots */}
      <motion.div
        className="absolute left-1/2 top-[11%] h-3 w-3 rounded-full bg-[#A52D50] shadow-[0_0_20px_5px_rgba(165,45,80,0.35)]"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "0 220px" }}
      />

      <motion.div
        className="absolute bottom-[15%] right-[15%] h-2.5 w-2.5 rounded-full bg-[#D49AAA] shadow-[0_0_18px_5px_rgba(212,154,170,0.4)]"
        animate={
          reducedMotion ? undefined : { scale: [1, 1.7, 1], opacity: [0.5, 1, 0.5] }
        }
        transition={{ duration: 2.5, repeat: Infinity }}
      />

      {/* Floating technology badges */}
      {technologies.map((tech) => (
        <TechBubble
          key={tech.name}
          {...tech}
          reducedMotion={reducedMotion}
        />
      ))}

      {/* Main React card */}
      <motion.div
        className="absolute left-1/2 top-1/2 z-10 flex h-[43%] w-[43%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[32px] border border-white/60 bg-white/75 shadow-[0_25px_80px_rgba(80,20,45,0.16)] backdrop-blur-2xl sm:rounded-[42px]"
        initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        animate={
          reducedMotion
            ? undefined
            : { y: ["-50%", "calc(-50% - 9px)", "-50%"] }
        }
        style={{ translateX: "-50%" }}
      >
        <div className="absolute inset-3 rounded-[25px] border border-[#A52D50]/10 sm:inset-4 sm:rounded-[32px]" />

        <motion.div
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="relative"
        >
          <SiReact
            className="h-24 w-24 drop-shadow-[0_12px_25px_rgba(97,218,251,0.25)] sm:h-36 sm:w-36"
            color="#61DAFB"
          />
        </motion.div>

        <div className="absolute bottom-[-17px] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#E9DCE1] bg-white px-4 py-2 shadow-lg">
          <span className="h-2 w-2 rounded-full bg-[#61DAFB]" />
          <span className="text-xs font-bold tracking-wide text-[#351525]">
            REACT.JS
          </span>
        </div>
      </motion.div>

      {/* Next.js floating glass panel */}
      <motion.div
        className="absolute bottom-[10%] left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-white/15 bg-[#351525] px-4 py-3 text-white shadow-[0_15px_40px_rgba(53,21,37,0.3)] sm:bottom-[8%] sm:px-5 sm:py-4"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        animate={
          reducedMotion ? undefined : { y: [0, -7, 0] }
        }
        transition={{
          opacity: { duration: 0.7, delay: 0.4 },
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <SiNextdotjs size={30} />
        <div>
          <p className="text-sm font-bold">Next.js</p>
          <p className="text-[10px] text-white/55">Modern web framework</p>
        </div>
        <FiArrowUpRight className="ml-2 text-[#D49AAA]" size={18} />
      </motion.div>

      {/* Small decorative code card */}
      <motion.div
        className="absolute right-[5%] top-[38%] z-20 hidden rounded-xl border border-white/15 bg-[#351525]/90 p-3 shadow-xl backdrop-blur-lg sm:block"
        initial={{ opacity: 0, x: 25 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        animate={reducedMotion ? undefined : { y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.6 },
          y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <div className="mb-2 flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E87991]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#E8C928]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#61C58A]" />
        </div>
        <div className="space-y-1 font-mono text-[9px]">
          <p className="text-[#D49AAA]">const <span className="text-white">build</span> = () =&gt; {"{"}</p>
          <p className="pl-3 text-[#61DAFB]">createExperience();</p>
          <p className="text-[#D49AAA]">{"}"}</p>
        </div>
      </motion.div>

      {/* Bottom left code icon */}
      <motion.div
        className="absolute bottom-[13%] left-[12%] z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#A52D50]/10 bg-white shadow-lg sm:h-14 sm:w-14"
        animate={
          reducedMotion ? undefined : { rotate: [0, 8, 0, -8, 0], y: [0, -5, 0] }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <FiCode size={25} className="text-[#A52D50]" />
      </motion.div>

      {/* Sparkles */}
      <FiStar  className="absolute left-[47%] top-[8%] text-[#A52D50]/50" size={22} />
      <FiStar  className="absolute bottom-[28%] right-[12%] text-[#D49AAA]" size={18} />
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
      className="relative overflow-hidden bg-[#F5F5F5] py-24 sm:py-28 lg:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#D49AAA]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#A52D50]/[0.06] blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-16 xl:gap-20">
        {/* LEFT: Animated technology showcase */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -45 }}
          animate={isInView || reducedMotion ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 lg:order-1"
        >
          <TechnologyVisual reducedMotion={reducedMotion} />
        </motion.div>

        {/* RIGHT: About content */}
        <div className="order-1 lg:order-2">
          <motion.div
            variants={reveal}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-[2px] w-9 bg-[#A52D50]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#A52D50]">
              01 / About me
            </span>
          </motion.div>

          <motion.h2
            variants={reveal}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.12, duration: 0.8 }}
            className="max-w-xl text-4xl font-bold leading-[1.12] tracking-tight text-[#351525] sm:text-5xl xl:text-[62px]"
          >
            Turning ideas into{" "}
            <span className="relative inline-block text-[#A52D50]">
              digital experiences.
              <motion.span
                className="absolute -bottom-1 left-0 h-[3px] rounded-full bg-[#D49AAA]"
                initial={{ width: 0 }}
                animate={isInView ? { width: "100%" } : { width: 0 }}
                transition={{ duration: 0.9, delay: 0.8 }}
              />
            </span>
          </motion.h2>

          <motion.p
            variants={reveal}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="mt-7 max-w-xl text-base leading-8 text-[#351525]/70 sm:text-lg"
          >
            I&apos;m Siam Sheikh, a Software Engineer and Web Developer
            passionate about building modern, responsive, and user-focused
            digital products. I enjoy transforming ideas into clean,
            functional experiences using modern web technologies.
          </motion.p>

          <motion.p
            variants={reveal}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.35, duration: 0.8 }}
            className="mt-4 max-w-xl text-sm leading-7 text-[#351525]/60 sm:text-base"
          >
            From crafting interactive interfaces to developing scalable web
            applications, I focus on thoughtful design, performance, and
            writing maintainable code.
          </motion.p>

          {/* Experience / focus cards */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mt-9 grid grid-cols-2 gap-3 sm:gap-4"
          >
            <div className="group rounded-2xl border border-[#E9DCE1] bg-white/80 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#D49AAA] hover:shadow-[0_15px_35px_rgba(165,45,80,0.08)] sm:p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#A52D50]/10 text-[#A52D50] transition-transform duration-300 group-hover:rotate-[-8deg]">
                <FiLayers size={20} />
              </div>
              <p className="text-xl font-bold text-[#351525] sm:text-2xl">
                5+ Years
              </p>
              <p className="mt-1 text-xs text-[#351525]/55 sm:text-sm">
                Web development experience
              </p>
            </div>

            <div className="group rounded-2xl border border-[#E9DCE1] bg-white/80 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#D49AAA] hover:shadow-[0_15px_35px_rgba(165,45,80,0.08)] sm:p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#A52D50]/10 text-[#A52D50] transition-transform duration-300 group-hover:rotate-[-8deg]">
                <FiCode size={20} />
              </div>
              <p className="text-xl font-bold text-[#351525] sm:text-2xl">
                React & Next.js
              </p>
              <p className="mt-1 text-xs text-[#351525]/55 sm:text-sm">
                Frontend development focus
              </p>
            </div>
          </motion.div>

          {/* Technology tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="mt-7"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#351525]/45">
              Technologies I work with
            </p>
            <div className="flex flex-wrap gap-2">
              {["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#A52D50]/15 bg-white/70 px-3.5 py-2 text-xs font-semibold text-[#351525]/75 transition-all duration-300 hover:border-[#A52D50] hover:bg-[#A52D50] hover:text-white"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-9"
          >
            <Link
              href="/about"
              className="group inline-flex items-center gap-4 rounded-full bg-[#A52D50] px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(165,45,80,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#85213F] hover:shadow-[0_18px_38px_rgba(165,45,80,0.3)]"
            >
              More About Me
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                <FiArrowUpRight size={17} />
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}