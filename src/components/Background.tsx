import React, { useState, useEffect } from "react";
import inimfon from "./../../public/inimfon.svg";
import CubesLogo from "./Glasstube";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ChevronRight,
  Terminal,
  Database,
  GitBranch,
  Server,
  HardDrive,
  Shield,
  Cpu,
  Network,
  FileCode,
  BarChart2,
  Coffee,
  Braces,
} from "lucide-react";

// ── Types ────────────────────────────────────────────────────────────────────

type SectionId = "home" | "about" | "skills" | "projects" | "contact";

type Skill = {
  name: string;
  icon: React.ReactElement;
};

type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
};

type Highlight = {
  label: string;
  value: string;
  sub: string;
};

type AboutCard = {
  icon: React.ReactElement;
  title: string;
  desc: string;
};

type ContactItem = {
  icon: React.ReactElement;
  title: string;
  value: string;
};

// ── Component ────────────────────────────────────────────────────────────────

const Portfolio: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({});

  const scrollToSection = (sectionId: SectionId): void => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
            setActiveSection(entry.target.id as SectionId);
          }
        });
      },
      { threshold: 0.2 }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // ── Data ──────────────────────────────────────────────────────────────────

  const skills: Skill[] = [
    { name: "PostgreSQL", icon: <Database className="w-5 h-5" /> },
    { name: "MySQL", icon: <Database className="w-5 h-5" /> },
    { name: "Oracle DB", icon: <Database className="w-5 h-5" /> },
    { name: "SQL Server", icon: <Database className="w-5 h-5" /> },
    { name: "psql", icon: <Terminal className="w-5 h-5" /> },
    { name: "Shell Scripting", icon: <Terminal className="w-5 h-5" /> },
  ];

  const skills2: Skill[] = [
    { name: "Python", icon: <Braces className="w-5 h-5" /> },
    { name: "Java", icon: <Coffee className="w-5 h-5" /> },
    { name: "SQL", icon: <FileCode className="w-5 h-5" /> },
    { name: "Linux", icon: <Server className="w-5 h-5" /> },
    { name: "Git", icon: <GitBranch className="w-5 h-5" /> },
    { name: "Docker", icon: <HardDrive className="w-5 h-5" /> },
  ];

  const skills3: Skill[] = [
    { name: "DB Backup & Recovery", icon: <Shield className="w-5 h-5" /> },
    { name: "ETL Pipelines", icon: <Cpu className="w-5 h-5" /> },
    { name: "Data Warehousing", icon: <Database className="w-5 h-5" /> },
    { name: "Windows Server", icon: <Server className="w-5 h-5" /> },
    { name: "Network Admin", icon: <Network className="w-5 h-5" /> },
    { name: "Data Analysis", icon: <BarChart2 className="w-5 h-5" /> },
  ];

  const projects: Project[] = [
    {
      title: "PG Backup Toolkit",
      description:
        "Automated PostgreSQL backup and recovery toolkit using Bash scripting. Features timestamped backups, automated retention policies, secure .env-based credential management, and cleanup of outdated backups for optimal storage.",
      tech: ["PostgreSQL", "Bash", "Linux", "Shell Scripting"],
      github: "https://github.com/InimfonabasiUdofia/database-backup-and-restore",
      live: "",
    },
    {
      title: "Data Pipeline — Environmental Metrics",
      description:
        "End-to-end ETL pipeline automating collection, processing, and storage of environmental datasets. Designed PostgreSQL schemas optimized for analytics, with shell scripts for scheduling, validation, and monitoring of data ingestion workflows.",
      tech: ["PostgreSQL", "Shell Scripting", "Linux", "ETL"],
      github: "https://github.com/InimfonabasiUdofia/data-pipeline",
      live: "",
    },

  ];

  const highlights: Highlight[] = [
    { label: "DB Technologies", value: "4+", sub: "PostgreSQL, MySQL, Oracle, SQL Server" },
    { label: "Core Focus", value: "DBA", sub: "Backup, Recovery, Performance" },
    { label: "Scripting", value: "Bash + Python", sub: "Automation & ETL" },
    { label: "OS Experience", value: "Linux", sub: "& Windows Server" },
  ];

  const aboutCards: AboutCard[] = [
    {
      icon: <Database className="w-5 h-5 text-amber-400" />,
      title: "DB Administration",
      desc: "Backup, recovery, schema design, query optimization",
    },
    {
      icon: <Terminal className="w-5 h-5 text-amber-400" />,
      title: "Automation",
      desc: "Shell scripting, ETL pipelines, cron scheduling",
    },
    {
      icon: <Server className="w-5 h-5 text-amber-400" />,
      title: "Systems",
      desc: "Linux admin, Windows Server, Docker",
    },
    {
      icon: <BarChart2 className="w-5 h-5 text-amber-400" />,
      title: "Data",
      desc: "Data warehousing, EDA with Python, analytics",
    },
  ];

  const contactItems: ContactItem[] = [
    {
      icon: <Mail className="w-8 h-8 mx-auto mb-4 text-amber-400" />,
      title: "Email",
      value: "inimfonabasi2323@gmail.com",
    },
    {
      icon: <Github className="w-8 h-8 mx-auto mb-4 text-amber-400" />,
      title: "GitHub",
      value: "@InimfonabasiUdofia",
    },
    {
      icon: <Linkedin className="w-8 h-8 mx-auto mb-4 text-amber-400" />,
      title: "LinkedIn",
      value: "Inimfonabasi Udofia",
    },
  ];

  const skillRows: Array<{ row: Skill[]; dir: string; label: string }> = [
    { row: skills, dir: "marquee", label: "Databases" },
    { row: skills2, dir: "marquee-reverse", label: "Languages & Tools" },
    { row: skills3, dir: "marquee-slow", label: "DBA Expertise" },
  ];

  const coursework: string[] = [
    "Database Systems",
    "Data Structures",
    "Algorithms",
    "Operating Systems",
    "Computer Networks",
    "Software Engineering",
    "Data Mining",
    "Data Warehousing",
  ];

  const sectionIds: SectionId[] = ["home", "about", "skills", "projects", "contact"];

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen w-full bg-black text-white overflow-x-hidden">
      {/* Animated grid background */}
      <div className="fixed inset-0 z-0">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0"
        >
          <defs>
            <pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#222" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" opacity="0.5">
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 1,0; 0,0; -1,0; 0,0"
              dur="8s"
              repeatCount="indefinite"
            />
          </rect>
        </svg>
      </div>

      <div className="relative z-10">
        {/* ── Navigation ── */}
        <nav className="top-0 left-0 right-0 z-50 border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              {/* Logo — your original SVG */}
              <div className="text-xl font-bold">
                <img className="h-7" src={inimfon} alt="Inimfon Udofia logo" />
              </div>

              {/* Desktop nav */}
              <div className="hidden md:flex space-x-8">
                {sectionIds.map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`capitalize transition-colors duration-200 hover:text-amber-400 ${
                      activeSection === section ? "text-amber-400" : "text-white"
                    }`}
                  >
                    {section}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </nav>

        {/* ── Hero ── */}
        <section id="home" className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center max-w-4xl">
            <div
              className={`transform transition-all duration-1000 ${
                isVisible["home"] ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              {/* Your original CubesLogo / database sign */}
              <div className="flex justify-center text-center">
                <div style={{ width: 350, height: 350 }}>
                  <CubesLogo />
                </div>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold mb-2 relative bottom-9">
                <span className="bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
                  Inimfon Udofia
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-300  font-mono tracking-wider relative bottom-9">
                Database Administrator
              </p>

              <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto relative bottom-9">
                Specializing in PostgreSQL administration, database backup & recovery, ETL pipeline
                development, and Linux system automation.
              </p>

              {/* Stat highlights */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 max-w-3xl mx-auto relative bottom-9">
                {highlights.map((h) => (
                  <div
                    key={h.label}
                    className="bg-white/5 border border-white/10 rounded-xl p-4 text-center backdrop-blur-sm"
                  >
                    <div className="text-amber-400 font-bold text-lg font-mono">{h.value}</div>
                    <div className="text-white text-xs font-semibold mt-1">{h.label}</div>
                    <div className="text-gray-500 text-xs mt-1">{h.sub}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap justify-center gap-4 mb-10 relative bottom-9">
                <a href="https://cal.com/inimfonabasi-udofia/30min?overlayCalendar=true">
                  <button className="px-8 py-3 bg-gradient-to-r from-amber-400 to-amber-200 hover:from-amber-500 hover:to-amber-300 text-gray-900 font-semibold rounded-full transition-all duration-200 transform hover:scale-105">
                    Book a Call
                  </button>
                </a>
                <a href="https://github.com/InimfonabasiUdofia">
                  <button className="px-8 py-3 border border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black font-semibold rounded-full transition-all duration-200 flex items-center gap-2">
                    <Github size={18} /> GitHub
                  </button>
                </a>
              </div>

              <div className="flex justify-center space-x-6">
                <a
                  href="https://github.com/InimfonabasiUdofia"
                  className="text-gray-400 hover:text-amber-400 transition-colors duration-200"
                >
                  <Github size={24} />
                </a>
                <a
                  href="https://www.linkedin.com/in/inimfonabasi-udofia-6a6246410/"
                  className="text-gray-400 hover:text-amber-400 transition-colors duration-200"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=inimfonabasi233@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-amber-400 transition-colors duration-200"
                >
                  <Mail size={24} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── About ── */}
        <section id="about" className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div
              className={`transform transition-all duration-1000 ${
                isVisible["about"] ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-10">
                <span className="bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
                  About Me
                </span>
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-5 text-gray-300 text-lg leading-relaxed">
                  <p>
                    I'm a Computer Science student (Expected Graduation: July 2027) with a strong
                    focus on database administration and data infrastructure. My work centers on
                    PostgreSQL administration, automated backup and recovery systems, ETL pipeline
                    development, and Linux-based shell automation.
                  </p>
                  <p>
                    I've built hands-on projects including a PostgreSQL Backup & Restore Toolkit and
                    an automated data pipeline for environmental metrics — both showcasing my ability
                    to design reliable, production-grade database workflows.
                  </p>
                  <p>
                    My background also includes frontend experience and a current role as a
                    Networking & Technology Intern at Coquina, where I work on network
                    infrastructure, system monitoring, and enterprise systems administration.
                  </p>
                </div>

                <div className="space-y-4">
                  {aboutCards.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm"
                    >
                      <div className="mt-0.5">{item.icon}</div>
                      <div>
                        <div className="text-white font-semibold text-sm">{item.title}</div>
                        <div className="text-gray-400 text-xs mt-0.5">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Skills ── */}
        <section id="skills" className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div
              className={`transform transition-all duration-1000 ${
                isVisible["skills"] ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                <span className="bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
                  Skills & Expertise
                </span>
              </h2>

              <div className="relative overflow-hidden py-12">
                <div className="absolute left-0 top-0 z-10 h-full w-40 bg-gradient-to-r from-black to-transparent" />
                <div className="absolute right-0 top-0 z-10 h-full w-40 bg-gradient-to-l from-black to-transparent" />

                {skillRows.map(({ row, dir, label }) => (
                  <div key={label} className="overflow-hidden mb-6">
                    <div className={`flex animate-${dir} gap-6 min-w-max`}>
                      {[...row, ...row].map((skill, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-3 px-6 py-4 rounded-xl bg-white/5 backdrop-blur-md border border-white/10"
                        >
                          <div className="text-amber-400">{skill.icon}</div>
                          <span className="text-white text-sm font-medium">{skill.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Coursework */}
              <div className="mt-8 p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
                <p className="text-amber-400 text-xs font-semibold tracking-widest uppercase mb-3">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {coursework.map((c) => (
                    <span
                      key={c}
                      className="px-3 py-1 bg-amber-500/10 text-amber-300 text-xs rounded-full border border-amber-500/20"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Projects ── */}
        <section id="projects" className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div
              className={`transform transition-all duration-1000 ${
                isVisible["projects"] ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                <span className="bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
                  Featured Projects
                </span>
              </h2>

              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {projects.map((project) => (
                  <div
                    key={project.title}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:bg-white/10 transition-all duration-300 transform hover:scale-105 group flex flex-col"
                  >
                    <div className="h-1 w-full bg-gradient-to-r from-amber-400 to-amber-200" />

                    <div className="p-6 flex flex-col flex-1">
                      <span className="inline-block mb-2 px-2 py-0.5 bg-amber-500/20 text-amber-300 text-xs rounded-full border border-amber-500/30 w-fit">
                        DBA Project
                      </span>
                      <h3 className="text-lg font-semibold text-white mb-3">{project.title}</h3>
                      <p className="text-gray-400 mb-4 text-sm leading-relaxed flex-1">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-amber-500/10 text-amber-300 text-xs rounded-full border border-amber-500/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-3">
                        {project.github ? (
                          <a
                            href={project.github}
                            className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm rounded transition-colors duration-200"
                          >
                            <Github size={14} /> Code
                          </a>
                        ) : (
                          <a
                            href={project.live}
                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-400 hover:from-amber-700 hover:to-amber-500 text-white text-sm rounded transition-all duration-200"
                          >
                            <ExternalLink size={14} /> Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Contact ── */}
        <section id="contact" className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <div
              className={`transform transition-all duration-1000 ${
                isVisible["contact"] ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                <span className="bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
                  Get In Touch
                </span>
              </h2>

              <div className="text-center mb-12">
                <p className="text-lg text-gray-300 mb-8">
                  Open to database administration roles, data engineering opportunities, and
                  interesting infrastructure projects. Let's talk.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                {contactItems.map((c) => (
                  <div
                    key={c.title}
                    className="text-center p-6 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10"
                  >
                    {c.icon}
                    <h3 className="text-lg font-semibold text-white mb-2">{c.title}</h3>
                    <p className="text-gray-400 text-sm">{c.value}</p>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=inimfonabasi2323@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-200 hover:from-amber-500 hover:to-amber-300 text-gray-900 font-semibold rounded-full transition-all duration-200 transform hover:scale-105 flex items-center gap-2 mx-auto">
                    <Mail size={20} />
                    Let's Talk
                    <ChevronRight size={20} />
                  </button>
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="py-8 text-center text-gray-400 border-t border-white/10">
          <p>&copy; 2025 Inimfon Udofia — Database Administrator</p>
        </footer>
      </div>
    </div>
  );
};

export default Portfolio;