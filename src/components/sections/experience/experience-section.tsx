
"use client";

import { useRef } from "react";
import type { ElementType } from "react";

import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

import {
  FiArrowUpRight,
  FiBriefcase,
  FiCalendar,
  FiCheckCircle,
  FiCode,
  FiLayers,
  FiMapPin,
  FiStar,
} from "react-icons/fi";

/* =========================================
   TYPES
========================================= */

type Experience = {
  id: string;
  role: string;
  company: string;
  type: string;
  duration: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  icon: ElementType;
  featured?: boolean;
};

/* =========================================
   EXPERIENCE DATA

   Edit these entries with your real
   employment and project experience.
========================================= */

const experiences: Experience[] = [
  {
    id: "01",
    role: "Frontend Web Development",
    company: "Independent / Freelance",
    type: "Project-Based Experience",
    duration: "Add your working period",
    location: "Remote",
    description:
      "Creating modern, responsive and user-friendly web interfaces with a focus on clean design, performance and smooth user experiences.",
    responsibilities: [
      "Develop responsive websites using React and Next.js.",
      "Build reusable components and maintain clean code structures.",
      "Create modern interfaces with Tailwind CSS and CSS.",
      "Improve website usability, responsiveness and performance.",
    ],
    technologies: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
    ],
    icon: FiCode,
    featured: true,
  },
  {
    id: "02",
    role: "Full-Stack Web Projects",
    company: "Personal & Client Projects",
    type: "Project Experience",
    duration: "Add your working period",
    location: "Remote",
    description:
      "Developing complete web applications by combining interactive frontend experiences with backend functionality and database integration.",
    responsibilities: [
      "Develop application features with Node.js and Express.js.",
      "Integrate APIs and manage application data.",
      "Work with database technologies for data storage.",
      "Build functional and scalable application structures.",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "REST API",
    ],
    icon: FiLayers,
  },
  {
    id: "03",
    role: "E-commerce & CMS Development",
    company: "Website Development Projects",
    type: "Specialized Project Experience",
    duration: "Add your working period",
    location: "Remote",
    description:
      "Building and customizing websites for online businesses with attention to visual presentation, usability and responsive layouts.",
    responsibilities: [
      "Customize WordPress websites and layouts.",
      "Build and customize Shopify storefront experiences.",
      "Create responsive product and landing pages.",
      "Focus on clean layouts and user-friendly navigation.",
    ],
    technologies: [
      "WordPress",
      "Shopify",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    icon: FiBriefcase,
  },
];

/* =========================================
   ANIMATIONS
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

const cardVariants = {
  hidden: {
    opacity: 0,
    x: 35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

/* =========================================
   EXPERIENCE CARD
========================================= */

function ExperienceCard({
  experience,
  index,
  reducedMotion,
}: {
  experience: Experience;
  index: number;
  reducedMotion: boolean;
}) {
  const Icon = experience.icon;

  return (
    <motion.article
      variants={cardVariants}
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.15,
      }}
      whileHover={
        reducedMotion
          ? undefined
          : {
              y: -5,
              transition: { duration: 0.25 },
            }
      }
      className="
        group relative
        rounded-2xl
        border border-[#E9DCE1]
        bg-white
        p-5
        shadow-[0_8px_30px_rgba(53,21,37,0.025)]
        transition-all duration-300
        hover:border-[#D49AAA]
        hover:shadow-[0_18px_45px_rgba(165,45,80,0.09)]
        sm:p-7 lg:p-8
      "
    >
      {/* Top accent */}

      <div className="
        absolute left-0 top-7
        h-12 w-[3px]
        rounded-r-full
        bg-[#D49AAA]
        transition-all duration-300
        group-hover:h-20
        group-hover:bg-[#A52D50]
      " />

      {/* Card header */}

      <div className="
        flex flex-col gap-5
        sm:flex-row
        sm:items-start
        sm:justify-between
      ">
        <div className="flex items-start gap-4">

          {/* Icon */}

          <div className="
            flex h-12 w-12 shrink-0
            items-center justify-center
            rounded-xl
            bg-[#A52D50]/[0.07]
            text-[#A52D50]
            transition-all duration-300
            group-hover:bg-[#A52D50]
            group-hover:text-white
          ">
            <Icon size={22} />
          </div>

          <div>
            <div className="
              mb-2 flex flex-wrap
              items-center gap-2
            ">
              <span className="
                text-[10px] font-bold
                uppercase tracking-[0.16em]
                text-[#A52D50]
              ">
                EXPERIENCE {experience.id}
              </span>

              {experience.featured && (
                <span className="
                  inline-flex items-center gap-1
                  rounded-full
                  bg-[#A52D50]/[0.07]
                  px-2 py-1
                  text-[9px] font-semibold
                  text-[#A52D50]
                ">
                  <FiStar size={10} />
                  Featured
                </span>
              )}
            </div>

            <h3 className="
              text-lg font-bold
              leading-snug text-[#351525]
              transition-colors
              group-hover:text-[#A52D50]
              sm:text-xl
            ">
              {experience.role}
            </h3>

            <p className="
              mt-1 text-sm
              font-semibold text-[#351525]/65
            ">
              {experience.company}
            </p>
          </div>
        </div>

        {/* Duration */}

        <div className="
          flex shrink-0 items-center gap-2
          self-start rounded-full
          border border-[#E9DCE1]
          bg-[#F5F5F5]
          px-3 py-2
          text-[10px] font-semibold
          text-[#351525]/65
          sm:text-xs
        ">
          <FiCalendar
            size={13}
            className="text-[#A52D50]"
          />
          {experience.duration}
        </div>
      </div>

      {/* Meta information */}

      <div className="
        mt-5 flex flex-wrap
        items-center gap-x-5 gap-y-2
        border-b border-[#E9DCE1]
        pb-5
      ">
        <span className="
          flex items-center gap-1.5
          text-[11px] font-medium
          text-[#351525]/55
        ">
          <FiBriefcase
            size={13}
            className="text-[#A52D50]"
          />
          {experience.type}
        </span>

        <span className="
          flex items-center gap-1.5
          text-[11px] font-medium
          text-[#351525]/55
        ">
          <FiMapPin
            size={13}
            className="text-[#A52D50]"
          />
          {experience.location}
        </span>
      </div>

      {/* Description */}

      <p className="
        mt-5 max-w-3xl
        text-sm leading-7
        text-[#351525]/65
      ">
        {experience.description}
      </p>

      {/* Responsibilities */}

      <div className="mt-6">
        <h4 className="
          mb-3 text-xs font-bold
          uppercase tracking-[0.12em]
          text-[#351525]
        ">
          Key Responsibilities
        </h4>

        <ul className="
          grid gap-3
          sm:grid-cols-2
        ">
          {experience.responsibilities.map((item) => (
            <li
              key={item}
              className="
                flex items-start gap-2
                text-xs leading-5
                text-[#351525]/65
              "
            >
              <FiCheckCircle
                size={14}
                className="
                  mt-0.5 shrink-0
                  text-[#A52D50]
                "
              />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies */}

      <div className="
        mt-6 flex flex-wrap
        items-center gap-2
        border-t border-[#E9DCE1]
        pt-5
      ">
        <span className="
          mr-1 text-[10px]
          font-bold uppercase
          tracking-[0.12em]
          text-[#351525]/45
        ">
          Stack:
        </span>

        {experience.technologies.map((technology) => (
          <span
            key={technology}
            className="
              rounded-md
              border border-[#E9DCE1]
              bg-[#F5F5F5]
              px-2.5 py-1.5
              text-[10px] font-semibold
              text-[#351525]/70
              transition-all duration-200
              hover:border-[#D49AAA]
              hover:bg-[#A52D50]/[0.06]
              hover:text-[#A52D50]
            "
          >
            {technology}
          </span>
        ))}
      </div>

      {/* Bottom index */}

      <div className="
        pointer-events-none absolute
        bottom-5 right-6
        hidden text-5xl font-bold
        text-[#A52D50]/[0.035]
        sm:block
      ">
        0{index + 1}
      </div>
    </motion.article>
  );
}

/* =========================================
   MAIN SECTION
========================================= */

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.1,
  });

  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="
        relative overflow-hidden
        bg-white
        py-20 sm:py-24 lg:py-28
      "
    >
      {/* Background decoration */}

      <div className="
        pointer-events-none absolute
        -right-40 top-20
        h-[380px] w-[380px]
        rounded-full
        bg-[#D49AAA]/10
        blur-[110px]
      " />

      <div className="
        pointer-events-none absolute
        -left-40 bottom-10
        h-[350px] w-[350px]
        rounded-full
        bg-[#A52D50]/[0.045]
        blur-[110px]
      " />

      <div className="
        relative mx-auto
        max-w-7xl
        px-5 sm:px-8
      ">

        {/* Section heading */}

        <div className="
          mb-14 grid
          grid-cols-1 gap-8
          lg:grid-cols-[1fr_0.8fr]
          lg:items-end
        ">
          <div>
            <motion.div
              variants={headingVariants}
              initial={reducedMotion ? false : "hidden"}
              animate={isInView ? "visible" : "hidden"}
              className="
                mb-5 flex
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
                03 / Professional Journey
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
              Experience &
              <span className="text-[#A52D50]">
                {" "}Journey.
              </span>
            </motion.h2>
          </div>

          <motion.div
            variants={headingVariants}
            initial={reducedMotion ? false : "hidden"}
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.2 }}
          >
            <p className="
              max-w-lg
              text-sm leading-7
              text-[#351525]/65
              sm:text-base
            ">
              Every project is an opportunity to learn,
              create and grow. Here is an overview of
              my development experience and the areas
              I have been working on.
            </p>

            <div className="
              mt-5 flex flex-wrap
              items-center gap-2
            ">
              <span className="
                inline-flex items-center gap-2
                rounded-full bg-[#F5F5F5]
                px-3.5 py-2
                text-[11px] font-semibold
                text-[#A52D50]
              ">
                <FiCode size={13} />
                Web Development
              </span>

              <span className="
                rounded-full
                border border-[#E9DCE1]
                px-3.5 py-2
                text-[11px] font-semibold
                text-[#351525]/60
              ">
                Continuous Growth
              </span>
            </div>
          </motion.div>
        </div>

        {/* Timeline */}

        <div className="
          relative mx-auto
          max-w-5xl
        ">

          {/* Timeline vertical line */}

          <div className="
            absolute left-[15px] top-5
            h-[calc(100%-40px)] w-px
            bg-[#E9DCE1]
            sm:left-[23px]
          " />

          {/* Timeline progress decoration */}

          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: reducedMotion ? 0 : 1.5,
              ease: "easeInOut",
            }}
            style={{ originY: 0 }}
            className="
              absolute left-[15px] top-5
              h-[calc(100%-40px)] w-[2px]
              bg-[#A52D50]
              sm:left-[23px]
            "
          />

          <div className="
            space-y-8
            sm:space-y-10
          ">
            {experiences.map((experience, index) => (
              <div
                key={experience.id}
                className="
                  relative pl-10
                  sm:pl-16
                "
              >
                {/* Timeline dot */}

                <motion.div
                  initial={
                    reducedMotion
                      ? false
                      : { scale: 0, opacity: 0 }
                  }
                  whileInView={{
                    scale: 1,
                    opacity: 1,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: 0.1,
                  }}
                  className="
                    absolute left-[7px] top-7
                    z-10 flex h-[17px] w-[17px]
                    items-center justify-center
                    rounded-full
                    border-[3px] border-white
                    bg-[#A52D50]
                    shadow-[0_0_0_3px_rgba(165,45,80,0.13)]
                    sm:left-[15px]
                  "
                />

                <ExperienceCard
                  experience={experience}
                  index={index}
                  reducedMotion={reducedMotion}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="
            mt-14 flex flex-col
            items-center justify-center
            text-center
          "
        >
          <div className="
            mb-4 flex h-11 w-11
            items-center justify-center
            rounded-full
            bg-[#A52D50]/[0.08]
            text-[#A52D50]
          ">
            <FiStar size={19} />
          </div>

          <h3 className="
            text-lg font-bold
            text-[#351525]
            sm:text-xl
          ">
            Always Building. Always Learning.
          </h3>

          <p className="
            mt-2 max-w-md
            text-xs leading-6
            text-[#351525]/55
            sm:text-sm
          ">
            I believe every new challenge brings
            an opportunity to become a better developer.
          </p>

          <a
            href="#projects"
            className="
              group mt-6 inline-flex
              items-center gap-2
              rounded-full
              bg-[#A52D50]
              px-6 py-3
              text-xs font-semibold
              text-white
              shadow-lg
              shadow-[#A52D50]/15
              transition-all duration-300
              hover:-translate-y-1
              hover:bg-[#351525]
            "
          >
            Explore My Projects

            <FiArrowUpRight
              size={16}
              className="
                transition-transform
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
