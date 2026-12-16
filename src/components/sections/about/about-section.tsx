
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import {
  animate,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "motion/react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  FiArrowUpRight,
  FiCode,
  FiLayers,
  FiMapPin,
  FiShoppingBag,
  FiStar,
} from "react-icons/fi";

// ---------------------------------------------
// Animation Variants
// ---------------------------------------------

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

// ---------------------------------------------
// Animated Statistics
// ---------------------------------------------

interface StatProps {
  value: number;
  suffix?: string;
  label: string;
}

function AnimatedStat({ value, suffix = "", label }: StatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.6,
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (latest) => {
        setCount(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, value]);

  return (
    <div ref={ref}>
      <div className="flex items-baseline gap-1">
        <span className="font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-[#A52D50] sm:text-5xl">
          {String(count).padStart(2, "0")}
        </span>

        <span className="text-2xl font-bold text-[#A52D50]">
          {suffix}
        </span>
      </div>

      <p className="mt-2 text-sm text-[#351525]/55">
        {label}
      </p>
    </div>
  );
}

// ---------------------------------------------
// Bento Card
// ---------------------------------------------

interface ExpertiseCardProps {
  icon: React.ReactNode;
  number: string;
  title: string;
  description: string;
}

function ExpertiseCard({
  icon,
  number,
  title,
  description,
}: ExpertiseCardProps) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        transition: {
          duration: 0.3,
          ease: "easeOut",
        },
      }}
      className="group relative overflow-hidden rounded-2xl border border-[#351525]/10 bg-white p-6 transition-colors duration-300 hover:border-[#A52D50]/40"
    >
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#D49AAA]/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />

      <div className="relative flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A52D50]/10 text-[#A52D50] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#A52D50] group-hover:text-white">
          {icon}
        </div>

        <span className="text-xs font-medium tracking-widest text-[#351525]/30">
          {number}
        </span>
      </div>

      <div className="relative mt-8">
        <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#351525]">
          {title}
        </h3>

        <p className="mt-2 text-sm leading-7 text-[#351525]/60">
          {description}
        </p>
      </div>

      <FiArrowUpRight
        size={20}
        className="absolute bottom-6 right-6 text-[#A52D50] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
      />
    </motion.div>
  );
}

// ---------------------------------------------
// About Section
// ---------------------------------------------

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelinePathRef = useRef<SVGPathElement>(null);

  // Profile image parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    [35, -35]
  );

  // Heading reveal
  const headingInView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
  });

  // GSAP timeline line animation
  useEffect(() => {
    const path = timelinePathRef.current;
    const timeline = timelineRef.current;

    if (!path || !timeline) return;

    gsap.registerPlugin(ScrollTrigger);

    const length = path.getTotalLength();

    const ctx = gsap.context(() => {
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: timeline,
          start: "top 75%",
          end: "bottom 65%",
          scrub: 1,
        },
      });
    }, timeline);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5F5F5] px-6 py-28 lg:px-10 lg:py-36"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#D49AAA]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* ---------------------------------- */}
        {/* SECTION HEADING */}
        {/* ---------------------------------- */}

        <div className="mb-20 grid items-end gap-8 lg:grid-cols-2">

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={headingInView ? "visible" : "hidden"}
          >
            <motion.div
              variants={revealVariants}
              className="mb-6 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#A52D50]" />

              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A52D50]">
                01 / About Me
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h2
                variants={revealVariants}
                className="font-[family-name:var(--font-heading)] text-5xl font-bold leading-[1.08] tracking-tight text-[#351525] sm:text-6xl lg:text-7xl"
              >
                Beyond the
              </motion.h2>
            </div>

            <div className="overflow-hidden">
              <motion.h2
                variants={revealVariants}
                className="font-[family-name:var(--font-heading)] text-5xl font-bold leading-[1.08] tracking-tight text-[#A52D50] sm:text-6xl lg:text-7xl"
              >
                Code.
              </motion.h2>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={
              headingInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 25 }
            }
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-lg text-base leading-8 text-[#351525]/65 lg:justify-self-end"
          >
            Every great digital experience starts with an idea.
            I enjoy transforming those ideas into meaningful,
            functional and visually engaging web experiences.
          </motion.p>
        </div>

        {/* ---------------------------------- */}
        {/* MAIN ABOUT CONTENT */}
        {/* ---------------------------------- */}

        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* Profile Image */}
          <motion.div
            style={{ y: imageY }}
            initial={{
              opacity: 0,
              filter: "blur(15px)",
              clipPath: "inset(15% 15% 15% 15% round 24px)",
            }}
            whileInView={{
              opacity: 1,
              filter: "blur(0px)",
              clipPath: "inset(0% 0% 0% 0% round 24px)",
            }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[460px]"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#EBDCE1]">

              <Image
                src="/images/profile/profile.png"
                alt="Siam Sheikh - Software Engineer"
                fill
                priority={false}
                sizes="(max-width: 768px) 100vw, 460px"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#351525]/30 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
                  The person behind the code
                </p>

                <h3 className="mt-2 font-[family-name:var(--font-heading)] text-3xl font-bold text-white">
                  Siam Sheikh.
                </h3>
              </div>
            </div>

            {/* Floating decorative element */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-5 -top-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A52D50] text-white shadow-xl shadow-[#A52D50]/20"
            >
              <FiStar size={27} />
            </motion.div>

            {/* Location Badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-5 -right-3 flex items-center gap-2 rounded-xl border border-[#351525]/10 bg-white px-4 py-3 shadow-xl sm:-right-7"
            >
              <FiMapPin className="text-[#A52D50]" />

              <span className="text-xs font-semibold text-[#351525]">
                Bangladesh
              </span>
            </motion.div>
          </motion.div>

          {/* About Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="pt-5"
          >
            <motion.p
              variants={revealVariants}
              className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#A52D50]"
            >
              Hello, I'm Siam Sheikh
            </motion.p>

            <motion.h3
              variants={revealVariants}
              className="max-w-xl font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-[#351525] sm:text-4xl"
            >
              I build digital experiences that make an impact.
            </motion.h3>

            {/* Text Mask Reveal */}
            <div className="mt-7 space-y-4 text-[15px] leading-8 text-[#351525]/65">
              {[
                "I'm a Software Engineer and Professional Web Developer passionate about creating modern, responsive and user-focused websites.",
                "I enjoy working with modern frontend technologies, crafting intuitive interfaces and turning creative ideas into practical digital solutions.",
                "For me, great development is not just about writing code. It's about creating experiences that look good, work smoothly and solve real problems.",
              ].map((paragraph, index) => (
                <div key={index} className="overflow-hidden">
                  <motion.p
                    initial={{ y: "105%", opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {paragraph}
                  </motion.p>
                </div>
              ))}
            </div>

            {/* Statistics */}
            <motion.div
              variants={revealVariants}
              className="mt-10 grid grid-cols-2 gap-8 border-y border-[#351525]/10 py-7"
            >
              <AnimatedStat
                value={5}
                suffix="+"
                label="Years of Experience"
              />

              <AnimatedStat
                value={3}
                suffix="+"
                label="Areas of Expertise"
              />
            </motion.div>

            {/* CTA */}
            <motion.div
              variants={revealVariants}
              className="mt-8"
            >
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 rounded-full bg-[#A52D50] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#351525]"
              >
                Discover My Story

                <FiArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* ---------------------------------- */}
        {/* EXPERTISE BENTO GRID */}
        {/* ---------------------------------- */}

        <div className="mt-32">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A52D50]">
                What I Focus On
              </p>

              <h3 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#351525] sm:text-4xl">
                My Expertise.
              </h3>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#351525]/55">
              Combining technology, creativity and thoughtful
              design to build better digital experiences.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 md:grid-cols-3"
          >
            <motion.div variants={revealVariants}>
              <ExpertiseCard
                icon={<FiCode size={25} />}
                number="01"
                title="Frontend Development"
                description="Building responsive, accessible and interactive web interfaces using modern frontend technologies."
              />
            </motion.div>

            <motion.div variants={revealVariants}>
              <ExpertiseCard
                icon={<FiLayers size={25} />}
                number="02"
                title="UI & Web Design"
                description="Creating clean, intuitive and visually engaging interfaces with attention to detail."
              />
            </motion.div>

            <motion.div variants={revealVariants}>
              <ExpertiseCard
                icon={<FiShoppingBag size={25} />}
                number="03"
                title="E-commerce Solutions"
                description="Developing user-friendly online stores and customized e-commerce experiences."
              />
            </motion.div>
          </motion.div>
        </div>

        {/* ---------------------------------- */}
        {/* CREATIVE PROCESS TIMELINE */}
        {/* ---------------------------------- */}

        <div ref={timelineRef} className="mt-32">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A52D50]">
              How I Work
            </p>

            <h3 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#351525] sm:text-4xl">
              From idea to experience.
            </h3>
          </motion.div>

          <div className="relative grid gap-10 md:grid-cols-3">

            {/* GSAP animated line */}
            <svg
              className="pointer-events-none absolute left-0 top-5 hidden h-1 w-full overflow-visible md:block"
              viewBox="0 0 1000 4"
              preserveAspectRatio="none"
            >
              <path
                d="M 0 2 L 1000 2"
                ref={timelinePathRef}
                stroke="#A52D50"
                strokeWidth="2"
                fill="none"
              />
            </svg>

            {[
              {
                number: "01",
                title: "Discover",
                description:
                  "Understanding the idea, goals and problems before starting development.",
              },
              {
                number: "02",
                title: "Create",
                description:
                  "Transforming concepts into clean designs and functional web experiences.",
              },
              {
                number: "03",
                title: "Refine",
                description:
                  "Improving performance, responsiveness and details for a polished result.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.2,
                }}
                className="relative"
              >
                <div className="relative z-10 mb-7 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#A52D50] bg-[#F5F5F5] text-xs font-bold text-[#A52D50]">
                  {item.number}
                </div>

                <h4 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#351525]">
                  {item.title}
                </h4>

                <p className="mt-3 max-w-sm text-sm leading-7 text-[#351525]/60">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ---------------------------------- */}
        {/* BOTTOM CTA */}
        {/* ---------------------------------- */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mt-32 overflow-hidden rounded-3xl bg-[#351525] px-7 py-12 sm:px-12 sm:py-16"
        >
          <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[#A52D50]/30 blur-[80px]" />

          <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">

            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#D49AAA]">
                Want to know more?
              </p>

              <h3 className="max-w-xl font-[family-name:var(--font-heading)] text-3xl font-bold leading-tight text-white sm:text-4xl">
                There's more to my story than just code.
              </h3>
            </div>

            <Link
              href="/about"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#351525] transition-all duration-300 hover:bg-[#D49AAA] hover:text-white"
            >
              More About Me

              <FiArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
