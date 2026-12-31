
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

import {
  FiArrowUpRight,
  FiGithub,
  FiExternalLink,
  FiLayers,
  FiRefreshCw,
  FiAlertCircle,
  FiChevronDown,
  FiCode,
} from "react-icons/fi";

type Project = {
  id: string;
  name: string;
  framework: string;
  liveUrl: string | null;
  githubUrl: string | null;
  updatedAt: number | null;
};

type ProjectDetails = {
  description: string;
  category: string;
  technologies: string[];
};

/* --------------------------------
   PROJECT SCREENSHOTS
--------------------------------- */

const projectImages: Record<string, string> = {
  "aurelia-premium-shopping-store":
    "/images/projects/aurelia.png",

  "shopping-website-mlsc":
    "/images/projects/shopping-website-mlsc.png",

  "hotel-booking-management-system":
    "/images/projects/hotel-booking.png",

  "grocify-shop-website":
    "/images/projects/grocify.png",

  "ai-agent":
    "/images/projects/ai-agent.png",

  "ai-market-place":
    "/images/projects/ai-marketplace.png",

  "shopping-website":
    "/images/projects/shopping-website.png",

  "doctor-apps":
    "/images/projects/doctor-app.png",

  "doctor-apps-g71f":
    "/images/projects/doctor-app.png",

  "doctor-apps-zqd6":
    "/images/projects/doctor-app.png",

  "doctor-apps-oe4e":
    "/images/projects/doctor-app.png",

  "joy-checkout-boutique":
    "/images/projects/joy-checkout.png",

  "gentle-genius-site":
    "/images/projects/gentle-genius.png",

  "ui-studio":
    "/images/projects/ui-studio.png",

  "siam-portfolio-v2":
    "/images/projects/portfolio.png",
};

/* --------------------------------
   PROJECT INFORMATION
--------------------------------- */

const projectDetails: Record<string, ProjectDetails> = {
  "aurelia-premium-shopping-store": {
    category: "E-Commerce",
    description:
      "A premium online shopping experience with a modern storefront and elegant product presentation.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "E-Commerce",
    ],
  },

  "shopping-website-mlsc": {
    category: "E-Commerce",
    description:
      "A modern shopping website focused on product discovery, clean layouts and a smooth shopping experience.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "E-Commerce",
    ],
  },

  "hotel-booking-management-system": {
    category: "Booking Platform",
    description:
      "A hotel booking and management platform designed to simplify room discovery and reservation workflows.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Booking System",
    ],
  },

  "grocify-shop-website": {
    category: "Online Grocery",
    description:
      "An online grocery shopping experience with organized product categories and a user-friendly interface.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "E-Commerce",
    ],
  },

  "ai-agent": {
    category: "AI Application",
    description:
      "An AI-powered application built to provide an intelligent and interactive digital experience.",
    technologies: [
      "Next.js",
      "TypeScript",
      "AI Integration",
      "Tailwind CSS",
    ],
  },

  "ai-market-place": {
    category: "AI Marketplace",
    description:
      "An AI marketplace concept bringing intelligent tools and modern digital experiences together.",
    technologies: [
      "Next.js",
      "TypeScript",
      "AI",
      "Tailwind CSS",
    ],
  },

  "shopping-website": {
    category: "E-Commerce",
    description:
      "A responsive shopping website with a modern interface and an emphasis on usability.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "E-Commerce",
    ],
  },

  "doctor-apps": {
    category: "Healthcare",
    description:
      "A healthcare web application concept designed to make digital healthcare services easier to access.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Healthcare UI",
    ],
  },

  "doctor-apps-g71f": {
    category: "Healthcare",
    description:
      "A healthcare application deployment focused on accessible information and a clean user experience.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Healthcare UI",
    ],
  },

  "doctor-apps-zqd6": {
    category: "Healthcare",
    description:
      "A healthcare web experience with a responsive interface and organized content presentation.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Healthcare UI",
    ],
  },

  "doctor-apps-oe4e": {
    category: "Healthcare",
    description:
      "A healthcare application deployment designed around a straightforward and accessible interface.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Healthcare UI",
    ],
  },

  "joy-checkout-boutique": {
    category: "Fashion E-Commerce",
    description:
      "A boutique shopping experience with an elegant visual style and a customer-focused storefront.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "E-Commerce",
    ],
  },

  "gentle-genius-site": {
    category: "Web Development",
    description:
      "A modern website experience with a clean layout and responsive design.",
    technologies: [
      "React",
      "JavaScript",
      "CSS",
      "Responsive Design",
    ],
  },

  "ui-studio": {
    category: "AI Platform",
    description:
      "An AI-powered platform for creating, exploring and building modern user interfaces.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Gemini AI",
    ],
  },

  "siam-portfolio-v2": {
    category: "Personal Portfolio",
    description:
      "A personal portfolio showcasing my development skills, selected projects and creative work.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
    ],
  },
};

function getProjectDetails(name: string, framework: string) {
  const key = name.toLowerCase();

  return (
    projectDetails[key] || {
      category: "Web Application",
      description:
        "A web application built with modern technologies, thoughtful design and a focus on user experience.",
      technologies: [framework || "Web Development"],
    }
  );
}

/* --------------------------------
   ANIMATION VARIANTS
--------------------------------- */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.97,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

/* --------------------------------
   PROJECT CARD
--------------------------------- */

function ProjectCard({
  project,
  index,
  reducedMotion,
}: {
  project: Project;
  index: number;
  reducedMotion: boolean;
}) {
  const details = getProjectDetails(
    project.name,
    project.framework
  );

  const [imageError, setImageError] = useState(false);

  const imagePath =
    projectImages[project.name.toLowerCase()];

  const technologies = details.technologies.length
    ? details.technologies
    : [project.framework];

  return (
    <motion.article
      variants={cardVariants}
      whileHover={
        reducedMotion
          ? undefined
          : {
              y: -8,
              rotateX: 2,
              rotateY: -1.5,
              transition: {
                duration: 0.3,
              },
            }
      }
      style={{
        transformStyle: "preserve-3d",
      }}
      className="
        group relative flex h-full flex-col
        overflow-hidden rounded-[24px]
        border border-[#E9DCE1]
        bg-white
        shadow-[0_8px_30px_rgba(53,21,37,0.04)]
        transition-all duration-500
        hover:border-[#D49AAA]
        hover:shadow-[0_24px_55px_rgba(165,45,80,0.13)]
      "
    >
      {/* Screenshot */}

      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#351525] via-[#6D2440] to-[#A52D50]">

        {imagePath && !imageError ? (
          <Image
            src={imagePath}
            alt={`${project.name} website screenshot`}
            fill
            sizes="
              (max-width: 640px) 100vw,
              (max-width: 1024px) 50vw,
              33vw
            "
            onError={() => setImageError(true)}
            className="
              object-cover
              transition-transform duration-700
              group-hover:scale-110
            "
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-white">
            <FiLayers
              size={42}
              className="text-[#D49AAA]"
            />

            <span className="max-w-[80%] truncate text-lg font-bold capitalize">
              {project.name.replace(/-/g, " ")}
            </span>

            <span className="text-xs text-white/60">
              {imageError
                ? "Screenshot unavailable"
                : "Add project screenshot"}
            </span>
          </div>
        )}

        {/* Image overlay */}

        <div className="
          absolute inset-0
          bg-gradient-to-t
          from-[#351525]/75
          via-transparent
          to-[#351525]/10
          opacity-70
          transition-opacity duration-500
          group-hover:opacity-100
        " />

        {/* Category */}

        <span className="
          absolute left-4 top-4
          rounded-full
          border border-white/20
          bg-[#351525]/70
          px-3 py-1.5
          text-[10px] font-bold
          uppercase tracking-wider
          text-white backdrop-blur-md
        ">
          {details.category}
        </span>

        {/* Project number */}

        <span className="
          absolute bottom-4 left-4
          text-xs font-semibold
          tracking-[0.2em]
          text-white/75
        ">
          PROJECT {String(index + 1).padStart(2, "0")}
        </span>

        {/* Floating icon */}

        <span className="
          absolute bottom-4 right-4
          flex h-10 w-10
          items-center justify-center
          rounded-full
          border border-white/20
          bg-white/15
          text-white backdrop-blur-md
          transition-all duration-300
          group-hover:rotate-45
          group-hover:bg-white
          group-hover:text-[#A52D50]
        ">
          <FiArrowUpRight size={20} />
        </span>

      </div>

      {/* Card content */}

      <div className="flex flex-1 flex-col p-5 sm:p-6">

        {/* Framework */}

        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="
            flex items-center gap-1.5
            text-[10px] font-bold
            uppercase tracking-[0.18em]
            text-[#A52D50]
          ">
            <FiCode size={13} />
            Technologies
          </span>

          <span className="
            max-w-[55%] truncate
            rounded-full
            bg-[#F5F5F5]
            px-3 py-1
            text-[10px] font-semibold
            text-[#351525]/65
          ">
            {project.framework || "Web Development"}
          </span>
        </div>

        {/* Project name */}

        <h3 className="
          line-clamp-1
          text-xl font-bold
          capitalize tracking-tight
          text-[#351525]
          transition-colors duration-300
          group-hover:text-[#A52D50]
        ">
          {project.name.replace(/-/g, " ")}
        </h3>

        {/* Description */}

        <p className="
          mt-2 min-h-[72px]
          text-sm leading-6
          text-[#351525]/60
        ">
          {details.description}
        </p>

        {/* Technologies */}

        <div className="mt-4 flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="
                rounded-full
                border border-[#A52D50]/10
                bg-[#A52D50]/[0.05]
                px-2.5 py-1.5
                text-[10px] font-semibold
                text-[#A52D50]
                transition-colors duration-300
                group-hover:border-[#D49AAA]/60
              "
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Action buttons */}

        <div className="
          mt-auto flex items-center gap-3
          border-t border-[#E9DCE1]
          pt-5 mt-6
        ">

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group/link inline-flex flex-1
                items-center justify-center gap-2
                rounded-full
                bg-[#A52D50]
                px-3 py-3
                text-xs font-semibold
                text-white
                transition-all duration-300
                hover:bg-[#85213F]
                hover:shadow-lg
                hover:shadow-[#A52D50]/20
              "
            >
              Live Preview

              <FiExternalLink
                size={15}
                className="
                  transition-transform
                  group-hover/link:-translate-y-0.5
                  group-hover/link:translate-x-0.5
                "
              />
            </a>
          ) : (
            <span className="
              flex-1 rounded-full
              bg-[#F5F5F5]
              px-3 py-3
              text-center text-xs
              text-[#351525]/40
            ">
              Not deployed
            </span>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} source code on GitHub`}
              className="
                flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-full
                border border-[#E9DCE1]
                text-[#351525]
                transition-all duration-300
                hover:border-[#A52D50]
                hover:bg-[#A52D50]
                hover:text-white
              "
            >
              <FiGithub size={18} />
            </a>
          )}

        </div>
      </div>
    </motion.article>
  );
}

/* --------------------------------
   MAIN PROJECTS SECTION
--------------------------------- */

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.08,
  });

  const reducedMotion = useReducedMotion() ?? false;

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAll, setShowAll] = useState(false);

  /* Fetch Vercel projects */

  const fetchProjectsList = useCallback(async () => {
    const response = await fetch("/api/projects", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Unable to load your Vercel projects.");
    }

    const data: { projects?: Project[] } = await response.json();
    const projectList = Array.isArray(data.projects) ? [...data.projects] : [];

    // Show recently updated projects first.
    projectList.sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0));
    return projectList;
  }, []);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const projectList = await fetchProjectsList();
      setProjects(projectList);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading projects."
      );
    } finally {
      setLoading(false);
    }
  }, [fetchProjectsList]);

  useEffect(() => {
    let cancelled = false;

    fetchProjectsList()
      .then((projectList) => {
        if (!cancelled) {
          setProjects(projectList);
          setError("");
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong while loading projects."
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [fetchProjectsList]);

  /* Initial six projects / all projects */

  const visibleProjects = showAll
    ? projects
    : projects.slice(0, 6);

  const hasMoreProjects = projects.length > 6;

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="
        relative overflow-hidden
        bg-white
        py-24 sm:py-28 lg:py-32
      "
    >
      {/* Background decorations */}

      <div className="
        pointer-events-none absolute
        -right-40 top-20
        h-96 w-96 rounded-full
        bg-[#D49AAA]/10 blur-[100px]
      " />

      <div className="
        pointer-events-none absolute
        -left-40 bottom-0
        h-96 w-96 rounded-full
        bg-[#A52D50]/[0.05] blur-[100px]
      " />

      <div className="
        relative mx-auto
        max-w-7xl
        px-5 sm:px-8
      ">

        {/* --------------------------------
            SECTION HEADER
        --------------------------------- */}

        <div className="
          mb-12 flex flex-col
          justify-between gap-6
          md:mb-16
          md:flex-row md:items-end
        ">

          <div className="max-w-2xl">

            <motion.div
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              animate={
                isInView
                  ? { opacity: 1, y: 0 }
                  : {}
              }
              transition={{ duration: 0.6 }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-[2px] w-9 bg-[#A52D50]" />

              <span className="
                text-xs font-bold
                uppercase tracking-[0.25em]
                text-[#A52D50]
              ">
                03 / Selected Works
              </span>
            </motion.div>

            <motion.h2
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 30 }
              }
              animate={
                isInView
                  ? { opacity: 1, y: 0 }
                  : {}
              }
              transition={{
                duration: 0.75,
                delay: 0.1,
              }}
              className="
                text-4xl font-bold
                leading-tight tracking-tight
                text-[#351525]
                sm:text-5xl lg:text-6xl
              "
            >
              Things I&apos;ve{" "}
              <span className="text-[#A52D50]">
                built.
              </span>
            </motion.h2>

            <motion.p
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              animate={
                isInView
                  ? { opacity: 1, y: 0 }
                  : {}
              }
              transition={{
                duration: 0.7,
                delay: 0.2,
              }}
              className="
                mt-5 max-w-xl
                text-sm leading-7
                text-[#351525]/60
                sm:text-base
              "
            >
              A collection of projects, experiments and
              digital experiences built with passion,
              creativity and modern technologies.
            </motion.p>

          </div>

          {/* Project count and refresh */}

          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            animate={
              isInView
                ? { opacity: 1, y: 0 }
                : {}
            }
            transition={{
              duration: 0.7,
              delay: 0.3,
            }}
            className="flex items-center gap-4"
          >
            <div>
              <p className="
                text-3xl font-bold
                text-[#A52D50]
              ">
                {loading
                  ? "—"
                  : String(projects.length).padStart(2, "0")}
              </p>

              <p className="
                text-xs text-[#351525]/50
              ">
                Projects discovered
              </p>
            </div>

            <button
              type="button"
              onClick={loadProjects}
              disabled={loading}
              aria-label="Refresh projects"
              className="
                flex h-11 w-11
                items-center justify-center
                rounded-full
                border border-[#E9DCE1]
                text-[#A52D50]
                transition-all
                hover:border-[#A52D50]
                hover:bg-[#A52D50]
                hover:text-white
                disabled:opacity-50
              "
            >
              <FiRefreshCw
                className={loading ? "animate-spin" : ""}
                size={18}
              />
            </button>
          </motion.div>

        </div>

        {/* --------------------------------
            LOADING SKELETON
        --------------------------------- */}

        {loading && (
          <div className="
            grid grid-cols-1
            gap-6
            md:grid-cols-2
            lg:grid-cols-3 lg:gap-7
          ">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="
                  overflow-hidden
                  rounded-[24px]
                  border border-[#E9DCE1]
                  bg-white
                "
              >
                <div className="
                  aspect-[16/10]
                  animate-pulse
                  bg-[#E9DCE1]
                " />

                <div className="space-y-4 p-6">
                  <div className="
                    h-3 w-1/3
                    animate-pulse rounded
                    bg-[#E9DCE1]
                  " />

                  <div className="
                    h-6 w-2/3
                    animate-pulse rounded
                    bg-[#E9DCE1]
                  " />

                  <div className="
                    h-4 w-full
                    animate-pulse rounded
                    bg-[#E9DCE1]
                  " />

                  <div className="
                    h-10 w-full
                    animate-pulse rounded
                    bg-[#E9DCE1]
                  " />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* --------------------------------
            ERROR STATE
        --------------------------------- */}

        {!loading && error && (
          <div className="
            rounded-2xl
            border border-red-200
            bg-red-50
            p-8 text-center
          ">
            <FiAlertCircle
              className="mx-auto mb-3 text-red-500"
              size={28}
            />

            <p className="font-semibold text-[#351525]">
              {error}
            </p>

            <button
              type="button"
              onClick={loadProjects}
              className="
                mt-4 rounded-full
                bg-[#A52D50]
                px-5 py-2.5
                text-sm font-semibold
                text-white
                transition-colors
                hover:bg-[#85213F]
              "
            >
              Try Again
            </button>
          </div>
        )}

        {/* --------------------------------
            PROJECTS GRID
        --------------------------------- */}

        {!loading && !error && projects.length > 0 && (
          <motion.div
            key={showAll ? "all-projects" : "featured-projects"}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="
              grid grid-cols-1
              gap-6
              md:grid-cols-2
              lg:grid-cols-3
              lg:gap-7
            "
          >
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                reducedMotion={reducedMotion}
              />
            ))}
          </motion.div>
        )}

        {/* --------------------------------
            EMPTY STATE
        --------------------------------- */}

        {!loading && !error && projects.length === 0 && (
          <div className="
            rounded-3xl
            border border-dashed
            border-[#D49AAA]
            bg-[#F5F5F5]/60
            px-6 py-16
            text-center
          ">
            <FiLayers
              className="mx-auto mb-4 text-[#A52D50]"
              size={35}
            />

            <h3 className="
              text-xl font-bold
              text-[#351525]
            ">
              No projects found
            </h3>

            <p className="
              mt-2 text-sm
              text-[#351525]/55
            ">
              Deploy projects to your connected Vercel
              account to see them here.
            </p>
          </div>
        )}

        {/* --------------------------------
            SEE MORE PROJECTS
        --------------------------------- */}

        {!loading && !error && hasMoreProjects && (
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
            transition={{ duration: 0.6 }}
            className="
              mt-14 flex
              flex-col items-center
              justify-center gap-3
            "
          >
            <button
              type="button"
              onClick={() => setShowAll((previous) => !previous)}
              aria-expanded={showAll}
              className="
                group inline-flex
                items-center gap-3
                rounded-full
                border border-[#A52D50]/20
                bg-white
                px-8 py-4
                text-sm font-semibold
                text-[#A52D50]
                shadow-[0_5px_20px_rgba(165,45,80,0.04)]
                transition-all duration-300
                hover:border-[#A52D50]
                hover:bg-[#A52D50]
                hover:text-white
                hover:shadow-[0_12px_30px_rgba(165,45,80,0.18)]
              "
            >
              {showAll
                ? "Show Less Projects"
                : "See More Projects"}

              <FiChevronDown
                size={18}
                className={`
                  transition-transform duration-300
                  ${showAll ? "rotate-180" : "group-hover:translate-y-1"}
                `}
              />
            </button>

            <p className="
              text-xs text-[#351525]/45
            ">
              {showAll
                ? `Showing all ${projects.length} projects`
                : `${projects.length - 6} more projects to explore`}
            </p>
          </motion.div>
        )}

      </div>
    </section>
  );
}
