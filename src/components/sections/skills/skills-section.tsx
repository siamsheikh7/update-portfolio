
"use client";

import { useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

import {
  FiArrowUpRight,
  FiCode,
  FiDatabase,
  FiLayers,
  FiTool,
  FiMonitor,
  FiStar,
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

/* =========================================
   TYPES
========================================= */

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

/* =========================================
   CATEGORIES
========================================= */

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
    description: "Building beautiful and responsive interfaces",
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

/* =========================================
   SKILLS
========================================= */

const skills: Skill[] = [
  // FRONTEND

  {
    name: "React",
    category: "frontend",
    description: "Component-based UI",
    icon: FaReact,
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    category: "frontend",
    description: "React framework",
    icon: SiNextdotjs,
    color: "#351525",
  },
  {
    name: "JavaScript",
    category: "frontend",
    description: "Dynamic web development",
    icon: FaJs,
    color: "#F7DF1E",
  },
  {
    name: "TypeScript",
    category: "frontend",
    description: "Type-safe development",
    icon: SiTypescript,
    color: "#3178C6",
  },
  {
    name: "HTML5",
    category: "frontend",
    description: "Semantic web structure",
    icon: FaHtml5,
    color: "#E34F26",
  },
  {
    name: "CSS3",
    category: "frontend",
    description: "Modern web styling",
    icon: FaCss3Alt,
    color: "#1572B6",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    description: "Utility-first CSS",
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
  {
    name: "Bootstrap",
    category: "frontend",
    description: "Responsive UI framework",
    icon: FaBootstrap,
    color: "#7952B3",
  },
  {
    name: "Sass",
    category: "frontend",
    description: "CSS preprocessing",
    icon: FaSass,
    color: "#CC6699",
  },
  {
    name: "Redux",
    category: "frontend",
    description: "State management",
    icon: SiRedux,
    color: "#764ABC",
  },

  // BACKEND

  {
    name: "Node.js",
    category: "backend",
    description: "JavaScript runtime",
    icon: FaNodeJs,
    color: "#5FA04E",
  },
  {
    name: "Express.js",
    category: "backend",
    description: "Backend API framework",
    icon: SiExpress,
    color: "#351525",
  },

  // DATABASE

  {
    name: "MongoDB",
    category: "database",
    description: "NoSQL database",
    icon: SiMongodb,
    color: "#47A248",
  },
  {
    name: "PostgreSQL",
    category: "database",
    description: "Relational database",
    icon: SiPostgresql,
    color: "#4169E1",
  },
  {
    name: "Firebase",
    category: "database",
    description: "Cloud database services",
    icon: SiFirebase,
    color: "#FFCA28",
  },

  // TOOLS & DESIGN

  {
    name: "Git",
    category: "tools",
    description: "Version control",
    icon: FaGitAlt,
    color: "#F05032",
  },
  {
    name: "GitHub",
    category: "tools",
    description: "Code collaboration",
    icon: FaGithub,
    color: "#351525",
  },
  {
    name: "Figma",
    category: "tools",
    description: "UI/UX design",
    icon: FaFigma,
    color: "#F24E1E",
  },
  {
    name: "WordPress",
    category: "tools",
    description: "Content management",
    icon: FaWordpress,
    color: "#21759B",
  },
  {
    name: "Shopify",
    category: "tools",
    description: "E-commerce platform",
    icon: FaShopify,
    color: "#7AB55C",
  },
  {
    name: "Postman",
    category: "tools",
    description: "API testing",
    icon: SiPostman,
    color: "#FF6C37",
  },
  {
    name: "Vercel",
    category: "tools",
    description: "Frontend deployment",
    icon: SiVercel,
    color: "#351525",
  },
  {
    name: "npm",
    category: "tools",
    description: "Package management",
    icon: SiNpm,
    color: "#CB3837",
  },
];

/* =========================================
   ANIMATION VARIANTS
========================================= */

const headingVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

/* =========================================
   SKILL CARD
========================================= */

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
      variants={cardVariants}
      whileHover={
        reducedMotion
          ? undefined
          : {
              y: -5,
              scale: 1.025,
              transition: {
                duration: 0.22,
              },
            }
      }
      className="
        group relative flex min-w-0
        flex-col overflow-hidden
        rounded-xl
        border border-[#E9DCE1]
        bg-white
        p-3 sm:p-3.5
        transition-all duration-300
        hover:border-[#D49AAA]
        hover:shadow-[0_12px_28px_rgba(165,45,80,0.10)]
      "
    >
      {/* Hover glow */}

      <div
        className="
          pointer-events-none absolute
          -right-10 -top-10
          h-24 w-24
          rounded-full
          opacity-0 blur-3xl
          transition-opacity duration-500
          group-hover:opacity-25
        "
        style={{ backgroundColor: skill.color }}
      />

      <div className="relative z-10">

        {/* Icon and arrow */}

        <div className="
          mb-3 flex
          items-center justify-between
        ">
          <div className="
            flex h-10 w-10
            items-center justify-center
            rounded-xl
            bg-[#F5F5F5]
            transition-all duration-300
            group-hover:scale-110
            group-hover:bg-[#A52D50]/[0.07]
          ">
            <Icon
              size={23}
              style={{ color: skill.color }}
            />
          </div>

          <span className="
            flex h-6 w-6
            items-center justify-center
            rounded-full
            bg-[#F5F5F5]
            text-[#A52D50]/50
            transition-all duration-300
            group-hover:bg-[#A52D50]
            group-hover:text-white
          ">
            <FiArrowUpRight size={13} />
          </span>
        </div>

        {/* Skill name */}

        <h3 className="
          truncate text-sm
          font-bold text-[#351525]
          transition-colors duration-300
          group-hover:text-[#A52D50]
        ">
          {skill.name}
        </h3>

        {/* Description */}

        <p className="
          mt-1 min-h-8
          text-[10px] leading-4
          text-[#351525]/55
        ">
          {skill.description}
        </p>

        {/* Bottom accent */}

        <div className="
          mt-2.5 h-[2px]
          w-7 rounded-full
          bg-[#D49AAA]/60
          transition-all duration-500
          group-hover:w-full
          group-hover:bg-[#A52D50]
        " />
      </div>
    </motion.article>
  );
}

/* =========================================
   MAIN SKILLS SECTION
========================================= */

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.08,
  });

  const reducedMotion = useReducedMotion() ?? false;

  const [activeCategory, setActiveCategory] =
    useState("all");

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter(
          (skill) => skill.category === activeCategory
        );

  const activeCategoryInfo = categories.find(
    (category) => category.id === activeCategory
  );

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="
        relative overflow-hidden
        bg-[#F5F5F5]
        py-20 sm:py-24 lg:py-28
      "
    >
      {/* Background decorations */}

      <div className="
        pointer-events-none absolute
        -right-40 top-10
        h-[380px] w-[380px]
        rounded-full
        bg-[#D49AAA]/15
        blur-[110px]
      " />

      <div className="
        pointer-events-none absolute
        -left-40 bottom-0
        h-[350px] w-[350px]
        rounded-full
        bg-[#A52D50]/[0.06]
        blur-[110px]
      " />

      <div className="
        relative mx-auto
        max-w-7xl
        px-5 sm:px-8
      ">

        {/* Heading */}

        <div className="
          mb-12 grid
          grid-cols-1
          gap-7
          lg:grid-cols-[1fr_0.8fr]
          lg:items-end
        ">

          <div>
            <motion.div
              variants={headingVariants}
              initial={reducedMotion ? false : "hidden"}
              animate={isInView ? "visible" : "hidden"}
              className="
                mb-4 flex
                items-center gap-3
              "
            >
              <span className="
                h-[2px] w-9
                bg-[#A52D50]
              " />

              <span className="
                text-xs font-bold
                uppercase tracking-[0.25em]
                text-[#A52D50]
              ">
                02 / My Expertise
              </span>
            </motion.div>

            <motion.h2
              variants={headingVariants}
              initial={reducedMotion ? false : "hidden"}
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: 0.1 }}
              className="
                max-w-2xl
                text-4xl font-bold
                leading-[1.15]
                tracking-tight
                text-[#351525]
                sm:text-5xl lg:text-6xl
              "
            >
              My Technical{" "}
              <span className="text-[#A52D50]">
                Arsenal.
              </span>
            </motion.h2>
          </div>

          <motion.div
            variants={headingVariants}
            initial={reducedMotion ? false : "hidden"}
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.2 }}
            className="lg:pb-1"
          >
            <p className="
              max-w-lg
              text-sm leading-7
              text-[#351525]/65
              sm:text-base
            ">
              I work with modern technologies to
              transform ideas into functional,
              scalable and engaging digital
              experiences. Here are the tools and
              technologies I use in my development
              journey.
            </p>

            <div className="
              mt-5 flex flex-wrap
              items-center gap-2
            ">
              <span className="
                flex items-center gap-2
                rounded-full
                bg-white px-3.5 py-2
                text-[11px] font-semibold
                text-[#A52D50]
                shadow-sm
              ">
                <FiStar size={13} />
                Continuous Learning
              </span>

              <span className="
                rounded-full
                border border-[#A52D50]/15
                px-3.5 py-2
                text-[11px] font-semibold
                text-[#351525]/65
              ">
                Modern Tech Stack
              </span>
            </div>
          </motion.div>
        </div>

        {/* Stats */}

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="
            mb-8 grid
            grid-cols-2
            overflow-hidden
            rounded-2xl
            border border-[#E9DCE1]
            bg-white
            sm:grid-cols-4
          "
        >
          {[
            { value: `${skills.length}+`, label: "Technologies" },
            { value: "04", label: "Skill Categories" },
            { value: "Modern", label: "Development" },
            { value: "∞", label: "Learning Mindset" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className={`
                border-[#E9DCE1]
                px-4 py-4 text-center sm:py-5
                ${index % 2 === 0 ? "border-r" : ""}
                ${index < 2 ? "border-b sm:border-b-0" : ""}
                ${index === 1 || index === 2 ? "sm:border-r" : ""}
              `}
            >
              <p className="
                text-xl font-bold
                text-[#A52D50]
                sm:text-2xl
              ">
                {stat.value}
              </p>

              <p className="
                mt-1 text-[10px]
                font-medium text-[#351525]/50
                sm:text-xs
              ">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Skills panel */}

        <div className="
          rounded-[24px]
          border border-[#E9DCE1]
          bg-white
          p-4
          shadow-[0_15px_50px_rgba(53,21,37,0.035)]
          sm:p-6 lg:p-8
        ">

          {/* Panel header */}

          <div className="
            mb-6 flex
            flex-col gap-4
            xl:flex-row
            xl:items-center
            xl:justify-between
          ">
            <div>
              <h3 className="
                text-lg font-bold
                text-[#351525]
              ">
                Explore My Stack
              </h3>

              <p className="
                mt-1 text-xs
                text-[#351525]/50
              ">
                Choose a category to explore my technologies.
              </p>
            </div>

            {/* Category buttons */}

            <div className="
              flex flex-wrap gap-2
            ">
              {categories.map((category) => {
                const Icon = category.icon;
                const isActive =
                  activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() =>
                      setActiveCategory(category.id)
                    }
                    aria-pressed={isActive}
                    className={`
                      inline-flex
                      items-center gap-1.5
                      rounded-full
                      border px-3 py-2
                      text-[10px] font-semibold
                      transition-all duration-300
                      sm:px-3.5 sm:text-xs
                      ${
                        isActive
                          ? "border-[#A52D50] bg-[#A52D50] text-white shadow-md shadow-[#A52D50]/15"
                          : "border-[#E9DCE1] bg-white text-[#351525]/65 hover:border-[#A52D50] hover:text-[#A52D50]"
                      }
                    `}
                  >
                    <Icon size={13} />
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category info */}

          <div className="
            mb-5 flex
            items-center justify-between
            border-b border-[#E9DCE1]
            pb-4
          ">
            <p className="
              text-xs font-semibold
              text-[#A52D50]
              sm:text-sm
            ">
              {activeCategoryInfo?.description}
            </p>

            <span className="
              shrink-0 rounded-full
              bg-[#F5F5F5]
              px-3 py-1.5
              text-[10px] font-semibold
              text-[#351525]/60
            ">
              {filteredSkills.length} Skills
            </span>
          </div>

          {/* Responsive skills grid */}

          <motion.div
            key={activeCategory}
            variants={gridVariants}
            initial="hidden"
            animate="visible"
            className="
              grid
              grid-cols-2
              gap-3
              sm:grid-cols-3
              md:grid-cols-4
              lg:grid-cols-5
              xl:grid-cols-6
              sm:gap-3.5
            "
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

        {/* Bottom note */}

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="
            mt-8 flex
            flex-col items-center
            justify-center gap-3
            text-center
          "
        >
          <span className="
            flex h-9 w-9
            items-center justify-center
            rounded-full
            bg-[#A52D50]/10
            text-[#A52D50]
          ">
            <FiCode size={17} />
          </span>

          <p className="
            max-w-lg text-xs
            leading-6 text-[#351525]/60
            sm:text-sm
          ">
            Technology never stops evolving, and neither
            does my learning journey. I&apos;m always
            exploring new tools and improving my skills.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
