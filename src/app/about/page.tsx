"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ExternalLink, MapPin } from "lucide-react";

function FadeInSection({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const values = [
  {
    emoji: "🔥",
    title: "Made Fresh",
    description:
      "Every single order is made fresh to order. No reheating, no shortcuts. You taste the difference.",
  },
  {
    emoji: "🌙",
    title: "Open Late",
    description:
      "When the rest of Cheltenham is closed and you need a proper feed, we're here until 3 or 4am.",
  },
  {
    emoji: "❤️",
    title: "Community First",
    description:
      "We're not a chain. We're your local late-night spot and we take that responsibility seriously.",
  },
  {
    emoji: "🌿",
    title: "Something For Everyone",
    description:
      "Lamb, chicken, falafel — we've got options whether you're a meat lover or going veggie.",
  },
];

const milestones = [
  {
    label: "Our beginning",
    text: "Munchies Kebab opened its doors on Keys Road, Cheltenham with one mission: bring Melbourne-quality late-night food to the southern suburbs.",
  },
  {
    label: "The menu grew",
    text: "We expanded beyond the classic kebab to include HSP munch boxes, burgers, extras and sweets — always listening to what our customers love.",
  },
  {
    label: "A local institution",
    text: "Word spread fast. Friday nights, post-footy, after the pub — Munchies became the go-to for anyone needing a late-night fix in Cheltenham.",
  },
  {
    label: "Today",
    text: "Still the same kitchen, same dedication to quality. Open 6 nights a week, late into the night, serving Cheltenham and beyond.",
  },
];

export default function AboutPage() {
  return (
    <main className="pt-16 min-h-screen bg-bg">
      {/* Hero */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(232,82,26,0.1) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-accent text-sm font-semibold tracking-widest uppercase mb-4"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display font-black text-5xl sm:text-6xl md:text-7xl text-foreground leading-none mb-8"
          >
            Cooked with{" "}
            <span className="text-accent">love.</span>
            <br />
            Served late.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-muted text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto"
          >
            We&apos;re Melbourne&apos;s late-night local gem, tucked away in Cheltenham
            and feeding the city one handcrafted kebab at a time.
          </motion.p>
        </div>
      </section>

      {/* The Story */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeInSection>
              <div
                className="relative h-80 lg:h-[520px] rounded-3xl overflow-hidden"
                style={{
                  background:
                    "linear-gradient(160deg, #1a1714 0%, #2a1f18 40%, #1a0e0a 100%)",
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center">
                  <div className="text-7xl mb-6">🌯</div>
                  <p className="font-display font-black text-4xl text-foreground leading-tight mb-3">
                    128-130 Keys Road
                  </p>
                  <p className="text-accent font-semibold tracking-wide">
                    Cheltenham, Melbourne
                  </p>
                  <div className="mt-8 flex items-center gap-2 text-muted text-sm">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span>Open late, 6 nights a week</span>
                  </div>
                </div>
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 70% at 50% 60%, rgba(232,82,26,0.18) 0%, transparent 70%)",
                  }}
                />
              </div>
            </FadeInSection>

            <div className="space-y-6">
              <FadeInSection delay={0.1}>
                <h2 className="font-display font-black text-4xl text-foreground leading-tight">
                  A different kind of{" "}
                  <span className="text-accent">late-night</span>
                </h2>
              </FadeInSection>

              <FadeInSection delay={0.2}>
                <p className="text-muted text-lg leading-relaxed">
                  Munchies Kebab was born from a simple observation: the
                  southern suburbs of Melbourne deserved better late-night food.
                  Not just something to soak up the drinks, but a proper meal —
                  fresh, generous, made with care.
                </p>
              </FadeInSection>

              <FadeInSection delay={0.3}>
                <p className="text-muted text-lg leading-relaxed">
                  We started with the classics — lamb wraps, chicken kebabs,
                  HSP munch boxes — and built our reputation on one thing:
                  never cutting corners. Every wrap is packed full, every sauce
                  is house-made, every customer gets the same quality whether
                  they walk in at 6pm or 2am.
                </p>
              </FadeInSection>

              <FadeInSection delay={0.4}>
                <p className="text-muted text-lg leading-relaxed">
                  Over time, the menu grew as our community grew. The kebab
                  quesadilla became an unexpected fan favourite. The mun-chips
                  became famous in their own right. And somewhere along the
                  way, Munchies became a Cheltenham institution.
                </p>
              </FadeInSection>

              <FadeInSection delay={0.5}>
                <a
                  href="https://www.ubereats.com/au/store/munchies-kebab/ibOWMAC-QzOvx0UlHpWqRQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-6 py-3 rounded-full transition-all hover:scale-105 active:scale-95 text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  Order on UberEats
                </a>
              </FadeInSection>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-14">
            <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">
              What We Stand For
            </p>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground">
              Our Values
            </h2>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <FadeInSection key={value.title} delay={i * 0.1}>
                <div className="bg-surface rounded-3xl p-6 border border-white/5 h-full hover:-translate-y-1 transition-transform">
                  <div className="text-4xl mb-4">{value.emoji}</div>
                  <h3 className="font-display font-black text-xl text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-14">
            <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">
              How We Got Here
            </p>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground">
              The Munchies Journey
            </h2>
          </FadeInSection>

          <div className="relative">
            <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent" />

            <div className="space-y-10 pl-12 sm:pl-16">
              {milestones.map((milestone, i) => (
                <FadeInSection key={milestone.label} delay={i * 0.12}>
                  <div className="relative">
                    <div className="absolute -left-[calc(2rem+4px)] sm:-left-[calc(2.5rem+4px)] top-1 w-3 h-3 rounded-full bg-accent ring-4 ring-bg" />
                    <p className="text-accent text-xs font-bold tracking-widest uppercase mb-2">
                      {milestone.label}
                    </p>
                    <p className="text-muted text-base leading-relaxed">
                      {milestone.text}
                    </p>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-bg border-t border-white/5">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <FadeInSection>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground mb-4">
              Come taste the story
            </h2>
            <p className="text-muted text-lg mb-8">
              Visit us at 128-130 Keys Road, Cheltenham — open most nights until 3am.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95"
              >
                View the Menu
              </Link>
              <Link
                href="/find-us"
                className="inline-flex items-center justify-center gap-2 bg-surface border border-white/10 text-foreground font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95"
              >
                <MapPin className="w-4 h-4" />
                Find Us
              </Link>
            </div>
          </FadeInSection>
        </div>
      </section>

      <footer className="py-8 bg-surface border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted text-sm">
            © {new Date().getFullYear()} Munchies Kebab · 128-130 Keys Road,
            Cheltenham VIC 3192
          </p>
        </div>
      </footer>
    </main>
  );
}
