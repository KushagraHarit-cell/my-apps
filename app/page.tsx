import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const seasonalItems = [
    {
      title: "The Scholarly Siphon",
      price: "$12",
      description: "A highly volatile extraction using vacuum dynamics. Yields profound clarity with notes of jasmine, white peach, and analytical precision.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmIndf8Ce0dipzHIgeby4cBoRmY8MdKMTrxm_rAmjcJet27Np3CB6ddYOz_tAis-bO3QJBaaC5BQibjo5TrZB0ZtalfnWYW7VYzQDZSoL75Jgl0ILFFEAqdw6_FyhJ7gLig7A1lXwPwYpxrq3tJk_0FW7D-S8VCZI4YVdV41pydDwc1586VxsUXYNoq4moLKipMu8G_ke4xgfJKrKmFZJwhf5O2ClvGbjyHjqfBVpRxyTM3LNL6XMGDMbJ94ZGX2j3MQds8sTHCd-H",
      profile: "siphon",
    },
    {
      title: "Binary Brew",
      price: "$8",
      description: "Our signature algorithmic espresso. Calculated at exactly 9.2 bars of pressure to highlight dark chocolate and algorithmic consistency.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsUZDmtVlyDrlz-SZd-PfP8JPEQUhmExMapsOZKlkpGGKTOY5z9SIWkfmZt79f9oXAS7KLTnbWGWN_W9INlHZrF7ZQCkcejGqPYND9MEXVh8PLRwTYEWuZFnj-Xt4ibnW7I0tPAm4T6O8b9tiF-lzwbzeujfxBgihehFspTMfhmCeVTWc2daaWvb2d5dw6vNfptHUDZOTq1Bd-Pt8S4DOjxrQ_5arOFlpzgmCKyT6oPx2Ms9-0EejDwz8AKtWQylW4NzrPMI-IV6ej",
      profile: "binary",
    },
    {
      title: "Lavender Logic",
      price: "$9",
      description: "Cold-steeped over 18 hours using biometric feedback data. Infused with floral esters to actively lower cortisol levels.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoLbdaJFKFXyovJ0aCHAC1Dn6W0xnplCr8qC7YfSdeQmW5SREc8qAccwjWSMXdGo0EwAZJKlIHDGekwE287WgNZXyVIHVVFbpuSy6RfSilqno0V55rxrJvYk29uvq9CVlE8KO9vnr4Q0S4iXBAx952Qwrib97k_iySYHHs_sf7bpNX2PwQrozp935V3QECWEq4XDZ0vvIZkVEqk2AiUqOUlbG8MANwYlRsQ7w3IezbYLjB65CeTgPvCLq5TFVdEN39n6KZ_gnLz-9u",
      profile: "lavender",
    },
  ];

  return (
    <main className="flex-grow pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-surface-container-low">
        <div className="absolute inset-0 z-0">
          <Image
            alt="High-end modern cafe interior with a futuristic espresso machine"
            className="w-full h-full object-cover object-center opacity-90"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBr_lp4T1wY9xb8u3me_1HOpjOI-Gw-HIUytl2HDenma_DQKIml8-3D_D-c0FNGK4eOdHmjr3WM9biWS3BEfT6iZMsGl0Z5VMYSr9CRve2yv1rleiOia0260sR0sWhzPgafZ_bOtVG550iXtEchlx_4A_PlOOR2dhPWDEPJnZbQcH9Y7v-zYkE5w1gsjd33uG7JOl_QURNGWVBJaM5GbqDhgoObcSv43z0WEIYEE1yBIvQXv3gQh_ymVL_r0MefsDHw0UcYEnnt61fH"
            fill
            priority
            unoptimized
          />
          {/* Soft gradient overlay to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest/90 via-surface-container-lowest/50 to-transparent"></div>
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8 py-20 flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 flex flex-col items-start space-y-8 glass-panel p-6 md:p-10 rounded-sm">
            <span className="font-label text-tertiary font-semibold tracking-widest uppercase text-sm flex items-center gap-2">
              <span className="w-8 h-[1px] bg-tertiary"></span> A New Era of Coffee
            </span>
            <h1 className="font-headline text-4xl md:text-6xl font-bold text-on-surface leading-tight">
              The Digital <br />
              Curator of Flavor
            </h1>
            <p className="font-body text-base md:text-lg text-on-surface-variant leading-relaxed max-w-md">
              Experience coffee where 18th-century craft meets predictive bio-algorithms. We tailor every extraction to your precise physical and mental state.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2 w-full sm:w-auto">
              <Link
                className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-3.5 rounded-sm font-label font-semibold hover:opacity-90 transition-opacity text-center"
                href="/customizer"
              >
                Order Now
              </Link>
              <Link
                className="bg-surface-container-highest text-primary px-8 py-3.5 rounded-sm font-label font-semibold hover:bg-surface-dim transition-colors text-center border border-outline-variant/30"
                href="/lab"
              >
                Explore the Lab
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* AI Personalization (Editorial Section) */}
      <section className="py-24 md:py-32 px-6 md:px-8 bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 md:gap-20 items-center">
          <div className="w-full lg:w-5/12 space-y-8">
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-on-surface leading-tight">
              Precision Through Computation.
            </h2>
            <div className="space-y-6 font-body text-on-surface-variant text-base md:text-lg leading-relaxed">
              <p>
                True perfection cannot be standardized. It must be computed. Our proprietary AI engine analyzes a matrix of variables—from current atmospheric pressure to your distinct biometric inputs—to craft a unique extraction profile for every cup.
              </p>
              <p>
                We treat flavor not as an art, but as an exact science. By modulating temperature down to the tenth of a degree and adjusting pressure curves in real-time, we unlock nuanced tasting notes previously inaccessible to human baristas.
              </p>
            </div>
            <Link
              className="inline-flex items-center gap-2 text-primary font-label font-semibold hover:underline decoration-primary underline-offset-4 transition-all"
              href="/lab"
            >
              Discover the Algorithm <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
          <div className="w-full lg:w-7/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-surface-container-low p-8 rounded-sm space-y-4 aspect-square flex flex-col justify-center">
              <span className="material-symbols-outlined text-4xl text-primary mb-2">thermostat</span>
              <h3 className="font-headline text-xl font-bold text-on-surface">Thermal Micro-Adjustments</h3>
              <p className="font-body text-sm text-on-surface-variant">
                Real-time PID control adapts to ambient humidity, ensuring perfect solubility for light roasts.
              </p>
            </div>
            <div className="bg-surface-dim p-8 rounded-sm space-y-4 aspect-square flex flex-col justify-center sm:translate-y-12">
              <span className="material-symbols-outlined text-4xl text-tertiary mb-2">psychology</span>
              <h3 className="font-headline text-xl font-bold text-on-surface">Cognitive Mapping</h3>
              <p className="font-body text-sm text-on-surface-variant">
                Integrate with your wearable device to optimize caffeine dosage for your current focus needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal Selection (Bento Grid) */}
      <section className="py-24 md:py-32 px-6 md:px-8 bg-surface-container-low">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="space-y-4 max-w-2xl">
              <span className="font-label text-tertiary font-semibold tracking-widest uppercase text-sm">
                Current Computations
              </span>
              <h2 className="font-headline text-3xl md:text-5xl font-bold text-on-surface">
                Seasonal Selection
              </h2>
            </div>
            <Link
              className="text-primary font-label font-semibold hover:underline decoration-primary underline-offset-4 transition-all whitespace-nowrap"
              href="/menu"
            >
              View Full Menu
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {seasonalItems.map((item, index) => (
              <div
                key={index}
                className="bg-surface-container-lowest rounded-sm p-6 md:p-8 flex flex-col group hover:-translate-y-2 transition-transform duration-300 shadow-sm"
              >
                <div className="w-full aspect-[4/3] bg-surface-variant mb-8 rounded-sm relative overflow-hidden">
                  <Image
                    alt={item.title}
                    className="w-full h-full object-cover"
                    src={item.image}
                    fill
                    unoptimized
                  />
                </div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-headline text-xl md:text-2xl font-bold text-on-surface">
                    {item.title}
                  </h3>
                  <span className="font-label font-semibold text-primary">{item.price}</span>
                </div>
                <p className="font-body text-on-surface-variant flex-grow mb-6 text-sm">
                  {item.description}
                </p>
                <Link
                  href={`/customizer?profile=${item.profile}`}
                  className="w-full py-3 border border-outline-variant/50 rounded-sm font-label font-medium text-primary text-center hover:bg-primary/5 transition-colors"
                >
                  Select Profile
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 md:py-32 px-6 md:px-8 bg-surface-container-lowest relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/3 h-full bg-surface-dim/30 -skew-x-12 translate-x-1/4"></div>
        <div className="max-w-4xl mx-auto text-center space-y-10 relative z-10">
          <span className="material-symbols-outlined text-5xl text-tertiary">menu_book</span>
          <h2 className="font-headline text-3xl md:text-5xl font-bold text-on-surface">
            The Archives of Taste
          </h2>
          <div className="space-y-6 font-body text-on-surface-variant text-base md:text-lg leading-relaxed text-justify mx-auto max-w-3xl">
            <p>
              Alexandria is named after the ancient library—a repository of all human knowledge. We applied that same philosophy to flavor. Our database contains the chemical profiles of over 10,000 coffee varietals, roasting curves, and historical brewing methods dating back to the 18th century.
            </p>
            <p>
              We do not merely make coffee; we curate an experience. By synthesizing historical botanical data with future-state predictive modeling, we offer an intellectual pursuit disguised as a daily ritual. Welcome to the new enlightenment.
            </p>
          </div>
          <div className="pt-8">
            <Link
              className="text-on-surface font-label font-bold tracking-widest uppercase text-sm border-b-2 border-primary pb-2 hover:text-primary transition-colors"
              href="/lab"
            >
              Read the Manifesto
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
