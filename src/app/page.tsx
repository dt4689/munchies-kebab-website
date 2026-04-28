"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, MapPin, Clock, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { featuredItems } from "@/data/menu";

const reviews = [
  {
    id: 1,
    name: "Jake M.",
    rating: 5,
    date: "March 2024",
    text: "Best late night feed in Melbourne hands down. The mixed munch box is absolutely unreal — chips are always perfectly crispy and the garlic sauce is next level. Never disappoints at 2am.",
  },
  {
    id: 2,
    name: "Sarah T.",
    rating: 5,
    date: "February 2024",
    text: "The lamb wrap here is genuinely the best I've had anywhere in Melbourne. The meat is so well seasoned and they're super generous with the portions. Will be back every week!",
  },
  {
    id: 3,
    name: "Amir K.",
    rating: 5,
    date: "January 2024",
    text: "Incredible spot! Had the Munch Box Deal and honestly could not fault a single thing. Staff are so friendly even at midnight. This place is a gem in Cheltenham.",
  },
  {
    id: 4,
    name: "Priya S.",
    rating: 5,
    date: "March 2024",
    text: "The kebab quesadilla is an absolute game changer. So creative and so delicious. Service is always fast even when it's packed on a Friday night. Obsessed with this place.",
  },
  {
    id: 5,
    name: "Tom W.",
    rating: 4,
    date: "February 2024",
    text: "Solid kebab spot that's open late — exactly what Cheltenham needed. The HOT PAPI burger is wicked if you like heat. Mun-Chips are elite. Great value for the quality.",
  },
  {
    id: 6,
    name: "Lyn C.",
    rating: 5,
    date: "March 2024",
    text: "My go-to after a night out. The falafel wrap is incredible and it's so nice to have a veggie option that's actually tasty. Friendly staff and the place is always clean. Love it!",
  },
];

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
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= rating ? "fill-accent-warm text-accent-warm" : "text-muted"
          }`}
        />
      ))}
    </div>
  );
}

export default function HomePage() {
  const [currentReview, setCurrentReview] = useState(0);

  const prevReview = () =>
    setCurrentReview((p) => (p - 1 + reviews.length) % reviews.length);
  const nextReview = () =>
    setCurrentReview((p) => (p + 1) % reviews.length);

  return (
    <main>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 60%, rgba(232,82,26,0.12) 0%, transparent 70%)",
          }}
        />
        <div className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23e8521a' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-surface border border-white/10 rounded-full px-4 py-1.5 text-sm text-muted mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Now open · Cheltenham, Melbourne
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-none tracking-tight text-foreground mb-6"
          >
            Melbourne&apos;s
            <br />
            <span className="text-accent">Late Night</span>
            <br />
            Munch
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-muted text-lg sm:text-xl max-w-md mx-auto mb-10 leading-relaxed"
          >
            Handcrafted kebabs, loaded munch boxes and more — cooked fresh and
            served late in Cheltenham.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
          >
            <a
              href="https://www.ubereats.com/au/store/munchies-kebab/ibOWMAC-QzOvx0UlHpWqRQ"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95 text-base w-full sm:w-auto justify-center"
            >
              <ExternalLink className="w-4 h-4" />
              Order on UberEats
            </a>
            <a
              href="https://www.doordash.com/store/munchies-kebab-cheltenham-25808405/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-surface hover:bg-surface-2 border border-white/10 text-foreground font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95 text-base w-full sm:w-auto justify-center"
            >
              <ExternalLink className="w-4 h-4" />
              Order on DoorDash
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="inline-flex items-center gap-3 bg-surface/60 backdrop-blur border border-white/10 rounded-2xl px-5 py-3"
          >
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-4 h-4 ${
                    s <= 4
                      ? "fill-accent-warm text-accent-warm"
                      : "fill-accent-warm/60 text-accent-warm/60"
                  }`}
                />
              ))}
            </div>
            <span className="text-foreground font-display font-bold text-lg">
              4.7
            </span>
            <span className="text-muted text-sm">on Google Reviews</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-muted text-xs tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-0.5 h-8 bg-gradient-to-b from-accent/60 to-transparent rounded-full"
          />
        </motion.div>
      </section>

      {/* FEATURED ITEMS */}
      <section className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-2">
                  The Hits
                </p>
                <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground">
                  Must-Order
                </h2>
              </div>
              <Link
                href="/menu"
                className="hidden sm:flex items-center gap-2 text-muted hover:text-accent transition-colors text-sm font-medium"
              >
                Full Menu <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map((item, i) => (
              <FadeInSection key={item.id} delay={i * 0.1}>
                <div className="group bg-surface rounded-2xl overflow-hidden border border-white/5 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent" />
                    <span className="absolute top-3 left-3 bg-accent text-white text-xs font-bold px-2.5 py-1 rounded-full">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-display font-bold text-foreground text-lg leading-tight">
                        {item.name}
                      </h3>
                      <span className="text-accent font-bold text-lg ml-2 shrink-0">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-muted text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>

          <FadeInSection delay={0.4} className="mt-8 text-center sm:hidden">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-accent font-semibold text-sm"
            >
              See Full Menu <ExternalLink className="w-4 h-4" />
            </Link>
          </FadeInSection>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-24 bg-surface relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(232,82,26,0.06) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-14">
            <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-2">
              Reviews
            </p>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground mb-4">
              The People Have Spoken
            </h2>
            <div className="flex items-center justify-center gap-3">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-5 h-5 ${
                      s <= 4
                        ? "fill-accent-warm text-accent-warm"
                        : "fill-accent-warm/60 text-accent-warm/60"
                    }`}
                  />
                ))}
              </div>
              <span className="text-foreground font-bold text-xl">4.7</span>
              <span className="text-muted text-sm">· Google Reviews</span>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentReview}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                  className="bg-bg rounded-3xl p-8 sm:p-10 border border-white/5"
                >
                  <StarRating rating={reviews[currentReview].rating} />
                  <p className="text-foreground text-lg sm:text-xl leading-relaxed mt-5 mb-6 italic">
                    &ldquo;{reviews[currentReview].text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display font-bold text-foreground">
                        {reviews[currentReview].name}
                      </p>
                      <p className="text-muted text-sm">
                        {reviews[currentReview].date} · Google
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between mt-6">
                <button
                  onClick={prevReview}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-white/10 text-foreground hover:text-accent hover:border-accent/40 transition-all"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-2">
                  {reviews.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentReview(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === currentReview
                          ? "w-6 bg-accent"
                          : "w-1.5 bg-white/20 hover:bg-white/40"
                      }`}
                      aria-label={`Go to review ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextReview}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-white/10 text-foreground hover:text-accent hover:border-accent/40 transition-all"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <FadeInSection>
              <div
                className="relative h-80 lg:h-[500px] rounded-3xl overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, #1a1714 0%, #231f1b 50%, #2a2118 100%)",
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">🔥</div>
                    <p className="font-display font-black text-3xl text-accent">
                      Est. Cheltenham
                    </p>
                    <p className="text-muted text-sm mt-2 tracking-widest uppercase">
                      Melbourne&apos;s Late Night Local
                    </p>
                  </div>
                </div>
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(232,82,26,0.15) 0%, transparent 70%)",
                  }}
                />
              </div>
            </FadeInSection>

            <div>
              <FadeInSection delay={0.15}>
                <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">
                  Our Story
                </p>
                <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground leading-tight mb-6">
                  Cooked with love,{" "}
                  <span className="text-accent">served late</span>
                </h2>
              </FadeInSection>

              <FadeInSection delay={0.25}>
                <p className="text-muted text-lg leading-relaxed mb-6">
                  Munchies Kebab was born from a simple idea: Melbourne deserves
                  incredible late-night food. Not just kebabs thrown together at
                  midnight, but handcrafted, freshly made meals that taste as
                  good at 2am as they do at dinnertime.
                </p>
                <p className="text-muted text-lg leading-relaxed mb-8">
                  We&apos;re a local Cheltenham gem — and we take that seriously.
                  Every wrap is loaded generously, every sauce is made
                  in-house, and every customer gets the same care whether
                  it&apos;s a quiet Tuesday or a packed Friday night.
                </p>
              </FadeInSection>

              <FadeInSection delay={0.35}>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: "Fresh", label: "Made to order" },
                    { value: "Late", label: "Open until 3–4am" },
                    { value: "Local", label: "Cheltenham VIC" },
                    { value: "Real", label: "Handcrafted daily" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-surface rounded-2xl p-4 border border-white/5"
                    >
                      <p className="font-display font-black text-accent text-2xl">
                        {stat.value}
                      </p>
                      <p className="text-muted text-sm mt-0.5">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </FadeInSection>

              <FadeInSection delay={0.45} className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-foreground font-semibold hover:text-accent transition-colors"
                >
                  Read our full story <ExternalLink className="w-4 h-4" />
                </Link>
              </FadeInSection>
            </div>
          </div>
        </div>
      </section>

      {/* FIND US PREVIEW */}
      <section className="py-24 bg-surface relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <FadeInSection>
                <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-3">
                  Find Us
                </p>
                <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground mb-8">
                  Come find us in Cheltenham
                </h2>
              </FadeInSection>

              <FadeInSection delay={0.1}>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-foreground font-semibold">Address</p>
                      <p className="text-muted text-sm mt-0.5">
                        128-130 Keys Road, Cheltenham VIC 3192
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center shrink-0 mt-0.5">
                      <Clock className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-foreground font-semibold">Hours</p>
                      <div className="text-muted text-sm mt-1 space-y-0.5">
                        <p>Mon: Closed</p>
                        <p>Sun: 5:00 pm – 3:00 am</p>
                        <p>Tue – Thu: 5:30 pm – 3:00 am</p>
                        <p>Fri – Sat: 5:30 pm – 4:00 am</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeInSection>

              <FadeInSection delay={0.2} className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/find-us"
                  className="flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-6 py-3 rounded-full transition-all hover:scale-105 active:scale-95 text-sm"
                >
                  <MapPin className="w-4 h-4" />
                  View Map & Hours
                </Link>
                <a
                  href="https://maps.google.com/?q=128+Keys+Road+Cheltenham+VIC+3192"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-bg hover:bg-bg/80 border border-white/10 text-foreground font-semibold px-6 py-3 rounded-full transition-all text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open in Maps
                </a>
              </FadeInSection>
            </div>

            <FadeInSection delay={0.2}>
              <div className="h-80 rounded-3xl overflow-hidden border border-white/5 bg-bg">
                <iframe
                  src="https://maps.google.com/maps?q=128+Keys+Road+Cheltenham+VIC+3192+Australia&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Munchies Kebab location map"
                />
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="py-20 bg-bg border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <FadeInSection>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground mb-4">
              Hungry? <span className="text-accent">Order now.</span>
            </h2>
            <p className="text-muted text-lg mb-8">
              Available on UberEats and DoorDash for delivery and pickup.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://www.ubereats.com/au/store/munchies-kebab/ibOWMAC-QzOvx0UlHpWqRQ"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95"
              >
                <ExternalLink className="w-4 h-4" />
                UberEats
              </a>
              <a
                href="https://www.doordash.com/store/munchies-kebab-cheltenham-25808405/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-surface hover:bg-surface-2 border border-white/10 text-foreground font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95"
              >
                <ExternalLink className="w-4 h-4" />
                DoorDash
              </a>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 bg-surface border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-display font-black text-foreground tracking-widest">
            MUNCHIES
          </p>
          <p className="text-muted text-sm text-center">
            128-130 Keys Road, Cheltenham VIC 3192
          </p>
          <p className="text-muted text-sm">
            © {new Date().getFullYear()} Munchies Kebab
          </p>
        </div>
      </footer>
    </main>
  );
}
