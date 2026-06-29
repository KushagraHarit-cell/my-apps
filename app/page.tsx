"use client";

import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Code,
  Layers,
  Sparkles,
  Smartphone,
  Cpu,
  Monitor,
  Mail,
  Zap,
  ArrowRight,
  Calendar,
  ExternalLink,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";

// Custom SVG Brand Icons since Lucide v0.400+ deprecated brand icons
const GithubIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// Navigation Links
const navLinks = [
  { name: "Work", href: "#work" },
  { name: "Services", href: "#services" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "About", href: "#about" },
];

// Budget Selections for Marquee
const trustMarquee = [
  "Modern E-Commerce",
  "Tailwinds & Framer Motion",
  "High-Converting Landing Pages",
  "Cinematic Web Portfolios",
  "Interactive Dashboards",
  "UI/UX Visual Design",
  "React & Next.js Stacks",
];

// Project Case Studies
const projects = [
  {
    id: "veldara",
    name: "Veldara 3D Engine",
    role: "Lead Creative Developer",
    description: "A declarative, reactive library wrapping Three.js for building immersive 3D experiences on Svelte 5 and Next.js.",
    problem: "3D web applications are notoriously hard to optimize, bloating bundle sizes and requiring complex boilerplate. Developers struggle to combine standard HTML layout with WebGL canvas elements smoothly.",
    solution: "Created Veldara's reactive rendering engine that handles shaders, GLSL compiling, and physics bindings through simple, declarative tags. Lowered bundle overhead by 40% using tree-shaking shaders.",
    tech: ["Next.js", "Three.js", "WebGL", "TypeScript", "GLSL"],
    live: "#",
    github: "#",
    // Interactive mock preview layout
    mockupType: "3d",
  },
  {
    id: "aeon",
    name: "Aeon Luxury E-Commerce",
    role: "Frontend Engineer & UI Designer",
    description: "A high-end headless Shopify storefront built for a premium watchmaker, achieving an average 98/100 Lighthouse score.",
    problem: "Standard e-commerce templates feel generic and perform poorly. High-ticket items require immersive, fast visual storytelling to drive conversions.",
    solution: "Designed a dark-mode product narrative page featuring smooth image zooms, an interactive watch customizer, and a headless Shopify checkout integration that reduced steps from 5 to 2.",
    tech: ["Next.js", "Shopify API", "Tailwind CSS", "Framer Motion"],
    live: "#",
    github: "#",
    mockupType: "shop",
  },
  {
    id: "apex",
    name: "Apex AI Dashboard",
    role: "Product Designer & Developer",
    description: "A real-time telemetry and predictive models interface designed for enterprise logistics operations.",
    problem: "Logistics operators were overwhelmed by dense data tables, missing crucial performance drops in automated machinery pipelines.",
    solution: "Synthesized the analytics into a bento-style responsive layout with interactive chart libraries, reducing information density and highlighting key performance metrics with color-coded severity states.",
    tech: ["React", "TypeScript", "Recharts", "Tailwind CSS", "Vercel"],
    live: "#",
    github: "#",
    mockupType: "charts",
  },
];

// Freelance Services
const services = [
  {
    icon: Code,
    title: "Website Development",
    desc: "Full-scale corporate sites and web applications engineered with Next.js. I write precise, modular TypeScript code that is fast, secure, and ready for your team to scale.",
    price: "₹65,000+",
  },
  {
    icon: Sparkles,
    title: "High-Converting Landing Pages",
    desc: "Targeted pages tailored for marketing campaigns. Focused on typographic hierarchy, clean CTA triggers, and cinematic scroll sequences that increase product sales.",
    price: "₹35,000+",
  },
  {
    icon: Smartphone,
    title: "Interactive Portfolio Sites",
    desc: "Custom-branded digital assets for founders, artists, and creators. We combine WebGL backgrounds, noise filters, and magnetic page navigation to tell your story.",
    price: "₹25,000+",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    desc: "Slow sites lose sales. I audit and restructure existing storefronts to fix Core Web Vitals, implement edge-caching strategies, and convert static sites to serverless builds.",
    price: "₹30,000+",
  },
  {
    icon: Layers,
    title: "UI/UX Visual Design",
    desc: "Figma wireframing, component library creation, and interactive high-fidelity prototyping. I design interfaces that represent premium brand identities.",
    price: "₹40,000+",
  },
];

// Category Skills
const skillCategories = [
  {
    title: "Frontend Stack",
    icon: Monitor,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Svelte 5", "HTML5/CSS3"],
  },
  {
    title: "Backend & Systems",
    icon: Cpu,
    skills: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs", "GraphQL", "Edge Functions"],
  },
  {
    title: "Tools & DevOps",
    icon: Layers,
    skills: ["Git & GitHub", "Figma", "Vercel", "Docker", "Shopify API", "EmailJS / Resend"],
  },
];

// Experience Epochs
const experience = [
  {
    year: "2026",
    role: "Freelance Creative Developer",
    company: "Independent Studio",
    desc: "Partnering directly with founders, agency directors, and premium brands across Europe and Asia to build high-end interactive websites and design systems.",
  },
  {
    year: "2025",
    role: "Creative Web Specialist",
    company: "Tech Startups",
    desc: "Built custom headless stores, interactive analytics panels, and component libraries. Integrated real-time WebGL canvas modules using Three.js.",
  },
  {
    year: "2024",
    role: "Frontend Engineer",
    company: "Digital Studio Contract",
    desc: "Developed responsive web interfaces using React and Next.js. Mastered layout optimization, animations, and fluid responsive design principles.",
  },
];

// Client Testimonials
const testimonials = [
  {
    text: "Kushagra transformed our visual identity and frontend code. Our site performance doubled, and conversion rose by 34% within the first month.",
    author: "Sarah Jenkins",
    role: "Founder, Aeon Luxury",
  },
  {
    text: "He works like a product partner, not a contractor. Outstanding design taste and exceptional engineering quality. Highly recommended.",
    author: "Marcus Vance",
    role: "CTO, Apex Logics",
  },
  {
    text: "Kushagra brought our 3D interactive dashboard to life. A rare talent who understands both the art of design and the science of code.",
    author: "David Kim",
    role: "Product Director, Vela AI",
  },
];

export default function Home() {
  const [activeProject, setActiveProject] = useState<string>("veldara");

  // Mouse Parallax Springs
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 100 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (typeof window !== "undefined") {
      const { clientX, clientY } = e;
      mouseX.set(clientX - 150);
      mouseY.set(clientY - 150);
    }
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full select-none overflow-hidden pb-12"
    >
      {/* Ambient Radial Mesh Backgrounds */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Floating purple background circle */}
        <div className="absolute top-[10%] left-[20%] w-[35vw] h-[35vw] rounded-full glow-purple animate-float-1" />
        {/* Floating blue background circle */}
        <div className="absolute top-[40%] right-[15%] w-[40vw] h-[40vw] rounded-full glow-blue animate-float-2" />
        {/* Extra dim glow in center */}
        <div className="absolute top-[75%] left-[30%] w-[35vw] h-[35vw] rounded-full glow-purple animate-float-1" />
        
        {/* Interactive Mouse follow glow */}
        <motion.div
          style={{ x: glowX, y: glowY }}
          className="fixed w-[300px] h-[300px] rounded-full glow-white pointer-events-none z-10 opacity-60"
        />
      </div>

      {/* ========================================================================= */}
      {/* HEADER / NAVIGATION                                                       */}
      {/* ========================================================================= */}
      <header className="fixed top-6 left-0 right-0 z-50 px-4 max-w-5xl mx-auto flex items-center justify-between">
        <div className="backdrop-blur-md bg-black/40 border border-white/5 rounded-full px-5 py-2 flex items-center gap-6 w-full justify-between shadow-[0_8px_30px_rgb(0,0,0,0.4)]">
          {/* Logo */}
          <a href="#" className="font-sans font-extrabold text-sm tracking-tighter text-white hover:text-purple-400 transition-colors flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse"></span>
            <span>KUSHAGRA HARIT</span>
          </a>

          {/* Links */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-semibold text-zinc-400 uppercase tracking-widest hover:text-white transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Availability Status Badge */}
          <div className="flex items-center gap-4">
            <span className="text-[10px] md:text-xs font-medium bg-purple-500/10 border border-purple-500/20 text-purple-300 rounded-full px-3 py-1 flex items-center gap-1.5 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-ping"></span>
              <span>Available for Hire</span>
            </span>
            <a
              href="#contact"
              className="bg-white text-black text-xs font-bold rounded-full px-4 py-1.5 hover:bg-zinc-200 transition-colors hidden sm:block whitespace-nowrap"
            >
              Let's Talk
            </a>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* HERO SECTION                                                              */}
      {/* ========================================================================= */}
      <section id="hero" className="relative pt-44 pb-20 px-6 max-w-5xl mx-auto z-10 flex flex-col justify-center min-h-[90vh]">
        {/* Luxury availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <span className="text-xs uppercase font-bold tracking-widest text-purple-400/80 bg-purple-500/5 border border-purple-500/10 rounded-full px-4 py-1.5">
            ● Available for Freelance Work
          </span>
        </motion.div>

        {/* Huge Premium Typography */}
        <div className="relative">
          <motion.h1
            initial={{ opacity: 0, filter: "blur(12px)", y: 30 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-7xl md:text-8xl lg:text-[7.5rem] font-sans font-black tracking-tighter leading-[0.8] text-white flex flex-col"
          >
            <span>KUSHAGRA</span>
            <span className="text-zinc-500 select-all selection:bg-purple-500/20 selection:text-white">HARIT</span>
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-8 text-xl md:text-2xl text-zinc-400 max-w-2xl font-light leading-relaxed tracking-wide"
        >
          Building modern websites, premium web experiences and high-converting digital products.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="bg-white text-black font-semibold rounded-xl px-7 py-3.5 text-sm flex items-center gap-2 hover:bg-zinc-200 transition-colors shadow-lg hover:scale-105 active:scale-95 transition-transform"
          >
            <span>View Work</span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="bg-white/5 border border-white/10 text-white font-semibold rounded-xl px-7 py-3.5 text-sm flex items-center gap-2 hover:bg-white/10 transition-colors hover:scale-105 active:scale-95 transition-transform"
          >
            <span>Contact Me</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: TRUST / MARQUEE                                                */}
      {/* ========================================================================= */}
      <section className="border-y border-white/5 bg-white/[0.01] py-8 z-10 relative overflow-hidden select-none">
        <div className="flex whitespace-nowrap overflow-hidden">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 25,
            }}
            className="flex items-center gap-16 text-zinc-500 text-xs font-bold uppercase tracking-[0.25em] pr-16"
          >
            {/* Double mapping to ensure smooth infinite wrap */}
            {trustMarquee.map((item, i) => (
              <span key={`mq1-${i}`} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-500"></span>
                <span>{item}</span>
              </span>
            ))}
            {trustMarquee.map((item, i) => (
              <span key={`mq2-${i}`} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-500"></span>
                <span>{item}</span>
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: FEATURED PROJECTS                                              */}
      {/* ========================================================================= */}
      <section id="work" className="py-24 px-6 max-w-5xl mx-auto z-10 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-purple-400">Featured Work</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mt-2 text-white">CASE STUDIES</h2>
          </div>
          <p className="text-zinc-400 max-w-sm text-sm mt-4 md:mt-0 font-light leading-relaxed">
            Real products built to solve core business problems, optimizing load times, conversions, and animations.
          </p>
        </div>

        {/* Dynamic Project Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Project Tabs List */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {projects.map((proj) => {
              const isActive = activeProject === proj.id;
              return (
                <button
                  key={proj.id}
                  onClick={() => setActiveProject(proj.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden group ${
                    isActive
                      ? "bento-card bg-white/[0.03] border-purple-500/40"
                      : "border-transparent bg-transparent hover:bg-white/[0.01]"
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">
                    {proj.role}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1 flex items-center justify-between">
                    <span>{proj.name}</span>
                    <ChevronRight className={`h-4 w-4 transition-transform duration-300 ${
                      isActive ? "translate-x-1 text-purple-400" : "text-zinc-600 group-hover:text-zinc-400"
                    }`} />
                  </h3>
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-purple-500"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Project Details Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {projects.map((proj) => {
                if (proj.id !== activeProject) return null;
                return (
                  <motion.div
                    key={proj.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="p-6 md:p-8 rounded-3xl bento-card flex flex-col gap-6"
                  >
                    {/* Live & Github Links */}
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                        Case Study Detail
                      </span>
                      <div className="flex gap-4">
                        <a
                          href={proj.github}
                          className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
                        >
                          <GithubIcon className="h-4 w-4" />
                          <span>Codebase</span>
                        </a>
                        <a
                          href={proj.live}
                          className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>Live Demo</span>
                        </a>
                      </div>
                    </div>

                    {/* Interactive CSS Mockup Preview (Visual Center of Case Study) */}
                    <div className="w-full aspect-[16/9] rounded-2xl border border-white/5 bg-zinc-950 overflow-hidden relative group shadow-inner">
                      <div className="absolute inset-x-0 top-0 h-7 bg-zinc-900 border-b border-white/5 px-4 flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/60"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500/60"></span>
                        <span className="text-[10px] text-zinc-600 font-mono ml-4">{`https://kushagra.harit/${proj.id}`}</span>
                      </div>

                      {/* Mockup Screens */}
                      <div className="pt-7 h-full w-full flex items-center justify-center bg-black/60 relative overflow-hidden">
                        {/* 1. Veldara 3D Rotating Mock */}
                        {proj.mockupType === "3d" && (
                          <div className="relative w-full h-full flex items-center justify-center p-4">
                            <div className="text-center max-w-xs space-y-3 z-10">
                              <span className="text-[10px] text-purple-400 font-mono uppercase bg-purple-950/40 border border-purple-500/20 px-2 py-0.5 rounded">
                                WebGL Active
                              </span>
                              <h4 className="text-xl font-bold tracking-tight text-white">Veldara Canvas</h4>
                              <p className="text-xs text-zinc-500">Rotate and drag to morph 3D topologies.</p>
                            </div>
                            {/* Rotating decorative CSS shape */}
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                              className="absolute w-44 h-44 rounded-[2.5rem] border border-purple-500/20 bg-gradient-to-tr from-purple-500/10 to-blue-500/10 blur-[2px] shadow-[0_0_50px_rgba(168,85,247,0.15)] flex items-center justify-center"
                            >
                              <motion.div
                                animate={{ scale: [1, 1.15, 1], rotate: -360 }}
                                transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
                                className="w-28 h-28 rounded-full border border-blue-500/25 bg-white/[0.01]"
                              />
                            </motion.div>
                          </div>
                        )}

                        {/* 2. Shopify Custom Shop Mock */}
                        {proj.mockupType === "shop" && (
                          <div className="w-full h-full flex flex-col justify-between p-6">
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] font-bold text-zinc-400">CHRONO CRRAFT</span>
                              <span className="text-[10px] text-zinc-400 border border-white/10 px-2 py-0.5 rounded-full">Cart (0)</span>
                            </div>
                            <div className="flex gap-4 items-center">
                              <div className="w-20 h-20 rounded-xl bg-gradient-to-b from-zinc-800 to-zinc-900 border border-white/5 shadow-lg flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
                                <div className="absolute inset-2 rounded-full border border-zinc-700 flex items-center justify-center">
                                  <div className="w-0.5 h-6 bg-zinc-400 origin-bottom -rotate-45"></div>
                                </div>
                              </div>
                              <div className="space-y-1">
                                <h4 className="text-sm font-semibold">Chrono Model 10</h4>
                                <p className="text-xs text-zinc-500">₹1,85,000</p>
                                <button className="text-[10px] font-bold bg-white text-black px-3 py-1 rounded-full hover:bg-zinc-200 transition-colors">
                                  Reserve Unit
                                </button>
                              </div>
                            </div>
                            <div className="h-1 bg-white/5 w-full rounded-full overflow-hidden">
                              <div className="h-full bg-purple-500 w-1/3"></div>
                            </div>
                          </div>
                        )}

                        {/* 3. Metrics Charts Mock */}
                        {proj.mockupType === "charts" && (
                          <div className="w-full h-full p-6 flex flex-col justify-between">
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] font-bold text-zinc-500">METRICS PREVIEW</span>
                              <span className="text-[9px] text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded flex items-center gap-1">
                                <TrendingUp className="h-3 w-3" />
                                <span>+24.8%</span>
                              </span>
                            </div>
                            <div className="flex gap-2 items-end h-28">
                              {[30, 45, 60, 35, 70, 85, 90, 65, 80, 95].map((h, i) => (
                                <motion.div
                                  key={i}
                                  initial={{ height: 0 }}
                                  animate={{ height: `${h}%` }}
                                  transition={{ delay: i * 0.05, duration: 0.6 }}
                                  className={`w-full rounded-t-sm ${
                                    i === 9 ? "bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.4)]" : "bg-zinc-800"
                                  }`}
                                />
                              ))}
                            </div>
                            <div className="flex justify-between text-[9px] text-zinc-600 font-mono">
                              <span>01:00</span>
                              <span>02:00</span>
                              <span>03:00</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Problem & Solution Breakdown */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                      <div>
                        <h4 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-red-400"></span>
                          <span>The Problem</span>
                        </h4>
                        <p className="text-sm text-zinc-300 mt-2 font-light leading-relaxed">
                          {proj.problem}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-green-400"></span>
                          <span>The Solution</span>
                        </h4>
                        <p className="text-sm text-zinc-300 mt-2 font-light leading-relaxed">
                          {proj.solution}
                        </p>
                      </div>
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                      {proj.tech.map((t) => (
                        <span
                          key={t}
                          className="bg-white/5 border border-white/10 text-zinc-300 text-xs font-semibold px-3 py-1 rounded-full"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: SERVICES                                                       */}
      {/* ========================================================================= */}
      <section id="services" className="py-24 px-6 max-w-5xl mx-auto z-10 relative">
        <div className="text-center mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-purple-400">What I Offer</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mt-2 text-white">SERVICES</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((serv, index) => {
            const Icon = serv.icon;
            return (
              <motion.div
                key={serv.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 rounded-3xl bento-card flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="h-12 w-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{serv.title}</h3>
                  <p className="text-sm text-zinc-400 font-light leading-relaxed">
                    {serv.desc}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Starts At</span>
                  <span className="text-md font-bold text-purple-300">{serv.price}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: SKILLS                                                         */}
      {/* ========================================================================= */}
      <section id="skills" className="py-24 px-6 max-w-5xl mx-auto z-10 relative">
        <div className="text-center mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-purple-400">Competencies</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mt-2 text-white">SKILLS & TOOLS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="p-6 rounded-3xl bento-card"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                  <Icon className="h-5 w-5 text-purple-400" />
                  <h3 className="text-lg font-bold text-white">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-white/5 border border-white/10 text-zinc-300 text-xs font-semibold px-3.5 py-1.5 rounded-full hover:border-purple-500/50 hover:bg-purple-500/5 transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 6: EXPERIENCE TIMELINE                                            */}
      {/* ========================================================================= */}
      <section id="experience" className="py-24 px-6 max-w-3xl mx-auto z-10 relative">
        <div className="text-center mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-purple-400">Epochs</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mt-2 text-white">EXPERIENCE</h2>
        </div>

        <div className="relative border-l border-white/15 pl-6 ml-4 space-y-12">
          {experience.map((exp, index) => (
            <motion.div
              key={exp.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              {/* Timeline indicator circle */}
              <div className="absolute -left-[31px] top-1 h-4.5 w-4.5 rounded-full bg-black border border-purple-500 flex items-center justify-center">
                <div className="h-1.5 w-1.5 rounded-full bg-purple-400"></div>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-purple-400 font-mono">{exp.year}</span>
                  <span className="text-zinc-600 text-xs">•</span>
                  <span className="text-zinc-300 text-xs uppercase tracking-widest font-semibold">{exp.company}</span>
                </div>
                <h3 className="text-xl font-bold text-white mt-1">{exp.role}</h3>
                <p className="text-sm text-zinc-400 font-light leading-relaxed mt-2 max-w-xl">
                  {exp.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 7: ABOUT                                                          */}
      {/* ========================================================================= */}
      <section id="about" className="py-24 px-6 max-w-5xl mx-auto z-10 relative">
        <div className="p-8 md:p-12 rounded-3xl bento-card grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-6">
            <span className="text-xs uppercase font-bold tracking-widest text-purple-400">My Mission</span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
              I bridge design and engineering to build digital assets that yield real commercial value.
            </h2>
            <div className="space-y-4 text-zinc-400 font-light leading-relaxed text-sm md:text-base">
              <p>
                I partner with ambitious startups, luxury brands, and product teams to translate complex systems into clean, visual, high-performing websites. I treat code as a design medium and design as a codebase blueprint.
              </p>
              <p>
                Whether it's configuring edge integrations on Vercel, modeling custom WebGL canvases, or building smooth animation pipelines using Framer Motion, my goal is always focused on performance, aesthetics, and business metrics.
              </p>
            </div>
            <div className="flex gap-4 pt-4">
              <div className="text-center px-4 py-2 border-r border-white/10">
                <div className="text-2xl font-bold text-white">20+</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mt-1">Sites Shipped</div>
              </div>
              <div className="text-center px-4 py-2 border-r border-white/10">
                <div className="text-2xl font-bold text-white">99%</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mt-1">Performance Avg</div>
              </div>
              <div className="text-center px-4 py-2">
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mt-1">Client Satisfaction</div>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 bg-white/[0.01] border border-white/5 rounded-2xl p-6 text-center space-y-4">
            <div className="h-16 w-16 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mx-auto">
              <Code className="h-8 w-8" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-white">Kushagra Harit</h4>
              <p className="text-xs text-purple-300 font-semibold">Product Developer</p>
              <p className="text-xs text-zinc-500">Based in India, working globally</p>
            </div>
            <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
              Accepting remote projects, consulting engagements, and corporate design system builds.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 8: TESTIMONIALS                                                   */}
      {/* ========================================================================= */}
      <section className="py-24 px-6 max-w-5xl mx-auto z-10 relative">
        <div className="text-center mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-purple-400">Audits</span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mt-2 text-white">TESTIMONIALS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, index) => (
            <motion.div
              key={test.author}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-6 rounded-3xl bento-card flex flex-col justify-between"
            >
              <p className="text-sm text-zinc-300 font-light leading-relaxed italic">
                "{test.text}"
              </p>
              <div className="mt-6 pt-4 border-t border-white/5">
                <h4 className="text-sm font-semibold text-white">{test.author}</h4>
                <p className="text-xs text-zinc-500">{test.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 9: CONTACT                                                        */}
      {/* ========================================================================= */}
      <section id="contact" className="py-24 px-6 max-w-5xl mx-auto z-10 relative border-t border-white/5">
        <div className="text-center mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-purple-400">Collaboration</span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mt-2 text-white">
            LET'S BUILD SOMETHING GREAT
          </h2>
          <p className="text-zinc-400 font-light leading-relaxed text-sm md:text-base mt-4 max-w-md mx-auto">
            Have a project in mind or need assistance with digital design? Submit details below to schedule an onboarding call.
          </p>
        </div>

        {/* Contact Form Element */}
        <ContactForm />
      </section>

      {/* ========================================================================= */}
      {/* SECTION 10: FOOTER                                                        */}
      {/* ========================================================================= */}
      <footer className="relative pt-20 pb-8 px-6 max-w-5xl mx-auto border-t border-white/5 z-10">
        <div className="absolute inset-x-0 bottom-16 select-none pointer-events-none opacity-[0.02] flex items-center justify-center overflow-hidden">
          <h2 className="text-[12rem] md:text-[22rem] font-sans font-black tracking-tighter text-white">
            KUSHAGRA
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end relative z-10">
          <div className="space-y-4">
            <h3 className="font-sans font-extrabold text-lg tracking-tighter text-white">
              KUSHAGRA HARIT
            </h3>
            <p className="text-xs text-zinc-500 font-light max-w-xs leading-relaxed">
              Designed and engineered independently using Next.js App Router, Tailwind CSS, and Framer Motion. © {new Date().getFullYear()} All Rights Reserved.
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-4">
            {/* Social Icons row */}
            <div className="flex gap-6">
              <a
                href="https://github.com"
                className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300"
                aria-label="GitHub"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <a
                href="mailto:kushagraharit@gmail.com"
                className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/20 transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>

            <div className="text-xs text-zinc-500">
              Designed for luxury speed and conversion.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
