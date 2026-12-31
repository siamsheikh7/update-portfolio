
"use client";

import { motion } from "motion/react";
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
import {
  FaLaptopCode,
  FaReact,
} from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";

const experiences = [
  {
    id: "01",
    role: "Web Developer",
    company: "Your Company Name",
    type: "Full-time",
    location: "Remote",
    duration: "2024 — Present",
    description:
      "Working with modern web technologies to build responsive, scalable and high-performance web applications.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "MongoDB"],
    current: true,
    icon: SiNextdotjs,
    iconLabel: "Next.js",
  },
  {
    id: "02",
    role: "Frontend Developer",
    company: "Your Project Name",
    type: "Project-Based",
    location: "Remote",
    duration: "2023 — 2024",
    description:
      "Developed modern and responsive web interfaces with clean, reusable and maintainable code.",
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
  {
    value: "03+",
    label: "Projects & Experience",
    icon: FiBriefcase,
  },
  {
    value: "20+",
    label: "Technologies",
    icon: FiCode,
  },
  {
    value: "100%",
    label: "Dedication",
    icon: FiZap,
  },
  {
    value: "Lifetime",
    label: "Learning Mindset",
    icon: FiStar,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#F5F5F5] px-5 py-24 sm:px-8 lg:px-12"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#D49AAA]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-[#A52D50]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1500px]">
        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.5fr] lg:gap-14">

          {/* LEFT CONTENT */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="relative"
          >
            <div className="mb-7 flex items-center gap-4">
              <span className="h-[3px] w-14 rounded-full bg-[#A52D50]" />
              <span className="text-sm font-bold tracking-wide text-[#A52D50]">
                03 / My Journey
              </span>
            </div>

            <h2 className="max-w-xl text-5xl font-bold leading-[1.05] tracking-tight text-[#351525] sm:text-6xl xl:text-7xl">
              Experience
              <br />
              <span className="text-[#A52D50]">& Journey.</span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#6B5360] sm:text-lg">
              Every experience is a step forward. Here’s a look at my
              professional journey, the work I’ve been involved in,
              and the technologies I use to turn ideas into reality.
            </p>

            {/* Learning card */}
            <div className="mt-8 flex items-center gap-5 rounded-2xl border border-[#E9DCE1] bg-white/80 p-5 shadow-[0_8px_30px_rgba(53,21,37,0.04)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#A52D50]/10 text-[#A52D50]">
                <FiStar size={25} />
              </div>
              <div>
                <h3 className="font-bold text-[#351525]">
                  Continuous Learning
                </h3>
                <p className="mt-1 text-sm text-[#8B7180]">
                  Always exploring new technologies
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-7 grid grid-cols-2 gap-3">
              {stats.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="rounded-2xl border border-[#E9DCE1] bg-white/80 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#D49AAA] hover:shadow-lg sm:p-5"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="shrink-0 text-2xl text-[#A52D50]" />
                      <span className="text-2xl font-bold text-[#541D38]">
                        {stat.value}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-medium text-[#8B7180] sm:text-sm">
                      {stat.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <p className="mt-10 font-serif text-3xl italic leading-tight text-[#A52D50] sm:text-4xl">
              Let’s Build
              <br />
              Something Great Together.
            </p>
            <div className="ml-36 mt-3 h-2 w-32 -rotate-6 rounded-full border-t-[3px] border-[#A52D50]" />
          </motion.div>

          {/* RIGHT TIMELINE */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute bottom-8 left-[20px] top-8 w-[2px] bg-gradient-to-b from-[#D49AAA] via-[#A52D50] to-[#D49AAA] sm:left-[23px]" />

            <div className="space-y-7">
              {experiences.map((experience, index) => {
                const Icon = experience.icon;

                return (
                  <motion.div
                    key={experience.id}
                    initial={{ opacity: 0, x: 35 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.15,
                    }}
                    className="relative pl-12 sm:pl-14"
                  >
                    {/* Timeline marker */}
                    <div className="absolute left-0 top-7 z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#F5F5F5] bg-gradient-to-br from-[#C34B70] to-[#85183D] text-white shadow-lg sm:h-[46px] sm:w-[46px]">
                      <FiBriefcase size={18} />
                    </div>

                    {/* Experience card */}
                    <div className="group relative overflow-hidden rounded-[22px] border border-[#EADDE3] bg-white/90 p-5 shadow-[0_12px_35px_rgba(53,21,37,0.07)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#D49AAA] hover:shadow-[0_20px_45px_rgba(165,45,80,0.13)] sm:p-7">
                      <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[#D49AAA]/10 transition-transform duration-700 group-hover:scale-150" />

                      {/* Top row */}
                      <div className="relative flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[#FCE5EC] px-4 py-2 text-xs font-bold text-[#941D49]">
                            Experience {experience.id}
                          </span>

                          {experience.current && (
                            <span className="flex items-center gap-2 rounded-full bg-[#E2F8E8] px-3 py-2 text-xs font-bold text-[#217A43]">
                              <span className="h-2 w-2 animate-pulse rounded-full bg-[#22B65B]" />
                              Current
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-sm font-bold text-[#351525]">
                          <FiCalendar className="text-[#A52D50]" size={17} />
                          {experience.duration}
                        </div>
                      </div>

                      {/* Main card content */}
                      <div className="relative mt-5 grid gap-5 md:grid-cols-[88px_1fr] xl:grid-cols-[88px_1fr_220px]">
                        {/* Icon tile */}
                        <div className="flex h-[88px] w-[88px] flex-col items-center justify-center gap-1 rounded-2xl border border-[#F2E4EA] bg-gradient-to-br from-[#FFF6F8] to-[#F8E8EF] text-[#A52D50] shadow-sm transition-transform duration-500 group-hover:scale-105">
                          <Icon size={43} />
                          <span className="text-xs font-bold">
                            {experience.iconLabel}
                          </span>
                        </div>

                        {/* Details */}
                        <div>
                          <h3 className="text-xl font-bold text-[#351525] sm:text-2xl">
                            {experience.role}
                          </h3>

                          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold text-[#715968] sm:text-sm">
                            <span className="flex items-center gap-2">
                              <FiBriefcase className="text-[#A52D50]" />
                              {experience.company}
                            </span>

                            <span className="hidden text-[#D49AAA] sm:inline">|</span>

                            <span>{experience.type}</span>

                            <span className="hidden text-[#D49AAA] sm:inline">|</span>

                            <span className="flex items-center gap-1">
                              <FiMapPin className="text-[#A52D50]" />
                              {experience.location}
                            </span>
                          </div>

                          <p className="mt-4 text-sm leading-6 text-[#725E69]">
                            {experience.description}
                          </p>
                        </div>

                        {/* Tech stack */}
                        <div className="border-t border-[#EADDE3] pt-4 xl:border-l xl:border-t-0 xl:pl-5 xl:pt-2">
                          <h4 className="mb-3 text-sm font-bold text-[#4A2638]">
                            Tech Stack:
                          </h4>

                          <div className="flex flex-wrap gap-2">
                            {experience.technologies.map((technology) => (
                              <span
                                key={technology}
                                className="rounded-full border border-[#E8D6DF] bg-[#F8EFF3] px-3 py-1.5 text-[11px] font-semibold text-[#593447] transition-colors hover:border-[#A52D50] hover:bg-[#A52D50] hover:text-white"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>

                          <div className="mt-4 flex justify-end">
                            <a
                              href="#projects"
                              aria-label={`Explore projects related to ${experience.role}`}
                              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#A52D50] text-white shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#7D1C3B]"
                            >
                              <FiArrowRight size={19} />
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
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="group relative mt-20 overflow-hidden rounded-[22px] bg-gradient-to-r from-[#761438] via-[#A52D50] to-[#7D153B] px-7 py-9 text-white shadow-[0_15px_40px_rgba(122,20,57,0.18)] sm:px-10 lg:px-14"
        >
          <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-32 right-1/4 h-64 w-64 rounded-full bg-[#E66B91]/20 blur-2xl" />

          <div className="relative flex flex-col items-center justify-between gap-7 md:flex-row">
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/15 text-[#FFD6E2]">
                <FiStar size={30} />
              </div>

              <div>
                <h3 className="text-xl font-bold sm:text-2xl">
                  A Journey of Growth & Learning
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-white/80">
                  From learning the basics to building real-world solutions —
                  my journey is all about continuous improvement and creating
                  meaningful digital experiences.
                </p>
              </div>
            </div>

            <a
              href="#projects"
              className="flex shrink-0 items-center gap-4 rounded-full border-2 border-white/80 px-6 py-3 text-sm font-bold transition-all duration-300 hover:bg-white hover:text-[#8A1940]"
            >
              Explore My Projects
              <FiArrowUpRight size={20} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
