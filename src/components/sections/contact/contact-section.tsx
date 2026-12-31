"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  FiMail,
  FiMapPin,
  FiSend,
  FiCheckCircle,
  FiArrowUpRight,
} from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactSection() {
  const reducedMotion = useReducedMotion() ?? false;
  const [form, setForm] = useState<FormState>(initialForm);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    const mailSubject = encodeURIComponent(
      trimmedSubject || `Portfolio inquiry from ${trimmedName}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    window.location.href = `mailto:siamsheikh2m02@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.15fr] lg:gap-16">
          {/* Left Info */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#A52D50]" />
              <span className="text-xs font-semibold tracking-wide text-[#A52D50]">
                06 / Contact
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-[1.12] tracking-tight text-[#351525] sm:text-4xl lg:text-5xl">
              Let&apos;s work{" "}
              <span className="text-[#A52D50]">together.</span>
            </h2>

            <p className="mt-5 max-w-md text-base leading-7 text-[#351525]/70">
              Have a project in mind, a role to discuss, or a question? Send a
              message or reach out directly via email or social links.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href="mailto:siamsheikh2m02@gmail.com"
                className="group flex items-center justify-between rounded-2xl border border-[#E9DCE1] bg-[#F5F5F5]/60 p-4 transition-colors duration-200 hover:border-[#A52D50] sm:p-5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A52D50]/10 text-[#A52D50]">
                    <FiMail size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#351525]/55">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold text-[#351525]">
                      siamsheikh2m02@gmail.com
                    </p>
                  </div>
                </div>
                <FiArrowUpRight
                  size={17}
                  className="shrink-0 text-[#A52D50] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <div className="flex items-center gap-3.5 rounded-2xl border border-[#E9DCE1] bg-[#F5F5F5]/60 p-4 sm:p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A52D50]/10 text-[#A52D50]">
                  <FiMapPin size={18} />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#351525]/55">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-[#351525]">
                    Bangladesh (Remote worldwide)
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href="https://github.com/siamsheikh7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#E9DCE1] bg-white px-4 py-2.5 text-xs font-semibold text-[#351525] transition-colors duration-200 hover:border-[#A52D50] hover:text-[#A52D50]"
              >
                <FaGithub size={16} />
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/siam-sheikh/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#E9DCE1] bg-white px-4 py-2.5 text-xs font-semibold text-[#351525] transition-colors duration-200 hover:border-[#A52D50] hover:text-[#A52D50]"
              >
                <FaLinkedin size={16} />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-2xl border border-[#E9DCE1] bg-[#F5F5F5]/50 p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold text-[#351525]"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-[#E9DCE1] bg-white px-4 py-3 text-sm text-[#351525] placeholder:text-[#351525]/40 focus:border-[#A52D50] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold text-[#351525]"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="john@example.com"
                    className="w-full rounded-xl border border-[#E9DCE1] bg-white px-4 py-3 text-sm text-[#351525] placeholder:text-[#351525]/40 focus:border-[#A52D50] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold text-[#351525]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="Project inquiry"
                  className="w-full rounded-xl border border-[#E9DCE1] bg-white px-4 py-3 text-sm text-[#351525] placeholder:text-[#351525]/40 focus:border-[#A52D50] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold text-[#351525]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full resize-y rounded-xl border border-[#E9DCE1] bg-white px-4 py-3 text-sm text-[#351525] placeholder:text-[#351525]/40 focus:border-[#A52D50] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#A52D50]">
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-xl border border-[#22B65B]/30 bg-[#E2F8E8] px-4 py-3 text-xs font-medium text-[#1B6B3A]"
                >
                  <FiCheckCircle size={16} className="shrink-0" />
                  Opening your email client to send the message to Siam Sheikh.
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#A52D50] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#351525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A52D50] sm:w-auto"
              >
                Send Message
                <FiSend size={15} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
