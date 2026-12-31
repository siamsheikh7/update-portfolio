"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  FiArrowUpRight,
  FiCode,
  FiLayers,
  FiZap,
  FiCheck,
} from "react-icons/fi";

const services = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Responsive, accessible user interfaces built with React, Next.js, TypeScript, and Tailwind CSS.",
    deliverables: [
      "Component-driven architecture",
      "Responsive mobile-first layouts",
      "Interactive UI & clean motion",
    ],
    icon: FiLayers,
  },
  {
    number: "02",
    title: "Full-Stack Web Apps",
    description:
      "End-to-end web applications combining modern frontends with reliable APIs and databases.",
    deliverables: [
      "Next.js App Router & API routes",
      "Node.js, Express & MongoDB/PostgreSQL",
      "Vercel deployment & integration",
    ],
    icon: FiCode,
  },
  {
    number: "03",
    title: "UI Polish & Optimization",
    description:
      "Auditing and refining existing web projects for speed, SEO, accessibility, and visual consistency.",
    deliverables: [
      "Core Web Vitals & image optimization",
      "Semantic HTML & keyboard navigation",
      "Clean code refactoring",
    ],
    icon: FiZap,
  },
];

export default function ServicesSection() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F5F5F5] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="mb-4 flex items-center gap-3"
            >
              <span className="h-[2px] w-8 bg-[#A52D50]" />
              <span className="text-xs font-semibold tracking-wide text-[#A52D50]">
                05 / Services
              </span>
            </motion.div>

            <motion.h2
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-3xl font-bold leading-tight tracking-tight text-[#351525] sm:text-4xl lg:text-5xl"
            >
              How I can{" "}
              <span className="text-[#A52D50]">help you.</span>
            </motion.h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#351525]/65 sm:text-base">
            Focused web engineering services tailored for modern products,
            portfolios, and business platforms.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group flex h-full flex-col rounded-[20px] border border-[#E9DCE1] bg-white p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#D49AAA] hover:shadow-[0_14px_34px_rgba(53,21,37,0.06)] sm:p-7"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#A52D50]/10 text-[#A52D50] transition-colors duration-200 group-hover:bg-[#A52D50] group-hover:text-white">
                    <Icon size={20} />
                  </div>
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#351525]/45">
                    {service.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#351525]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#351525]/70">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#E9DCE1] pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs font-medium text-[#351525]/80 sm:text-sm"
                    >
                      <FiCheck size={14} className="shrink-0 text-[#A52D50]" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <Link
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#A52D50] transition-colors hover:text-[#351525] sm:text-sm"
                  >
                    Discuss a project
                    <FiArrowUpRight size={15} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
