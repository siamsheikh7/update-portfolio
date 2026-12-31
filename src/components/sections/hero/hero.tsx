"use client";

import Link from "next/link";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion, useReducedMotion } from "motion/react";

import IDCard from "@/components/id-card/id-card";

export default function Hero() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-x-clip pb-12 pt-24 sm:pb-16 sm:pt-28 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Left Content */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative z-10"
        >
          {/* Availability Badge */}
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E9DCE1] bg-white px-4 py-2 text-sm font-medium text-[#A52D50]">
            <span className="h-2 w-2 rounded-full bg-[#22B65B]" />
            Available for opportunities
          </span>

          {/* Introduction */}
          <p className="mb-3 text-base font-medium text-[#351525]/65 sm:text-lg">
            Hello, I&apos;m
          </p>

          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-[#351525] sm:text-5xl lg:text-6xl">
            Siam<span className="text-[#A52D50]"> Sheikh.</span>
          </h1>

          {/* Profession */}
          <h2 className="mt-5 text-xl font-semibold text-[#351525]/90 sm:text-2xl">
            Software Engineer &amp; Web Developer
          </h2>

          {/* Description */}
          <p className="mt-4 max-w-lg text-base leading-7 text-[#351525]/70">
            I build modern, responsive, and user-focused digital experiences
            with clean code and thoughtful design.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-[#A52D50] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#351525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A52D50]"
            >
              Explore Projects
              <FiArrowUpRight
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center rounded-full border border-[#351525]/20 bg-white px-7 py-3.5 text-sm font-semibold text-[#351525] transition-colors duration-200 hover:border-[#A52D50] hover:text-[#A52D50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A52D50]"
            >
              Contact Me
            </Link>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center gap-5">
            <span className="text-sm text-[#351525]/55">Follow me</span>

            <a
              href="https://github.com/siamsheikh7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#351525]/65 transition-[transform,color] duration-200 hover:-translate-y-0.5 hover:text-[#A52D50]"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://linkedin.com/in/siam-sheikh/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#351525]/65 transition-[transform,color] duration-200 hover:-translate-y-0.5 hover:text-[#A52D50]"
            >
              <FaLinkedin size={21} />
            </a>
          </div>
        </motion.div>

        {/* Right Side: Interactive ID Card */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative flex items-center justify-center"
        >
          <div className="relative z-10 w-full">
            <IDCard />
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <Link
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium text-[#351525]/55 transition-colors hover:text-[#A52D50] md:inline-flex"
      >
        Scroll to explore
        <FiArrowDown size={15} />
      </Link>
    </section>
  );
}
