"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import FadingVideo from "@/components/FadingVideo";
import BlurText from "@/components/BlurText";
import {
  ArrowUpRight,
  Play,
  ClockIcon,
  GlobeIcon,
  ImageIcon,
  MovieIcon,
  LightbulbIcon,
} from "@/components/Icons";

// Shared motion animation configuration for the Hero section
const heroMotionVariants: Variants = {
  hidden: { filter: "blur(10px)", opacity: 0, y: 20 },
  visible: (delay: number) => ({
    filter: "blur(0px)",
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
      delay: delay,
    },
  }),
};

// Section 2 scroll entry animation settings
const sectionHeaderVariants: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

const cardsContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.215, 0.61, 0.355, 1], // easeOutCubic
    },
  },
};

export default function Home() {
  return (
    <main className="bg-black text-white w-full overflow-x-hidden min-h-screen">
      {/* ========================================================================= */}
      {/* SECTION 1: HERO                                                           */}
      {/* ========================================================================= */}
      <section className="relative h-screen w-full overflow-hidden bg-black flex flex-col justify-between">
        {/* Background Atmospheric Looping Video */}
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260619_191346_9d19d66e-86a4-47f7-8dc6-712c1788c3b2.mp4"
          className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0 select-none pointer-events-none"
          style={{ width: "120%", height: "120%" }}
        />

        {/* Cinematic Backdrop Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/70 z-1 pointer-events-none" />

        {/* Content Container */}
        <div className="relative z-10 flex flex-col h-full justify-between">
          {/* Navbar */}
          <nav className="fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-8 lg:px-16 w-full">
            {/* Logo */}
            <a href="#" className="flex items-center justify-center h-12 w-12 rounded-full liquid-glass text-white hover:bg-white/5 transition-colors duration-300">
              <span className="font-heading italic text-2xl leading-none mt-1">a</span>
            </a>

            {/* Navigation Menu (Hidden on Mobile) */}
            <div className="hidden md:flex items-center liquid-glass rounded-full px-1.5 py-1.5 gap-1.5">
              {["Work", "Studio", "Services", "Journal", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors duration-300"
                >
                  {link}
                </a>
              ))}
              <button className="bg-white text-black rounded-full px-4 py-2 text-sm font-medium font-body flex items-center gap-1 hover:bg-white/90 transition-all duration-300 shadow-[0_4px_12px_rgba(255,255,255,0.15)]">
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            {/* Symmetry Spacer */}
            <div className="h-12 w-12" />
          </nav>

          {/* Main Hero Content */}
          <div className="flex-grow flex flex-col items-center justify-center pt-28 px-4 text-center max-w-5xl mx-auto">
            {/* Badge */}
            <motion.div
              initial="hidden"
              animate="visible"
              custom={0.4}
              variants={heroMotionVariants}
              className="liquid-glass rounded-full px-3.5 py-1.5 flex items-center gap-2 text-xs md:text-sm font-body font-light text-white/90"
            >
              <span className="bg-white text-black text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full leading-none">
                New
              </span>
              <span className="tracking-wide">Booking Q3 2026 engagements — limited capacity</span>
            </motion.div>

            {/* Staggered BlurText Heading */}
            <div className="mt-6 max-w-4xl px-2">
              <BlurText
                text="Crafted Digital Experiences Built to Outlast Trends"
                className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.85] tracking-[-3px] md:tracking-[-4px]"
              />
            </div>

            {/* Subtext */}
            <motion.p
              initial="hidden"
              animate="visible"
              custom={0.8}
              variants={heroMotionVariants}
              className="text-sm md:text-base text-white/80 max-w-2xl font-body font-light leading-relaxed mt-5 px-4"
            >
              We are a small studio of designers and engineers shaping brand-defining websites for ambitious companies. Precise typography, cinematic motion, and code you can be proud of.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial="hidden"
              animate="visible"
              custom={1.1}
              variants={heroMotionVariants}
              className="mt-7 flex items-center justify-center gap-6"
            >
              <button className="liquid-glass-strong rounded-full px-5 py-2.5 flex items-center gap-1.5 text-sm font-medium hover:bg-white/5 hover:scale-105 active:scale-95 transition-all duration-300">
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button className="flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white hover:scale-105 active:scale-95 transition-all duration-300 group">
                <Play className="h-4 w-4 fill-white/80 group-hover:fill-white transition-colors" />
                <span>Watch Showreel</span>
              </button>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
              initial="hidden"
              animate="visible"
              custom={1.3}
              variants={heroMotionVariants}
              className="mt-9 flex flex-wrap justify-center gap-4 w-full"
            >
              {/* Card 1 */}
              <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] text-left flex flex-col justify-between group hover:scale-[1.03] transition-transform duration-300">
                <div className="text-white/80">
                  <ClockIcon className="h-6 w-6 stroke-[1.5]" />
                </div>
                <div>
                  <div className="text-4xl font-heading italic tracking-[-1px] leading-none mt-4 text-white">6 Weeks</div>
                  <div className="text-[10px] md:text-xs text-white/60 font-body font-light mt-1.5 uppercase tracking-wider leading-snug">Average End-to-End Launch Time</div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] text-left flex flex-col justify-between group hover:scale-[1.03] transition-transform duration-300">
                <div className="text-white/80">
                  <GlobeIcon className="h-6 w-6 stroke-[1.5]" />
                </div>
                <div>
                  <div className="text-4xl font-heading italic tracking-[-1px] leading-none mt-4 text-white">140+</div>
                  <div className="text-[10px] md:text-xs text-white/60 font-body font-light mt-1.5 uppercase tracking-wider leading-snug">Brands Shipped Across Four Continents</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Trust Bar */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={1.4}
            variants={heroMotionVariants}
            className="flex flex-col items-center gap-4 pb-8 mt-auto w-full z-10 px-4"
          >
            <div className="liquid-glass rounded-full px-4 py-1.5 text-[11px] md:text-xs text-white/70 font-body tracking-wide select-none">
              Trusted by founders, operators, and creative directors worldwide
            </div>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
              {["Aeon", "Vela", "Apex", "Orbit", "Zeno"].map((logo) => (
                <span
                  key={logo}
                  className="font-heading italic text-2xl md:text-3xl tracking-tight text-white/40 hover:text-white/95 cursor-default transition-colors duration-300"
                >
                  {logo}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: CAPABILITIES                                                   */}
      {/* ========================================================================= */}
      <section className="relative min-h-screen w-full overflow-hidden bg-black">
        {/* Background Looping Video */}
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_093722_ccfc7ebf-182f-419f-8a62-2dc02db7dd9d.mp4"
          className="absolute inset-0 w-full h-full object-cover z-0 select-none pointer-events-none"
        />

        {/* Ambient Overlay for capabilities section */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/40 to-black z-1 pointer-events-none" />

        {/* Content Container */}
        <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-16 flex flex-col justify-between min-h-screen">
          {/* Section Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionHeaderVariants}
            className="mb-auto max-w-4xl"
          >
            <div className="text-xs md:text-sm font-body text-white/60 uppercase tracking-widest mb-4">
              // Capabilities
            </div>
            <h2 className="font-heading italic text-6xl md:text-7xl lg:text-[6rem] leading-[0.85] tracking-[-3px] text-white">
              Studio craft,<br />end to end
            </h2>
          </motion.div>

          {/* Cards Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={cardsContainerVariants}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Card 1: Design */}
            <motion.div
              variants={cardVariants}
              className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col justify-between group hover:scale-[1.02] hover:bg-white/[0.02] transition-all duration-300"
            >
              {/* Card Header (Icon & Tags) */}
              <div className="flex justify-between items-start w-full">
                <div className="liquid-glass h-11 w-11 rounded-[0.75rem] flex items-center justify-center text-white">
                  <ImageIcon className="h-5 w-5" />
                </div>
                <div className="flex flex-wrap gap-1.5 justify-end max-w-[70%]">
                  {["Brand Systems", "Art Direction", "Visual Identity", "Motion"].map((tag) => (
                    <span
                      key={tag}
                      className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Bottom Content */}
              <div className="mt-8">
                <h3 className="font-heading italic text-3xl md:text-4xl tracking-[-1px] leading-none text-white">
                  Design
                </h3>
                <p className="text-sm text-white/70 font-body font-light leading-relaxed max-w-[32ch] mt-3">
                  We shape identities and interfaces that feel unmistakably yours — typographic systems, component libraries, and art-directed pages that scale without losing soul.
                </p>
              </div>
            </motion.div>

            {/* Card 2: Engineering */}
            <motion.div
              variants={cardVariants}
              className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col justify-between group hover:scale-[1.02] hover:bg-white/[0.02] transition-all duration-300"
            >
              {/* Card Header (Icon & Tags) */}
              <div className="flex justify-between items-start w-full">
                <div className="liquid-glass h-11 w-11 rounded-[0.75rem] flex items-center justify-center text-white">
                  <MovieIcon className="h-5 w-5" />
                </div>
                <div className="flex flex-wrap gap-1.5 justify-end max-w-[70%]">
                  {["React", "Next.js", "Headless CMS", "Edge-Ready"].map((tag) => (
                    <span
                      key={tag}
                      className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Bottom Content */}
              <div className="mt-8">
                <h3 className="font-heading italic text-3xl md:text-4xl tracking-[-1px] leading-none text-white">
                  Engineering
                </h3>
                <p className="text-sm text-white/70 font-body font-light leading-relaxed max-w-[32ch] mt-3">
                  Production-grade front-ends built on modern stacks. Performant, accessible, and instrumented — with code your team will enjoy extending long after launch.
                </p>
              </div>
            </motion.div>

            {/* Card 3: Growth */}
            <motion.div
              variants={cardVariants}
              className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col justify-between group hover:scale-[1.02] hover:bg-white/[0.02] transition-all duration-300"
            >
              {/* Card Header (Icon & Tags) */}
              <div className="flex justify-between items-start w-full">
                <div className="liquid-glass h-11 w-11 rounded-[0.75rem] flex items-center justify-center text-white">
                  <LightbulbIcon className="h-5 w-5" />
                </div>
                <div className="flex flex-wrap gap-1.5 justify-end max-w-[70%]">
                  {["SEO", "Analytics", "A/B Testing", "Retention"].map((tag) => (
                    <span
                      key={tag}
                      className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Bottom Content */}
              <div className="mt-8">
                <h3 className="font-heading italic text-3xl md:text-4xl tracking-[-1px] leading-none text-white">
                  Growth
                </h3>
                <p className="text-sm text-white/70 font-body font-light leading-relaxed max-w-[32ch] mt-3">
                  Launch is the starting line. We partner with your team on conversion, content, and iteration loops that turn a beautiful site into a compounding asset.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
