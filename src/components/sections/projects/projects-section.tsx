
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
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
} from "react-icons/fi";

type Project = {
  id: string;
  name: string;
  framework: string;
  liveUrl: string | null;
  githubUrl: string | null;
  updatedAt: number | null;
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

const projectDetails: Record<
  string,
  { description: string; category: string; technologies: string[] }
> = {
  "ui-studio": {
    description:
      "An AI-powered platform for creating, exploring and building modern user interfaces.",
    category: "AI Platform",
    technologies: ["Next.js", "TypeScript", "AI"],
  },
  "siam-portfolio-v2": {
    description:
      "A personal portfolio showcasing my development skills, projects and creative work.",
    category: "Portfolio",
    technologies: ["Next.js", "TypeScript", "Motion"],
  },
};

function getProjectDetails(name: string) {
  const key = name.toLowerCase();

  return (
    projectDetails[key] || {
      description:
        "A web project built with modern technologies, thoughtful design and a focus on user experience.",
      category: "Web Application",
      technologies: [],
    }
  );
}

function ProjectCard({
  project,
  index,
  reducedMotion,
}: {
  project: Project;
  index: number;
  reducedMotion: boolean;
}) {
  const details = getProjectDetails(project.name);
  const [imageError, setImageError] = useState(false);

  const previewUrl = project.liveUrl
    ? `https://image.thum.io/get/width/1000/crop/650/${project.liveUrl}`
    : null;

  return (
    <motion.article
      variants={cardVariants}
      whileHover={
        reducedMotion
          ? undefined
          : {
              y: -9,
              rotateX: 2,
              rotateY: -2,
              transition: { duration: 0.3 },
            }
      }
      style={{ transformStyle: "preserve-3d" }}
      className="group relative overflow-hidden rounded-[24px] border border-[#E9DCE1] bg-white shadow-[0_8px_30px_rgba(53,21,37,0.04)] transition-shadow duration-500 hover:border-[#D49AAA] hover:shadow-[0_25px_60px_rgba(165,45,80,0.13)]"
    >
      {/* Project preview */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#351525] via-[#6D2440] to-[#A52D50]">
        {previewUrl && !imageError ? (
          <motion.img
            src={previewUrl}
            alt={`${project.name} website preview`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-white">
            <FiLayers size={42} className="text-[#D49AAA]" />
            <span className="max-w-[80%] truncate text-lg font-bold">
              {project.name}
            </span>
            <span className="text-xs text-white/60">
              Project preview
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#351525]/65 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-[#351525]/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
          {details.category}
        </span>

        <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#A52D50]">
          <FiArrowUpRight size={20} />
        </span>
      </div>

      {/* Card content */}
      <div className="p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A52D50]">
            PROJECT {String(index + 1).padStart(2, "0")}
          </span>

          <span className="max-w-[55%] truncate rounded-full bg-[#F5F5F5] px-3 py-1 text-[10px] font-semibold text-[#351525]/65">
            {project.framework}
          </span>
        </div>

        <h3 className="truncate text-xl font-bold tracking-tight text-[#351525] transition-colors duration-300 group-hover:text-[#A52D50]">
          {project.name.replace(/-/g, " ")}
        </h3>

        <p className="mt-2 min-h-[48px] text-sm leading-6 text-[#351525]/60">
          {details.description}
        </p>

        <div className="mt-4 flex min-h-7 flex-wrap gap-2">
          {(details.technologies.length
            ? details.technologies
            : [project.framework]
          ).map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-[#A52D50]/10 bg-[#A52D50]/[0.05] px-2.5 py-1 text-[10px] font-semibold text-[#A52D50]"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3 border-t border-[#E9DCE1] pt-4">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#A52D50] px-3 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#85213F]"
            >
              Live Preview
              <FiExternalLink className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </a>
          ) : (
            <span className="flex-1 rounded-full bg-[#F5F5F5] px-3 py-3 text-center text-xs text-[#351525]/40">
              Not deployed
            </span>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} source code on GitHub`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E9DCE1] text-[#351525] transition-all duration-300 hover:border-[#A52D50] hover:bg-[#A52D50] hover:text-white"
            >
              <FiGithub size={18} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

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

  async function loadProjects() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/projects", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Unable to load your Vercel projects.");
      }

      const data = await response.json();
      setProjects(data.projects || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadProjects();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#D49AAA]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#A52D50]/[0.05] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-[2px] w-9 bg-[#A52D50]" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#A52D50]">
                03 / Selected Works
              </span>
            </motion.div>

            <motion.h2
              initial={reducedMotion ? false : { opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="text-4xl font-bold leading-tight tracking-tight text-[#351525] sm:text-5xl lg:text-6xl"
            >
              Things I&apos;ve{" "}
              <span className="text-[#A52D50]">built.</span>
            </motion.h2>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-5 max-w-xl text-sm leading-7 text-[#351525]/60 sm:text-base"
            >
              A collection of projects, experiments and digital experiences
              built with passion, creativity and modern technologies.
            </motion.p>
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex items-center gap-4"
          >
            <div>
              <p className="text-3xl font-bold text-[#A52D50]">
                {loading ? "—" : String(projects.length).padStart(2, "0")}
              </p>
              <p className="text-xs text-[#351525]/50">
                Projects discovered
              </p>
            </div>

            <button
              onClick={loadProjects}
              disabled={loading}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E9DCE1] text-[#A52D50] transition-all hover:border-[#A52D50] hover:bg-[#A52D50] hover:text-white disabled:opacity-50"
              aria-label="Refresh projects"
            >
              <FiRefreshCw
                className={loading ? "animate-spin" : ""}
                size={18}
              />
            </button>
          </motion.div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-[24px] border border-[#E9DCE1] bg-white"
              >
                <div className="aspect-[16/10] animate-pulse bg-[#E9DCE1]" />
                <div className="space-y-3 p-6">
                  <div className="h-3 w-1/3 animate-pulse rounded bg-[#E9DCE1]" />
                  <div className="h-6 w-2/3 animate-pulse rounded bg-[#E9DCE1]" />
                  <div className="h-4 w-full animate-pulse rounded bg-[#E9DCE1]" />
                  <div className="h-10 w-full animate-pulse rounded bg-[#E9DCE1]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <FiAlertCircle className="mx-auto mb-3 text-red-500" size={28} />
            <p className="font-semibold text-[#351525]">{error}</p>
            <button
              onClick={loadProjects}
              className="mt-4 rounded-full bg-[#A52D50] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Projects grid */}
        {!loading && !error && projects.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
          >
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                reducedMotion={reducedMotion}
              />
            ))}
          </motion.div>
        )}

        {/* Empty state */}
        {!loading && !error && projects.length === 0 && (
          <div className="rounded-3xl border border-dashed border-[#D49AAA] bg-[#F5F5F5]/60 px-6 py-16 text-center">
            <FiLayers className="mx-auto mb-4 text-[#A52D50]" size={35} />
            <h3 className="text-xl font-bold text-[#351525]">
              No projects found
            </h3>
            <p className="mt-2 text-sm text-[#351525]/55">
              Deploy projects to your connected Vercel account to see them here.
            </p>
          </div>
        )}

        {/* Bottom link */}
        {!loading && projects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-14 flex justify-center"
          >
            <Link
              href="https://vercel.com/dashboard"
              target="_blank"
              className="group inline-flex items-center gap-3 rounded-full border border-[#A52D50]/20 px-7 py-3.5 text-sm font-semibold text-[#A52D50] transition-all hover:bg-[#A52D50] hover:text-white"
            >
              Explore all deployments
              <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
