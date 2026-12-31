"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiBriefcase,
  FiCalendar,
  FiCode,
  FiMapPin,
  FiZap,
  FiStar,
} from "react-icons/fi";
import { FaLaptopCode, FaReact } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";

const experiences = [
  {
    id: "01",
    role: "Web Developer",
    company: "Independent & Client Work",
    type: "Full-time",
    location: "Remote",
    duration: "2024 — Present",
    description:
      "Working with modern web technologies to build responsive, scalable, and high-performance web applications.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    current: true,
    icon: SiNextdotjs,
    iconLabel: "Next.js",
  },
  {
    id: "02",
    role: "Frontend Developer",
    company: "Frontend & UI Projects",
    type: "Project-Based",
    location: "Remote",
    duration: "2023 — 2024",
    description:
      "Developed modern and responsive web interfaces with clean, reusable, and maintainable code.",
    technologies: ["React", "JavaScript", "CSS3", "Bootstrap", "Git"],
    current: false,
    icon: FaReact,
    iconLabel: "React",
  },
  {
    id: "03",
    role: "Web Development Journey",
    company: "Learning & Projects",
    type: "Self Learning",
    location: "Bangladesh",
    duration: "2021 — 2023",
    description:
      "Built a strong foundation in web development through continuous learning and hands-on practice.",
    technologies: ["HTML5", "CSS3", "JavaScript", "GitHub", "Bootstrap"],
    current: false,
    icon: FaLaptopCode,
    iconLabel: "Development",
  },
];

const stats = [
  { value: "03+", label: "Projects & Experience", icon: FiBriefcase },
  { value: "20+", label: "Technologies", icon: FiCode },
  { value: "100%", label: "Dedication", icon: FiZap },
  { value: "Lifetime", label: "Learning Mindset", icon: FiStar },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function ExperienceSection() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#F5F5F5] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.45fr] lg:gap-14">
          {/* LEFT CONTENT */}
          <motion.div
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            className="relative"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#A52D50]" />
              <span className="text-xs font-semibold tracking-wide text-[#A52D50]">
                03 / My Journey
              </span>
            </div>

            <h2 className="max-w-xl text-3xl font-bold leading-[1.12] tracking-tight text-[#351525] sm:text-4xl lg:text-5xl">
              Experience{" "}
              <span className="text-[#A52D50]">&amp; Journey.</span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-7 text-[#351525]/70 sm:leading-8">
              Every experience is a step forward. Here&apos;s a look at my
              professional journey, the work I&apos;ve been involved in, and the
              technologies I use to turn ideas into reality.
            </p>

            {/* Learning card */}
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-[#E9DCE1] bg-white p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#A52D50]/10 text-[#A52D50]">
                <FiStar size={20} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#351525]">
                  Continuous Learning
                </h3>
                <p className="mt-0.5 text-xs text-[#351525]/60 sm:text-sm">
                  Always exploring new technologies
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              {stats.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <motion.div
                    key={stat.label}
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06, duration: 0.4 }}
                    className="rounded-2xl border border-[#E9DCE1] bg-white p-4 transition-colors duration-200 hover:border-[#D49AAA]"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon size={18} className="shrink-0 text-[#A52D50]" />
                      <span className="text-xl font-bold tabular-nums text-[#351525] sm:text-2xl">
                        {stat.value}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-[#351525]/60">
                      {stat.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT TIMELINE */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute bottom-8 left-[19px] top-8 w-[2px] bg-[#E9DCE1] sm:left-[22px]" />

            <div className="space-y-6">
              {experiences.map((experience, index) => {
                const Icon = experience.icon;

                return (
                  <motion.div
                    key={experience.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="relative pl-12 sm:pl-14"
                  >
                    {/* Timeline marker */}
                    <div className="absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#F5F5F5] bg-[#A52D50] text-white sm:h-11 sm:w-11">
                      <FiBriefcase size={16} />
                    </div>

                    {/* Experience card */}
                    <div className="group rounded-[20px] border border-[#E9DCE1] bg-white p-5 transition-[border-color,box-shadow] duration-200 hover:border-[#D49AAA] hover:shadow-[0_12px_32px_rgba(53,21,37,0.06)] sm:p-7">
                      {/* Top row */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[#A52D50]/10 px-3.5 py-1 text-xs font-semibold tabular-nums text-[#A52D50]">
                            Experience {experience.id}
                          </span>

                          {experience.current && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E2F8E8] px-3 py-1 text-xs font-semibold text-[#1B6B3A]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#22B65B]" />
                              Current
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-xs font-semibold tabular-nums text-[#351525]/80 sm:text-sm">
                          <FiCalendar className="text-[#A52D50]" size={15} />
                          {experience.duration}
                        </div>
                      </div>

                      {/* Main card content */}
                      <div className="mt-5 grid gap-5 md:grid-cols-[80px_1fr] xl:grid-cols-[80px_1fr_210px]">
                        {/* Icon tile */}
                        <div className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-2xl border border-[#E9DCE1] bg-[#F5F5F5] text-[#A52D50]">
                          <Icon size={32} />
                          <span className="text-[11px] font-semibold text-[#351525]">
                            {experience.iconLabel}
                          </span>
                        </div>

                        {/* Details */}
                        <div>
                          <h3 className="text-lg font-bold text-[#351525] sm:text-xl">
                            {experience.role}
                          </h3>

                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#351525]/65 sm:text-sm">
                            <span className="flex items-center gap-1.5">
                              <FiBriefcase className="text-[#A52D50]" size={13} />
                              {experience.company}
                            </span>

                            <span className="hidden text-[#D49AAA] sm:inline">|</span>
                            <span>{experience.type}</span>
                            <span className="hidden text-[#D49AAA] sm:inline">|</span>

                            <span className="flex items-center gap-1">
                              <FiMapPin className="text-[#A52D50]" size={13} />
                              {experience.location}
                            </span>
                          </div>

                          <p className="mt-3 text-sm leading-6 text-[#351525]/70">
                            {experience.description}
                          </p>
                        </div>

                        {/* Tech stack */}
                        <div className="border-t border-[#E9DCE1] pt-4 xl:border-l xl:border-t-0 xl:pl-5 xl:pt-0">
                          <h4 className="mb-2.5 text-xs font-semibold text-[#351525]/75">
                            Tech stack
                          </h4>

                          <div className="flex flex-wrap gap-1.5">
                            {experience.technologies.map((technology) => (
                              <span
                                key={technology}
                                className="rounded-full border border-[#E9DCE1] bg-[#F5F5F5] px-2.5 py-1 text-[11px] font-medium text-[#351525]/80"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>

                          <div className="mt-4 flex justify-end">
                            <a
                              href="#projects"
                              aria-label={`Explore projects related to ${experience.role}`}
                              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#A52D50] text-white transition-colors duration-200 hover:bg-[#351525]"
                            >
                              <FiArrowRight size={17} />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-16 rounded-[20px] bg-[#A52D50] px-6 py-8 text-white sm:px-10 lg:px-12"
        >
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white">
                <FiStar size={22} />
              </div>

              <div>
                <h3 className="text-lg font-bold sm:text-xl">
                  A Journey of Growth &amp; Learning
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-white/85">
                  From learning the fundamentals to building real-world solutions
                  — my focus is continuous improvement and creating meaningful
                  digital experiences.
                </p>
              </div>
            </div>

            <a
              href="#projects"
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#351525] transition-colors duration-200 hover:bg-[#351525] hover:text-white"
            >
              Explore My Projects
              <FiArrowUpRight size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
