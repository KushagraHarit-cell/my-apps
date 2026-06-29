"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";

interface ProfileDetail {
  name: string;
  price: number;
  image: string;
  tagline: string;
  aroma: string;
}

const profiles: Record<string, ProfileDetail> = {
  siphon: {
    name: "The Scholarly Siphon",
    price: 12.0,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmIndf8Ce0dipzHIgeby4cBoRmY8MdKMTrxm_rAmjcJet27Np3CB6ddYOz_tAis-bO3QJBaaC5BQibjo5TrZB0ZtalfnWYW7VYzQDZSoL75Jgl0ILFFEAqdw6_FyhJ7gLig7A1lXwPwYpxrq3tJk_0FW7D-S8VCZI4YVdV41pydDwc1586VxsUXYNoq4moLKipMu8G_ke4xgfJKrKmFZJwhf5O2ClvGbjyHjqfBVpRxyTM3LNL6XMGDMbJ94ZGX2j3MQds8sTHCd-H",
    tagline: "Volatile Extraction, vacuum-profiled",
    aroma: "Citrus",
  },
  binary: {
    name: "Binary Brew",
    price: 8.0,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsUZDmtVlyDrlz-SZd-PfP8JPEQUhmExMapsOZKlkpGGKTOY5z9SIWkfmZt79f9oXAS7KLTnbWGWN_W9INlHZrF7ZQCkcejGqPYND9MEXVh8PLRwTYEWuZFnj-Xt4ibnW7I0tPAm4T6O8b9tiF-lzwbzeujfxBgihehFspTMfhmCeVTWc2daaWvb2d5dw6vNfptHUDZOTq1Bd-Pt8S4DOjxrQ_5arOFlpzgmCKyT6oPx2Ms9-0EejDwz8AKtWQylW4NzrPMI-IV6ej",
    tagline: "Constant 9.2-bar computational extract",
    aroma: "Nutty",
  },
  lavender: {
    name: "Lavender Logic",
    price: 9.0,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoLbdaJFKFXyovJ0aCHAC1Dn6W0xnplCr8qC7YfSdeQmW5SREc8qAccwjWSMXdGo0EwAZJKlIHDGekwE287WgNZXyVIHVVFbpuSy6RfSilqno0V55rxrJvYk29uvq9CVlE8KO9vnr4Q0S4iXBAx952Qwrib97k_iySYHHs_sf7bpNX2PwQrozp935V3QECWEq4XDZ0vvIZkVEqk2AiUqOUlbG8MANwYlRsQ7w3IezbYLjB65CeTgPvCLq5TFVdEN39n6KZ_gnLz-9u",
    tagline: "18-hour steep, cortisol optimizing",
    aroma: "Floral",
  },
  neural_network: {
    name: "The Neural Network",
    price: 8.5,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuClq6-ZOeiKC9VExGYAxRoJ7x9BVFzuZQofzQrpZU1oChC5q5dzEoBSYpLQ_Gx0iwJn9p4xCK5RrFQOtMc_ls6VLyT1NQMHjxeqtqrJ0jdb-1QcM-mYkVaoWWRNVsAwYq4xHVDodRcn4XQ9PbOEMWPy2dP-uWJgYGiCYlqd3mIuShXWU0M0vC2OEFEtswGAwa-FbGVqhuPb7BNIUqJbVjDcunJVSh11YvnRXU3nmNUbjjuL06-TeFBMd1YYluFtZPHFOGEsSGu7H6de",
    tagline: "Yirgacheffe + Lion's Mane + Cacao",
    aroma: "Floral",
  },
  clarity_protocol: {
    name: "Clarity Protocol",
    price: 7.0,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-qekFmtNepeEu9Y84-4vKmyAXA0aMAImmO05x037rejxMtXp29b0vwp83Ta_77hVDOVcusKtcbBIBt_zoJM7oVEUcRyQZ915qD7eRPv_23H4Drz_ehj2hcDGfCvto2G-xHjqT143rvypwfJAT4fGxXxxK5HfJnsFNLdCcJbHtORW95gBz5A6wmcjKWdBW8z1LbISIW8bMEwkBmAZVVGjSv1oIeAanPxWlyKZWtiKa9A0LDUI_oWCA3Faty4IZ2EUEFlicst4Gmz33",
    tagline: "Sencha Green Tea slow drip, peppermint",
    aroma: "Citrus",
  },
};

function CustomizerContent() {
  const searchParams = useSearchParams();
  const profileKey = searchParams.get("profile") || "latte";

  // Initial base drink details
  const baseDrink = profiles[profileKey] || {
    name: "Cerebral Latte",
    price: 8.5,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAS50_-g-SYVlPSb0BlBsRq0kWmrD4JrQXUY0M_CzeQRylZ137Yv4wKY3XYxoftqNy9i-bRUkxbPw1FsW8EwQPq9FqnQrjSrw1E09VmsEedUX0xjzXE3lJCRxnIiv8kl6wSXNHBn-TYL3AOP0HoY1ORZPJA2CVjje7zfgJrMJmo-5c1MENXliqt3N88NxHekRzFbYrADHYIEjpaus4U2A_M5_WPFWwJCZIjy2cPRFxkwV3RpFL1lMl9OIKjWq_mwfk12uPRBCWCORCQ",
    tagline: "Base Profile Active",
    aroma: "Floral",
  };

  // State Management
  const [intensity, setIntensity] = useState(75);
  const [complexity, setComplexity] = useState(40);
  const [selectedAroma, setSelectedAroma] = useState(baseDrink.aroma);
  const [addPairing, setAddPairing] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Sync aroma selection when base drink changes
  useEffect(() => {
    setSelectedAroma(baseDrink.aroma);
  }, [baseDrink.aroma]);

  // Aroma Profiles definition
  const aromaProfiles = [
    { name: "Floral", price: 0.5, desc: "Aromatic lavender & elderflower esters" },
    { name: "Earthy", price: 0.0, desc: "Classic robust, rich undertones" },
    { name: "Nutty", price: 0.3, desc: "Sweet almond & hazelnut complexity" },
    { name: "Citrus", price: 0.4, desc: "Sharp yuzu & bergamot details" },
  ];

  // Calculation details
  const basePrice = baseDrink.price;
  const intensityCost = intensity > 80 ? 1.0 : 0.0;
  const complexityCost = complexity > 60 ? 0.5 : 0.0;

  const currentAromaObj = aromaProfiles.find((a) => a.name === selectedAroma);
  const aromaCost = currentAromaObj ? currentAromaObj.price : 0.0;
  const pairingCost = addPairing ? 4.5 : 0.0;

  const totalPrice = basePrice + intensityCost + complexityCost + aromaCost + pairingCost;

  return (
    <main className="flex-grow pt-32 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto w-full">
      {/* Header */}
      <header className="mb-12">
        <h1 className="font-headline text-5xl md:text-6xl text-on-surface tracking-tight leading-tight max-w-2xl mb-4">
          Curate Your <span className="text-primary italic">Blend</span>
        </h1>
        <p className="font-body text-lg text-on-surface-variant max-w-xl">
          Fine-tune the chemical and aromatic profile of your selection. Our neural engine adapts the composition in real-time.
        </p>
      </header>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Product Visualization & Pairing */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          {/* Hero Product View */}
          <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 flex flex-col items-center justify-center relative overflow-hidden group shadow-sm border border-outline-variant/10">
            {/* Subtle background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-surface-container-lowest to-surface-container-low opacity-50 z-0"></div>
            <div className="relative z-10 w-full max-w-lg aspect-square rounded-2xl overflow-hidden bg-surface-container-low mb-6">
              <img
                alt={baseDrink.name}
                className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-out"
                src={baseDrink.image}
              />
            </div>
            <div className="relative z-10 w-full flex justify-between items-end px-4">
              <div>
                <h2 className="font-headline text-2xl text-on-surface">{baseDrink.name}</h2>
                <p className="font-label text-sm text-tertiary mt-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-tertiary">
                    verified
                  </span>{" "}
                  {baseDrink.tagline}
                </p>
              </div>
              <div className="text-right">
                <span className="font-headline text-3xl text-primary font-semibold">
                  ${basePrice.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* AI Smart-Pairing Card */}
          <div className="bg-surface-container-low rounded-3xl p-6 flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden shadow-sm">
            <div className="absolute -right-4 -top-4 text-surface-container-high opacity-20 pointer-events-none">
              <span className="material-symbols-outlined text-[120px]">science</span>
            </div>
            <div className="w-24 h-24 shrink-0 rounded-2xl overflow-hidden bg-surface-container-highest relative z-10">
              <img
                alt="Suggested Pastry"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5Z1955sNmwAe9LTcapgkJayxrtDkfIqQScR1HN1O299LIFmTnMmMj9XpnFoaxderWUSNxzxwasH7QSAIy1XczTK1-ziB7IdejWINwsLArGZiJzJ2D5wGgxKMLcLM9O6g4EWmTaW8JOQ-bK2_4IRJL61byyP5ru6EbweydC5irO44BjAYMStt54LvecpjyiwmDJp6rRqZ9miDoJYZb6F99Up8Rp9fNhWPfccJZshixDLSBhcsRojJC62Szw8Fwz9X2UTwouuyKY6Lm"
              />
            </div>
            <div className="flex-grow relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-tertiary text-[18px]">
                  auto_awesome
                </span>
                <span className="font-label text-xs uppercase tracking-widest text-tertiary font-bold">
                  Neural Pairing Suggestion
                </span>
              </div>
              <h3 className="font-headline text-xl text-on-surface mb-2">Citrus Geometria Tart</h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                The acidic notes of this tart perfectly neutralize the intense roasted profile of your current configuration, creating a balanced palate experience.
              </p>
            </div>
            <button
              onClick={() => setAddPairing(!addPairing)}
              className={`relative z-10 shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                addPairing
                  ? "bg-primary text-on-primary hover:bg-primary-container"
                  : "bg-surface-container-highest hover:bg-secondary-container text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined">{addPairing ? "check" : "add"}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Controls & Checkout */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Customization Panel */}
          <div className="bg-surface-container-lowest rounded-3xl p-8 flex flex-col gap-8 shadow-sm border border-outline-variant/10">
            <div className="flex items-center justify-between border-b border-surface-container-highest pb-4">
              <h3 className="font-headline text-xl text-on-surface">Sensory Parameters</h3>
              <button
                onClick={() => {
                  setIntensity(75);
                  setComplexity(40);
                  setSelectedAroma(baseDrink.aroma);
                  setAddPairing(false);
                }}
                className="font-label text-sm text-primary hover:underline cursor-pointer"
              >
                Reset
              </button>
            </div>

            {/* Slider 1: Intensity */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-end">
                <label className="font-label font-semibold text-on-surface text-sm">
                  Extraction Intensity
                </label>
                <span className="font-body text-xs text-on-surface-variant">{intensity}%</span>
              </div>
              <div className="relative h-2 bg-surface-container-highest rounded-full w-full">
                <div
                  className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-75"
                  style={{ width: `${intensity}%` }}
                ></div>
                <input
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  max="100"
                  min="0"
                  type="range"
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                />
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-surface-container-lowest rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.2)] pointer-events-none"
                  style={{ left: `calc(${intensity}% - 8px)` }}
                ></div>
              </div>
              <div className="flex justify-between font-label text-[10px] text-on-surface-variant uppercase tracking-wider">
                <span>Mellow</span>
                <span>Profound {intensity > 80 && "(+ $1.00)"}</span>
              </div>
            </div>

            {/* Slider 2: Complexity */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-end">
                <label className="font-label font-semibold text-on-surface text-sm">
                  Flavor Complexity
                </label>
                <span className="font-body text-xs text-on-surface-variant">{complexity}%</span>
              </div>
              <div className="relative h-2 bg-surface-container-highest rounded-full w-full">
                <div
                  className="absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-75"
                  style={{ width: `${complexity}%` }}
                ></div>
                <input
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  max="100"
                  min="0"
                  type="range"
                  value={complexity}
                  onChange={(e) => setComplexity(Number(e.target.value))}
                />
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-surface-container-lowest rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.2)] pointer-events-none"
                  style={{ left: `calc(${complexity}% - 8px)` }}
                ></div>
              </div>
              <div className="flex justify-between font-label text-[10px] text-on-surface-variant uppercase tracking-wider">
                <span>Singular</span>
                <span>Layered {complexity > 60 && "(+ $0.50)"}</span>
              </div>
            </div>

            {/* Toggles: Aroma Profile */}
            <div className="flex flex-col gap-4">
              <label className="font-label font-semibold text-on-surface text-sm">
                Primary Dominance
              </label>
              <div className="flex flex-wrap gap-3">
                {aromaProfiles.map((aroma) => {
                  const isSelected = selectedAroma === aroma.name;
                  return (
                    <button
                      key={aroma.name}
                      onClick={() => setSelectedAroma(aroma.name)}
                      title={aroma.desc}
                      className={`px-5 py-2 rounded-full font-label text-sm transition-colors focus:outline-none cursor-pointer ${
                        isSelected
                          ? "bg-primary-container text-on-primary-container font-semibold"
                          : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                      }`}
                    >
                      {aroma.name} {aroma.price > 0 && `(+$${aroma.price.toFixed(2)})`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Checkout Summary */}
          <div className="bg-primary/5 rounded-3xl p-8 flex flex-col gap-6 border border-primary/10 shadow-sm">
            <h3 className="font-headline text-lg text-primary mb-2">Curriculum Vitae</h3>
            <div className="flex flex-col gap-3 font-body text-sm text-on-surface">
              <div className="flex justify-between">
                <span>Base: {baseDrink.name}</span>
                <span>${basePrice.toFixed(2)}</span>
              </div>
              {intensityCost > 0 && (
                <div className="flex justify-between text-on-surface-variant">
                  <span>Mod: High Intensity</span>
                  <span>+ $1.00</span>
                </div>
              )}
              {complexityCost > 0 && (
                <div className="flex justify-between text-on-surface-variant">
                  <span>Mod: Complex Extraction</span>
                  <span>+ $0.50</span>
                </div>
              )}
              {aromaCost > 0 && (
                <div className="flex justify-between text-on-surface-variant">
                  <span>Mod: {selectedAroma} Dominance</span>
                  <span>+ ${aromaCost.toFixed(2)}</span>
                </div>
              )}
              {addPairing && (
                <div className="flex justify-between text-on-surface-variant">
                  <span>Pairing: Citrus Geometria Tart</span>
                  <span>+ $4.50</span>
                </div>
              )}
            </div>
            <div className="h-px w-full bg-primary/20 my-2"></div>
            <div className="flex justify-between items-end mb-4">
              <span className="font-label font-bold text-on-surface uppercase tracking-widest">
                Total Compilation
              </span>
              <span className="font-headline text-2xl text-primary font-bold">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-label font-bold py-4 rounded-2xl hover:scale-[0.98] transition-transform duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined">qr_code_scanner</span>
              Finalize &amp; Transmit Order
            </button>
          </div>
        </div>
      </div>

      {/* QR Transmitter Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest max-w-md w-full rounded-3xl p-8 flex flex-col items-center text-center shadow-2xl relative border border-outline-variant/20 animate-scale-up">
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-6 top-6 material-symbols-outlined text-on-surface-variant hover:text-primary focus:outline-none cursor-pointer"
            >
              close
            </button>
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
              <span className="material-symbols-outlined text-4xl animate-bounce">
                sensors
              </span>
            </div>
            <h3 className="font-headline text-2xl font-bold text-on-surface mb-2">
              Transmission Complete
            </h3>
            <p className="font-body text-sm text-on-surface-variant mb-6 leading-relaxed">
              Extraction profile has been sent to the Alexandria Cafe array. Scan this temporary token at any pickup kiosk.
            </p>

            {/* Faux QR Code Graphic */}
            <div className="bg-white p-4 rounded-2xl border-2 border-primary/20 shadow-inner mb-6 relative group">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"></div>
              <svg className="w-48 h-48 text-on-surface" viewBox="0 0 100 100" fill="currentColor">
                <path d="M5 5h30v30H5zm5 5v20h20V10zM12 12h16v16H12zM5 65h30v30H5zm5 5v20h20V70zM12 72h16v16H12zM65 5h30v30H65zm5 5v20h20V10zM72 12h16v16H72z" />
                <path d="M45 5h10v10H45zm10 15h10v10H55zm-10 15h10v10H45zm25 15h10v10H70zm15 15h10v10H85zm-15 15h10v10H70zm-15-5h10v10H55zm-20 15h10v10H35zm10-10h10v10H45zm30-20h10v10H75zM45 85h10v10H45z" />
                <circle cx="50" cy="50" r="8" className="text-primary fill-current" />
              </svg>
            </div>

            <div className="font-label text-xs uppercase tracking-widest text-tertiary font-bold mb-6">
              Token ID: #ALX-{Math.floor(100000 + Math.random() * 900000)}
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="bg-primary text-on-primary w-full py-3.5 rounded-xl font-label font-bold hover:bg-primary-container transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default function CustomizerPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-body text-on-surface-variant">Analyzing profile sensory data...</div>}>
      <CustomizerContent />
    </Suspense>
  );
}
