"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

import {
  FiArrowUpRight,
  FiCode,
  FiDatabase,
  FiLayers,
  FiTool,
  FiMonitor,
} from "react-icons/fi";

import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaWordpress,
  FaShopify,
  FaFigma,
  FaSass,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiPostman,
  SiVercel,
  SiNpm,
  SiRedux,
} from "react-icons/si";

type Skill = {
  name: string;
  category: string;
  description: string;
  icon: React.ElementType;
  color: string;
};

type Category = {
  id: string;
  label: string;
  description: string;
  icon: React.ElementType;
};

const categories: Category[] = [
  {
    id: "all",
    label: "All Skills",
    description: "Explore my complete technology stack",
    icon: FiLayers,
  },
  {
    id: "frontend",
    label: "Frontend",
    description: "Building clean and responsive interfaces",
    icon: FiMonitor,
  },
  {
    id: "backend",
    label: "Backend",
    description: "Building application logic and APIs",
    icon: FiCode,
  },
  {
    id: "database",
    label: "Database",
    description: "Managing and organizing application data",
    icon: FiDatabase,
  },
  {
    id: "tools",
    label: "Tools & Design",
    description: "Development workflow and design tools",
    icon: FiTool,
  },
];

const skills: Skill[] = [
  { name: "React", category: "frontend", description: "Component-based UI", icon: FaReact, color: "#61DAFB" },
  { name: "Next.js", category: "frontend", description: "React framework", icon: SiNextdotjs, color: "#351525" },
  { name: "JavaScript", category: "frontend", description: "Dynamic web development", icon: FaJs, color: "#E8C928" },
  { name: "TypeScript", category: "frontend", description: "Type-safe development", icon: SiTypescript, color: "#3178C6" },
  { name: "HTML5", category: "frontend", description: "Semantic web structure", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", category: "frontend", description: "Modern web styling", icon: FaCss3Alt, color: "#1572B6" },
  { name: "Tailwind CSS", category: "frontend", description: "Utility-first CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Bootstrap", category: "frontend", description: "Responsive UI framework", icon: FaBootstrap, color: "#7952B3" },
  { name: "Sass", category: "frontend", description: "CSS preprocessing", icon: FaSass, color: "#CC6699" },
  { name: "Redux", category: "frontend", description: "State management", icon: SiRedux, color: "#764ABC" },
  { name: "Node.js", category: "backend", description: "JavaScript runtime", icon: FaNodeJs, color: "#5FA04E" },
  { name: "Express.js", category: "backend", description: "Backend API framework", icon: SiExpress, color: "#351525" },
  { name: "MongoDB", category: "database", description: "NoSQL database", icon: SiMongodb, color: "#47A248" },
  { name: "PostgreSQL", category: "database", description: "Relational database", icon: SiPostgresql, color: "#4169E1" },
  { name: "Firebase", category: "database", description: "Cloud database services", icon: SiFirebase, color: "#E8A317" },
  { name: "Git", category: "tools", description: "Version control", icon: FaGitAlt, color: "#F05032" },
  { name: "GitHub", category: "tools", description: "Code collaboration", icon: FaGithub, color: "#351525" },
  { name: "Figma", category: "tools", description: "UI/UX design", icon: FaFigma, color: "#F24E1E" },
  { name: "WordPress", category: "tools", description: "Content management", icon: FaWordpress, color: "#21759B" },
  { name: "Shopify", category: "tools", description: "E-commerce platform", icon: FaShopify, color: "#7AB55C" },
  { name: "Postman", category: "tools", description: "API testing", icon: SiPostman, color: "#FF6C37" },
  { name: "Vercel", category: "tools", description: "Frontend deployment", icon: SiVercel, color: "#351525" },
  { name: "npm", category: "tools", description: "Package management", icon: SiNpm, color: "#CB3837" },
];

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.03 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" as const },
  },
};

function SkillCard({
  skill,
  reducedMotion,
}: {
  skill: Skill;
  reducedMotion: boolean;
}) {
  const Icon = skill.icon;

  return (
    <motion.article
      variants={reducedMotion ? undefined : cardVariants}
      className="group relative flex min-w-0 flex-col rounded-2xl border border-[#E9DCE1] bg-white p-4 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#D49AAA] hover:shadow-[0_10px_24px_rgba(53,21,37,0.06)] sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F5F5] transition-colors duration-200 group-hover:bg-[#A52D50]/10">
          <Icon size={21} style={{ color: skill.color }} />
        </div>

        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F5F5F5] text-[#A52D50]/60 transition-colors duration-200 group-hover:bg-[#A52D50] group-hover:text-white">
          <FiArrowUpRight size={13} />
        </span>
      </div>

      <h3 className="truncate text-sm font-bold text-[#351525] transition-colors duration-200 group-hover:text-[#A52D50]">
        {skill.name}
      </h3>

      <p className="mt-1.5 min-h-10 text-xs leading-5 text-[#351525]/60">
        {skill.description}
      </p>

      <div className="mt-3 h-[2px] w-6 rounded-full bg-[#D49AAA]/60 transition-[width,background-color] duration-300 group-hover:w-full group-hover:bg-[#A52D50]" />
    </motion.article>
  );
}

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.08 });
  const reducedMotion = useReducedMotion() ?? false;
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  const activeCategoryInfo = categories.find(
    (category) => category.id === activeCategory
  );

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div className="mb-10 grid grid-cols-1 gap-6 md:mb-12 lg:grid-cols-[1fr_0.85fr] lg:items-end">
          <div>
            <motion.div
              variants={headingVariants}
              initial={reducedMotion ? false : "hidden"}
              animate={isInView || reducedMotion ? "visible" : "hidden"}
              className="mb-4 flex items-center gap-3"
            >
              <span className="h-[2px] w-8 bg-[#A52D50]" />
              <span className="text-xs font-semibold tracking-wide text-[#A52D50]">
                02 / My Expertise
              </span>
            </motion.div>

            <motion.h2
              variants={headingVariants}
              initial={reducedMotion ? false : "hidden"}
              animate={isInView || reducedMotion ? "visible" : "hidden"}
              transition={{ delay: 0.08 }}
              className="max-w-2xl text-3xl font-bold leading-[1.12] tracking-tight text-[#351525] sm:text-4xl lg:text-5xl"
            >
              My Technical{" "}
              <span className="text-[#A52D50]">Arsenal.</span>
            </motion.h2>
          </div>

          <motion.div
            variants={headingVariants}
            initial={reducedMotion ? false : "hidden"}
            animate={isInView || reducedMotion ? "visible" : "hidden"}
            transition={{ delay: 0.14 }}
          >
            <p className="max-w-lg text-base leading-7 text-[#351525]/70">
              I work with modern technologies to transform ideas into
              functional, scalable, and engaging digital experiences. Here are
              the tools and technologies I use in my development workflow.
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 15 }}
          animate={isInView || reducedMotion ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mb-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-[#E9DCE1] bg-[#F5F5F5]/60 sm:grid-cols-4"
        >
          {[
            { value: `${skills.length}+`, label: "Technologies" },
            { value: "04", label: "Skill Categories" },
            { value: "Modern", label: "Development" },
            { value: "Continuous", label: "Learning Mindset" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className={`border-[#E9DCE1] px-4 py-4 text-center sm:py-5 ${
                index % 2 === 0 ? "border-r" : ""
              } ${index < 2 ? "border-b sm:border-b-0" : ""} ${
                index === 1 || index === 2 ? "sm:border-r" : ""
              }`}
            >
              <p className="text-xl font-bold tabular-nums text-[#A52D50] sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#351525]/60">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Skills panel */}
        <div className="rounded-2xl border border-[#E9DCE1] bg-[#F5F5F5]/50 p-5 sm:p-6 lg:p-8">
          <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#351525]">
                Explore My Stack
              </h3>
              <p className="mt-1 text-xs text-[#351525]/60">
                Choose a category to filter technologies.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
              {categories.map((category) => {
                const Icon = category.icon;
                const isActive = activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A52D50] ${
                      isActive
                        ? "border-[#A52D50] bg-[#A52D50] text-white"
                        : "border-[#E9DCE1] bg-white text-[#351525]/75 hover:border-[#A52D50] hover:text-[#A52D50]"
                    }`}
                  >
                    <Icon size={14} />
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-5 flex items-center justify-between border-b border-[#E9DCE1] pb-4">
            <p className="text-xs font-semibold text-[#A52D50] sm:text-sm">
              {activeCategoryInfo?.description}
            </p>

            <span className="shrink-0 rounded-full border border-[#E9DCE1] bg-white px-3 py-1 text-xs font-semibold tabular-nums text-[#351525]/70">
              {filteredSkills.length} Skills
            </span>
          </div>

          <motion.div
            key={activeCategory}
            variants={reducedMotion ? undefined : gridVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 sm:gap-4"
          >
            {filteredSkills.map((skill) => (
              <SkillCard
                key={skill.name}
                skill={skill}
                reducedMotion={reducedMotion}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
