import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Phone, GraduationCap, Code2, Award, Download, Moon, Sun, ExternalLink, MapPin } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

const SectionTitle = ({ kicker, title, subtitle }) => (
  <div className="mb-10 text-center">
    {kicker && (
      <span className="inline-block rounded-full bg-black/10 px-3 py-1 text-xs font-medium tracking-wide text-black/70 dark:bg-white/10 dark:text-white/80">
        {kicker}
      </span>
    )}
    <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
    {subtitle && <p className="mt-2 text-base text-black/70 dark:text-white/70">{subtitle}</p>}
  </div>
);

const Pill = ({ children }) => (
  <span className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-black/70 backdrop-blur dark:border-white/10 dark:text-white/80">
    {children}
  </span>
);

const Badge = ({ children }) => (
  <span className="rounded-xl bg-black/5 px-2.5 py-1 text-xs font-semibold text-black/70 dark:bg-white/10 dark:text-white/80">
    {children}
  </span>
);

export default function PortfolioDivyanka() {
  const [dark, setDark] = useState(true);
  const [activeTag, setActiveTag] = useState("All");
  const [showModal, setShowModal] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const particlesInit = async (engine) => {
    await loadFull(engine);
  };

  const profile = useMemo(
    () => ({
      name: "Divyanka Raj",
      title: "Computer Science & Engineering Student",
      location: "Bhopal, India",
      email: "hellodivyanka@gmail.com",
      phone: "+91 9142145089",
      github: "https://github.com/divyankaraj20",
      linkedin: "https://www.linkedin.com/in/divyanka-raj-765a",
      resume: "#"
    }),
    []
  );

  const skills = useMemo(
    () => ({
      Languages: ["Java", "C", "C++", "SQL"],
      "Web Tech": ["HTML", "CSS", "JavaScript"],
      Tools: ["VSCode", "PowerBI"],
      Coursework: ["DSA", "OOPs", "DBMS", "Operating Systems", "Computer Networks", "PowerBI"]
    }),
    []
  );

  const projects = useMemo(
    () => [
      {
        id: "mental-health",
        title: "Mental Health Status Website",
        tags: ["Full-Stack", "Gamified", "Node.js", "HTML/CSS/JS"],
        brief:
          "A full-stack web app that encourages users to engage in wellness activities using game-like elements.",
        details:
          "Frontend built with HTML, CSS, JavaScript. Backend with Node.js. Includes activity tracking, simple assessment flows, and friendly UI cues to nudge positive habits.",
        links: [
          { href: "https://github.com/divyankaraj20", label: "GitHub" }
        ],
      },
      {
        id: "interview-prep",
        title: "Interview Prep (Real-time)",
        tags: ["Frontend", "Real-time", "HTML/CSS/JS"],
        brief:
          "A real-time interview preparation site with timed mock interviews and structured question sets.",
        details:
          "Implements timers, question banks, and a clean UX for practicing under realistic constraints.",
        links: [
          { href: "https://github.com/divyankaraj20", label: "GitHub" }
        ],
      },
    ]),
    []
  );

  const certs = useMemo(
    () => [
      "Microsoft Azure AI – Future Skills Prime",
      "Java Basic – HackerRank",
      "Problem Solving (Basic) – HackerRank",
      "PowerBI Case Challenge Session – E&Y Associates",
      "C and C++ – Parabit Technology",
    ]),
    []
  );

  const education = useMemo(
    () => [
      {
        school: "Bansal Institute of Science & Technology, Bhopal",
        program: "B.Tech (CSE)",
        period: "2022 – 2026",
        meta: "CGPA 8.52",
      },
      { school: "Khoshi College, Bihar", program: "XII", period: "Year Completed", meta: "75%" },
      { school: "Rose Bud Academy, Bihar", program: "X", period: "Year Completed", meta: "80%" },
    ]),
    []
  );

  const allTags = useMemo(() => ["All", ...new Set(projects.flatMap((p) => p.tags))], [projects]);

  const filteredProjects = useMemo(
    () => (activeTag === "All" ? projects : projects.filter((p) => p.tags.includes(activeTag))),
    [activeTag, projects]
  );

  return (
    <div className="min-h-screen bg-white text-black antialiased dark:bg-[#0b0b10] dark:text-white">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: { value: "transparent" } },
          fpsLimit: 60,
          particles: {
            color: { value: "#60a5fa" },
            links: { enable: true, color: "#3b82f6" },
            move: { enable: true, speed: 1 },
            number: { value: 40 },
            opacity: { value: 0.5 },
            size: { value: { min: 1, max: 3 } },
          },
        }}
        className="absolute inset-0 -z-10"
      />

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-[#0b0b10]/60">
        <Container className="flex items-center justify-between py-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400" />
            <span className="text-sm font-semibold tracking-wide">Divyanka Raj</span>
          </div>
          <nav className="hidden items-center gap-6 text-sm sm:flex">
            {[
              ["About", "#about"],
              ["Skills", "#skills"],
              ["Projects", "#projects"],
              ["Education", "#education"],
              ["Certifications", "#certifications"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a key={label} href={href} className="opacity-80 transition hover:opacity-100">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="group hidden items-center gap-2 rounded-xl border border-black/10 px-3 py-1.5 text-xs font-semibold transition hover:shadow sm:flex dark:border-white/10"
            >
              <Download className="h-4 w-4 transition group-hover:translate-y-0.5" />
              Resume
            </a>
            <button
              aria-label="Toggle dark mode"
              className="rounded-xl border border-black/10 p-2 transition hover:shadow dark:border-white/10"
              onClick={() => setDark((d) => !d)}
            >
              {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </Container>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <Container className="relative z-10 grid grid-cols-1 items-center gap-10 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-black leading-tight sm:text-6xl"
            >
              Hi, I'm <span className="bg-gradient-to-r from-indigo-500 to-cyan-400 bg-clip-text text-transparent">{profile.name}</span>
            </motion.h1>
            <TypeAnimation
              sequence={["Web Developer", 2000, "Problem Solver", 2000, "CSE Student", 2000, "Tech Enthusiast", 2000]}
              wrapper="span"
              speed={50}
              className="mt-3 block text-lg font-semibold text-indigo-500 dark:text-cyan-300"
              repeat={Infinity}
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 max-w-xl text-base text-black/70 dark:text-white/70"
            >
              {profile.title}. I build interactive web apps and love solving problems with DSA & clean code.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <a href="#projects" className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-white transition hover:shadow-lg">
                View Projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl border border-black/10 px-5 py-2.5 text-sm font-semibold transition hover:shadow dark:border-white/10">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl border border-black/10 px-5 py-2.5 text-sm font-semibold transition hover:shadow dark:border-white/10">
                <Github className="h-4 w-4" /> GitHub
              </a>
            </motion.div>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-black/70 dark:text-white/70">
              <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" /> {profile.location}</span>
              <a className="inline-flex items-center gap-1 hover:underline" href={`mailto:${profile.email}`}><Mail className="h-4 w-4" /> {profile.email}</a>
              <a className="inline-flex items-center gap-1 hover:underline" href={`tel:${profile.phone}`}><Phone className="h-4 w-4" /> {profile.phone}</a>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-cyan-400/20 to-transparent blur-2xl" />
            <div className="aspect-square w-full rounded-3xl border border-black/10 bg-gradient-to-tr from-indigo-600 via-purple-500 to-cyan-400 shadow-2xl ring-1 ring-black/5 dark:border-white/10 dark:ring-white/10" />
          </motion.div>
        </Container>
      </section>
    </div>
  );
}
