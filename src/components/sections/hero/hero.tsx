
"use client";

import Link from "next/link";
import {
  FiArrowDown,
  FiArrowUpRight,
} from "react-icons/fi";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { motion } from "motion/react";

import IDCard from "@/components/id-card/id-card";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-visible px-6 pt-24 lg:px-10"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          {/* Availability Badge */}
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#A52D50]/20 bg-white px-4 py-2 text-sm text-[#A52D50]">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Available for opportunities
          </span>

          {/* Introduction */}
          <p className="mb-4 text-lg font-medium text-[#351525]/60">
            Hello, I&apos;m
          </p>

          <h1 className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
            Siam<span className="text-[#A52D50]"> Sheikh.</span>
          </h1>

          {/* Profession */}
          <h2 className="mt-6 text-xl font-semibold sm:text-2xl">
            Software Engineer & Web Developer
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-lg text-base leading-8 text-[#351525]/65">
            I build modern, responsive and user-focused digital
            experiences with clean code and creative design.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="#projects"
              className="group flex items-center gap-2 rounded-full bg-[#A52D50] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#351525]"
            >
              Explore Projects

              <FiArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="#contact"
              className="rounded-full border border-[#351525]/20 px-7 py-4 text-sm font-semibold transition duration-300 hover:border-[#A52D50] hover:text-[#A52D50]"
            >
              Contact Me
            </Link>
          </div>

          {/* Social Links */}
          <div className="mt-12 flex items-center gap-5">
            <span className="text-sm text-[#351525]/50">
              Follow me
            </span>

            <Link
              href="https://github.com/siamsheikh7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#351525]/60 transition duration-300 hover:-translate-y-1 hover:text-[#A52D50]"
            >
              <FaGithub size={22} />
            </Link>

            <Link
              href="https://linkedin.com/in/siam-sheikh/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#351525]/60 transition duration-300 hover:-translate-y-1 hover:text-[#A52D50]"
            >
              <FaLinkedin size={22} />
            </Link>
          </div>
        </motion.div>

        {/* Right Side: Interactive ID Card */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.2,
          }}
          className="relative flex items-center justify-center"
        >
          <div className="absolute h-80 w-80 rounded-full bg-[#D49AAA]/20 blur-3xl" />

          <div className="relative z-10 w-full">
            <IDCard />
          </div>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <Link
        href="#about"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-[#351525]/50 transition hover:text-[#A52D50] md:flex"
      >
        Scroll to explore

        <FiArrowDown size={16} />
      </Link>
    </section>
  );
}
