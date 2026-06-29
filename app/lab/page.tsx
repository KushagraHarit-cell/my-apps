"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function LabPage() {
  // Simulated Real-Time Sensor Data
  const [metrics, setMetrics] = useState({
    temp: 93.4,
    pressure: 8.9,
    flow: 28,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => {
        // Subtle drift simulating sensor readings
        const tempDrift = (Math.random() - 0.5) * 0.2;
        const pressureDrift = (Math.random() - 0.5) * 0.15;
        const flowDrift = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;

        return {
          temp: Math.min(94.2, Math.max(92.8, +(prev.temp + tempDrift).toFixed(1))),
          pressure: Math.min(9.5, Math.max(8.2, +(prev.pressure + pressureDrift).toFixed(1))),
          flow: Math.min(32, Math.max(25, prev.flow + flowDrift)),
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const papers = [
    {
      title: "Predictive Roasting Models",
      tag: "Methodology",
      desc: "Utilizing machine learning to anticipate the Maillard reaction trajectory, ensuring reproducible excellence down to the microsecond.",
    },
    {
      title: "Dataset Evolution",
      tag: "Metrics",
      desc: "Our sensory database now exceeds 5M distinct flavor nodes and extraction curves.",
      icon: "science",
    },
  ];

  const communityRecipes = [
    {
      author: "A. Jenkins",
      initials: "AJ",
      id: "#4092-B",
      match: "98% Match",
      title: "Midnight Citrus Hex",
      desc: "A dark roast base heavily modified with sharp yuzu notes and a synthetic cocoa finish. High clarity, low body.",
      tags: ["Yuzu", "Dark Cocoa", "High Acid"],
    },
    {
      author: "M. Rostova",
      initials: "MR",
      id: "#8112-C",
      match: "Trending",
      title: "Velvet Algorithm",
      desc: "Optimized for maximum mouthfeel. Colombian anaerobic base dialed down in acidity, amplifying macadamia and vanilla.",
      tags: ["Macadamia", "Vanilla Bean", "Heavy Body"],
    },
    {
      author: "T. Silva",
      initials: "TS",
      id: "#2291-A",
      title: "Floral Distortion",
      desc: "An experimental light roast profile pushing jasmine and bergamot esters to the absolute sensory limit.",
      tags: ["Jasmine", "Bergamot", "Delicate"],
    },
  ];

  return (
    <main className="pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] min-h-[500px] mb-20 bg-surface-container-low flex items-center justify-center overflow-hidden">
        <Image
          alt="The Alexandria AI Lab Setup"
          className="absolute inset-0 w-full h-full object-cover opacity-90 mix-blend-multiply"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuClq6-ZOeiKC9VExGYAxRoJ7x9BVFzuZQofzQrpZU1oChC5q5dzEoBSYpLQ_Gx0iwJn9p4xCK5RrFQOtMc_ls6VLyT1NQMHjxeqtqrJ0jdb-1QcM-mYkVaoWWRNVsAwYq4xHVDodRcn4XQ9PbOEMWPy2dP-uWJgYGiCYlqd3mIuShXWU0M0vC2OEFEtswGAwa-FbGVqhuPb7BNIUqJbVjDcunJVSh11YvnRXU3nmNUbjjuL06-TeFBMd1YYluFtZPHFOGEsSGu7H6de"
          fill
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6 glass-panel p-8 md:p-10 rounded-xl">
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary mb-6 tracking-tight">
            The Precision Lab
          </h1>
          <p className="font-body text-lg md:text-xl text-on-surface-variant leading-relaxed max-w-2xl mx-auto">
            Where sensory tradition meets algorithmic curation. Explore the data behind every cup and the science driving our flavor architectures.
          </p>
        </div>
      </section>

      {/* Live Brewing Data */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 border-b border-surface-dim pb-4 gap-4">
          <div>
            <h2 className="font-headline text-3xl font-semibold text-on-background">
              Real-Time Extraction Metrics
            </h2>
            <p className="font-body text-on-surface-variant mt-2">
              Active analytical readings from the main espresso array.
            </p>
          </div>
          <div className="flex items-center space-x-2 text-tertiary">
            <span className="material-symbols-outlined text-sm animate-pulse text-tertiary">
              sensors
            </span>
            <span className="font-label text-sm font-semibold tracking-wider uppercase">
              Live Feed
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Temp */}
          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-surface-dim hover:bg-surface transition-colors duration-300">
            <div className="flex justify-between items-start mb-6">
              <span className="font-label text-sm text-on-surface-variant uppercase tracking-wider">
                Thermal Stability
              </span>
              <span className="material-symbols-outlined text-primary">device_thermostat</span>
            </div>
            <div className="font-headline text-4xl font-bold text-primary mb-2">
              {metrics.temp}°<span className="text-2xl text-on-surface-variant">C</span>
            </div>
            <div className="w-full bg-surface-container-high h-1 mt-4 rounded-full overflow-hidden">
              <div
                className="bg-primary h-full rounded-full transition-all duration-500"
                style={{ width: `${(metrics.temp / 100) * 100}%` }}
              ></div>
            </div>
            <p className="font-body text-xs text-on-surface-variant mt-3 text-right">
              Target: 93.5°C
            </p>
          </div>

          {/* Pressure */}
          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-surface-dim hover:bg-surface transition-colors duration-300">
            <div className="flex justify-between items-start mb-6">
              <span className="font-label text-sm text-on-surface-variant uppercase tracking-wider">
                Extraction Pressure
              </span>
              <span className="material-symbols-outlined text-primary">speed</span>
            </div>
            <div className="font-headline text-4xl font-bold text-primary mb-2">
              {metrics.pressure} <span className="text-2xl text-on-surface-variant">Bar</span>
            </div>
            <div className="w-full bg-surface-container-high h-1 mt-4 rounded-full overflow-hidden">
              <div
                className="bg-tertiary h-full rounded-full transition-all duration-500"
                style={{ width: `${(metrics.pressure / 10) * 100}%` }}
              ></div>
            </div>
            <p className="font-body text-xs text-on-surface-variant mt-3 text-right">
              Optimal Profiling
            </p>
          </div>

          {/* Flow rate */}
          <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-surface-dim hover:bg-surface transition-colors duration-300">
            <div className="flex justify-between items-start mb-6">
              <span className="font-label text-sm text-on-surface-variant uppercase tracking-wider">
                Flow Rate Yield
              </span>
              <span className="material-symbols-outlined text-primary">water_drop</span>
            </div>
            <div className="font-headline text-4xl font-bold text-primary mb-2">
              {metrics.flow}
              <span className="text-2xl text-on-surface-variant">g</span> / 30
              <span className="text-2xl text-on-surface-variant">s</span>
            </div>
            <div className="w-full bg-surface-container-high h-1 mt-4 rounded-full flex gap-1">
              <div className="bg-primary h-full flex-1 rounded-l-full"></div>
              <div className="bg-primary h-full flex-1 opacity-50"></div>
              <div
                className="bg-primary h-full flex-1 transition-all duration-500 rounded-r-full"
                style={{ opacity: metrics.flow > 28 ? 0.4 : 0.1 }}
              ></div>
            </div>
            <p className="font-body text-xs text-on-surface-variant mt-3 text-right">
              Ratio: 1:2.1
            </p>
          </div>
        </div>
      </section>

      {/* The Science of AI (Editorial Bento) */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="mb-12">
          <h2 className="font-headline text-3xl font-semibold text-on-background">
            Algorithmic Gastronomy
          </h2>
          <p className="font-body text-on-surface-variant mt-2 max-w-2xl">
            Dive into the scholarly journals documenting our proprietary neural networks designed to decipher and reconstruct complex flavor profiles.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]">
          {/* Large Feature */}
          <article className="md:col-span-2 md:row-span-2 bg-surface-container-low rounded-xl p-6 md:p-8 flex flex-col justify-end relative overflow-hidden group">
            <div className="absolute inset-0 z-0">
              <Image
                alt="Neural Network visualizing flavor compounds"
                className="w-full h-full object-cover mix-blend-multiply opacity-50 group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAV7YB-CHtYL8pjokEKKdL_vBDDyX-UqfWOOW_YmRjYR5ZY3n38yyFhzc350l5S6gHW9Kd3uLb0KE2ISDskTY_xfaFcuw4PrQRyhT7D8laEgwTlmvvMz8-p2ttrwMQN8OoKZzWWwpKgmyZAOh1y9DppL4Iy_H67nSxaHpXI96-HWwwcUoj6X2HUCXkQVJVBBJ7J2g3wqapbXOskq_XlAIpol_J2j-2ReLxE_rkhOAY4in_IYomIjr7gZPOzVbLYFoA7g8SbYfZypiTL"
                fill
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-highest via-surface-container-low/50 to-transparent"></div>
            </div>
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-primary text-on-primary text-xs font-label uppercase tracking-widest rounded-full mb-4">
                Whitepaper
              </span>
              <h3 className="font-headline text-2xl md:text-3xl font-bold text-on-background leading-tight mb-3">
                The Molecular Matrix: Mapping Acidity via Neural Nets
              </h3>
              <p className="font-body text-sm text-on-surface-variant mb-6 line-clamp-3">
                An in-depth look at how Alexandria's core algorithm isolates over 1,200 volatile aromatic compounds to perfectly balance perceived acidity with sweetness in high-altitude Ethiopian beans.
              </p>
              <Link
                className="inline-flex items-center space-x-2 text-primary font-label font-semibold hover:underline decoration-tertiary"
                href="#"
              >
                <span>Read Journal</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </article>

          {/* Smaller Editorial */}
          <article className="md:col-span-2 bg-surface-container-lowest border border-surface-dim rounded-xl p-8 flex flex-col justify-between hover:shadow-sm transition-shadow">
            <div>
              <span className="font-label text-xs text-tertiary font-semibold uppercase tracking-widest mb-2 block">
                {papers[0].tag}
              </span>
              <h3 className="font-headline text-xl font-bold text-on-background mb-2">
                {papers[0].title}
              </h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                {papers[0].desc}
              </p>
            </div>
            <Link
              className="text-primary font-label text-sm font-semibold hover:text-on-primary-fixed-variant flex items-center gap-1 mt-4"
              href="#"
            >
              Explore Method <span className="material-symbols-outlined text-xs">open_in_new</span>
            </Link>
          </article>

          {/* Small Highlight */}
          <article className="bg-primary text-on-primary rounded-xl p-8 flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-3xl mb-4 text-primary-fixed">
                science
              </span>
              <h3 className="font-headline text-lg font-bold mb-2">{papers[1].title}</h3>
              <p className="font-body text-sm text-primary-fixed-dim leading-relaxed">
                {papers[1].desc}
              </p>
            </div>
          </article>

          {/* Small Insight */}
          <article className="bg-surface-dim rounded-xl p-8 flex flex-col justify-center items-center text-center border border-outline-variant/10">
            <span className="material-symbols-outlined text-tertiary text-4xl mb-3">auto_awesome</span>
            <h4 className="font-headline font-semibold text-on-surface">Curator's Note</h4>
            <p className="font-body text-xs text-on-surface-variant mt-2 leading-relaxed">
              "The algorithm doesn't replace the barista; it elevates the bean."
            </p>
          </article>
        </div>
      </section>

      {/* Community Experiments */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12 border-b border-surface-dim pb-4">
          <div>
            <h2 className="font-headline text-3xl font-semibold text-on-background">
              Community Syntheses
            </h2>
            <p className="font-body text-on-surface-variant mt-2">
              Trending flavor architectures engineered by our patrons.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {communityRecipes.map((item, index) => (
            <div
              key={index}
              className="bg-surface-container-lowest p-6 rounded-xl border border-surface-dim shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-headline font-bold text-sm">
                      {item.initials}
                    </div>
                    <div>
                      <h4 className="font-label font-semibold text-on-background text-sm">
                        {item.author}
                      </h4>
                      <span className="text-xs text-on-surface-variant font-body">{item.id}</span>
                    </div>
                  </div>
                  {item.match && (
                    <span className="bg-tertiary/10 text-tertiary px-2 py-1 rounded text-xs font-label font-bold">
                      {item.match}
                    </span>
                  )}
                </div>
                <h3 className="font-headline text-lg font-bold text-primary mb-2">"{item.title}"</h3>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-6">
                {item.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-surface-container text-on-surface text-xs font-label rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button className="px-6 py-3 bg-surface-container-high text-primary font-label font-medium rounded-lg hover:bg-surface-dim transition-colors cursor-pointer">
            View Full Archive
          </button>
        </div>
      </section>
    </main>
  );
}
