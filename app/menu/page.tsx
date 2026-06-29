"use client";

import { useState } from "react";
import Link from "next/link";

interface MenuItem {
  title: string;
  price: string;
  description: string;
  image?: string;
  efficacy?: string;
  profile: string;
}

export default function MenuPage() {
  const [query, setQuery] = useState("");
  const [synthesisResult, setSynthesisResult] = useState<{
    state: string;
    temperature: string;
    pressure: string;
    compounds: string[];
    recommendedProduct: string;
  } | null>(null);
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  const labCreations: MenuItem[] = [
    {
      title: "The Neural Network",
      price: "$8.50",
      description: "A complex extraction combining single-origin Ethiopian Yirgacheffe with precise micro-doses of lion's mane and raw cacao. Engineered for sustained beta-wave stimulation without the crash.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuClq6-ZOeiKC9VExGYAxRoJ7x9BVFzuZQofzQrpZU1oChC5q5dzEoBSYpLQ_Gx0iwJn9p4xCK5RrFQOtMc_ls6VLyT1NQMHjxeqtqrJ0jdb-1QcM-mYkVaoWWRNVsAwYq4xHVDodRcn4XQ9PbOEMWPy2dP-uWJgYGiCYlqd3mIuShXWU0M0vC2OEFEtswGAwa-FbGVqhuPb7BNIUqJbVjDcunJVSh11YvnRXU3nmNUbjjuL06-TeFBMd1YYluFtZPHFOGEsSGu7H6de",
      efficacy: "High Efficacy",
      profile: "neural_network",
    },
    {
      title: "Clarity Protocol",
      price: "$7.00",
      description: "Sencha green tea distilled through a slow-drip siphon process, infused with elderflower and a subtle hint of peppermint. Designed to lower cortisol while maintaining acute awareness.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-qekFmtNepeEu9Y84-4vKmyAXA0aMAImmO05x037rejxMtXp29b0vwp83Ta_77hVDOVcusKtcbBIBt_zoJM7oVEUcRyQZ915qD7eRPv_23H4Drz_ehj2hcDGfCvto2G-xHjqT143rvypwfJAT4fGxXxxK5HfJnsFNLdCcJbHtORW95gBz5A6wmcjKWdBW8z1LbISIW8bMEwkBmAZVVGjSv1oIeAanPxWlyKZWtiKa9A0LDUI_oWCA3Faty4IZ2EUEFlicst4Gmz33",
      profile: "clarity_protocol",
    },
  ];

  const traditionalExtracts = [
    {
      title: "Double Shot",
      price: "$4.00",
      description: "Pure, unadulterated extraction. Heritage blend.",
    },
    {
      title: "Cortado",
      price: "$4.50",
      description: "Equal parts espresso and steamed micro-foam.",
    },
    {
      title: "Americano",
      price: "$4.00",
      description: "Espresso attenuated with precise temperature water.",
    },
  ];

  const handleSynthesize = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSynthesizing(true);
    setSynthesisResult(null);

    setTimeout(() => {
      // Create a deterministic response based on the search query
      const q = query.toLowerCase();
      let state = query;
      let temp = "93.4°C";
      let pressure = "9.2 Bar";
      let compounds = ["L-Theanine", "Maca Root Extract"];
      let recommendedProduct = "The Neural Network";

      if (q.includes("focus") || q.includes("study") || q.includes("work")) {
        state = "Hyper-Focus Mode";
        temp = "93.8°C";
        pressure = "9.4 Bar";
        compounds = ["Lion's Mane", "Raw Cacao Esters", "Caffeine (150mg)"];
        recommendedProduct = "The Neural Network";
      } else if (q.includes("calm") || q.includes("relax") || q.includes("sleep") || q.includes("anxious")) {
        state = "Restorative Neuro-Calm";
        temp = "88.5°C";
        pressure = "6.5 Bar";
        compounds = ["L-Theanine", "Ashwagandha", "Chamomile Distillate"];
        recommendedProduct = "Clarity Protocol";
      } else if (q.includes("creative") || q.includes("art") || q.includes("write")) {
        state = "Creative Synaptic Synthesis";
        temp = "91.2°C";
        pressure = "8.8 Bar";
        compounds = ["Ginkgo Biloba", "Cordyceps", "Elderflower Infusion"];
        recommendedProduct = "The Neural Network";
      }

      setSynthesisResult({
        state,
        temperature: temp,
        pressure,
        compounds,
        recommendedProduct,
      });
      setIsSynthesizing(false);
    }, 1500);
  };

  return (
    <main className="flex-grow max-w-7xl mx-auto w-full px-6 sm:px-8 py-12 flex flex-col gap-24 pt-32">
      {/* AI Recommendation Header */}
      <header className="flex flex-col items-center text-center gap-6 max-w-2xl mx-auto">
        <h1 className="font-headline text-4xl md:text-6xl text-primary font-bold tracking-tight">
          Curation Engine
        </h1>
        <p className="font-body text-on-surface-variant text-base md:text-lg">
          Enter your current cognitive state to receive a meticulously calibrated dosage of caffeine, botanical nootropics, and flavor chemistry tailored to your objective.
        </p>

        <form
          onSubmit={handleSynthesize}
          className="w-full mt-6 bg-surface-container-lowest ghost-border rounded-xl p-2 flex items-center shadow-sm"
        >
          <span className="material-symbols-outlined text-outline pl-4">psychology</span>
          <input
            className="w-full bg-transparent border-none focus:outline-none focus:ring-0 font-body text-on-surface placeholder:text-outline ml-2 text-sm md:text-base"
            placeholder="e.g., Deep focus, creative synthesis, restorative calm..."
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            disabled={isSynthesizing}
            className="bg-primary text-on-primary rounded-lg px-6 py-3 font-label font-medium hover:bg-primary-container transition-colors disabled:opacity-50 cursor-pointer whitespace-nowrap"
          >
            {isSynthesizing ? "Calibrating..." : "Synthesize"}
          </button>
        </form>
      </header>

      {/* Synthesis Display Section */}
      {synthesisResult && (
        <section className="bg-primary/5 rounded-3xl p-6 md:p-10 max-w-3xl mx-auto w-full border border-primary/20 animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-primary text-3xl animate-pulse">
              insights
            </span>
            <h2 className="font-headline text-2xl font-bold text-primary">
              AI Calibration Complete
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <span className="font-label text-xs uppercase tracking-widest text-tertiary font-bold">
                  Detected Target State
                </span>
                <p className="font-headline text-xl font-bold text-on-surface mt-1">
                  {synthesisResult.state}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
                    Extraction Temp
                  </span>
                  <p className="font-body text-base font-semibold text-primary mt-1">
                    {synthesisResult.temperature}
                  </p>
                </div>
                <div>
                  <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant">
                    Pressure Profile
                  </span>
                  <p className="font-body text-base font-semibold text-primary mt-1">
                    {synthesisResult.pressure}
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <span className="font-label text-xs uppercase tracking-widest text-tertiary font-bold">
                  Bio-Active Compounds Infused
                </span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {synthesisResult.compounds.map((c, idx) => (
                    <span
                      key={idx}
                      className="bg-surface-container text-on-surface font-label text-xs font-semibold px-3 py-1.5 rounded-full"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-2">
                <Link
                  href={`/customizer?profile=${
                    synthesisResult.recommendedProduct === "The Neural Network"
                      ? "neural_network"
                      : "clarity_protocol"
                  }`}
                  className="bg-primary text-on-primary px-6 py-2.5 rounded-sm font-label font-bold text-sm hover:bg-primary-container transition-all flex items-center justify-center gap-2 w-full text-center"
                >
                  Configure Base: {synthesisResult.recommendedProduct}
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* AI Lab Creations (Featured) */}
      <section className="flex flex-col gap-12">
        <div className="flex items-end justify-between border-b border-surface-container-low pb-4 ghost-border">
          <div>
            <span className="font-label text-tertiary tracking-widest uppercase text-sm font-bold">
              Volume I
            </span>
            <h2 className="font-headline text-2xl md:text-3xl text-primary font-semibold mt-2">
              AI Lab Creations
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {labCreations.map((item, index) => (
            <article
              key={index}
              className="bg-surface-container-lowest rounded-xl p-6 md:p-8 flex flex-col gap-6 ghost-border relative overflow-hidden group shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {item.efficacy && (
                <div className="absolute top-0 right-0 p-4 z-10">
                  <span className="bg-tertiary-container/30 text-tertiary px-3 py-1 rounded-full font-label text-xs font-bold tracking-wide">
                    {item.efficacy}
                  </span>
                </div>
              )}
              {item.image && (
                <div className="w-full h-48 bg-surface-container-low rounded-lg overflow-hidden relative">
                  <img
                    alt={item.title}
                    className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-700"
                    src={item.image}
                  />
                </div>
              )}
              <div className="flex-grow">
                <h3 className="font-headline text-xl md:text-2xl text-primary font-bold">
                  {item.title}
                </h3>
                <p className="font-body text-on-surface-variant mt-3 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-auto pt-4 border-t border-surface-container-low ghost-border flex justify-between items-center">
                <div className="font-label text-base text-on-surface font-semibold">
                  {item.price}
                </div>
                <Link
                  href={`/customizer?profile=${item.profile}`}
                  className="text-primary font-label text-sm font-semibold hover:underline decoration-primary underline-offset-4"
                >
                  Configure Profile
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Traditional Extracts Section */}
      <section className="flex flex-col gap-12">
        <div className="flex items-end justify-between border-b border-surface-container-low pb-4 ghost-border">
          <div>
            <span className="font-label text-on-surface-variant tracking-widest uppercase text-sm">
              Volume II
            </span>
            <h2 className="font-headline text-2xl md:text-3xl text-on-surface font-semibold mt-2">
              Traditional Extracts
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {traditionalExtracts.map((item, index) => (
            <div
              key={index}
              className="bg-surface-container-lowest p-6 rounded-lg ghost-border flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-baseline">
                <h4 className="font-headline text-lg font-bold text-on-surface">{item.title}</h4>
                <span className="font-label text-on-surface-variant text-sm font-semibold">
                  {item.price}
                </span>
              </div>
              <p className="font-body text-sm text-on-surface-variant">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
