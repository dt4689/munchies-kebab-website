"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, Phone, ExternalLink } from "lucide-react";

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
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.55, delay, ease: [0.4, 0, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const hours = [
  { day: "Monday", hours: "Closed", closed: true },
  { day: "Tuesday", hours: "5:30 pm – 3:00 am", closed: false },
  { day: "Wednesday", hours: "5:30 pm – 3:00 am", closed: false },
  { day: "Thursday", hours: "5:30 pm – 3:00 am", closed: false },
  { day: "Friday", hours: "5:30 pm – 4:00 am", closed: false },
  { day: "Saturday", hours: "5:30 pm – 4:00 am", closed: false },
  { day: "Sunday", hours: "5:00 pm – 3:00 am", closed: false },
];

const currentDay = new Date().toLocaleDateString("en-AU", { weekday: "long" });

export default function FindUsPage() {
  return (
    <main className="pt-16 min-h-screen bg-bg">
      {/* Header */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(232,82,26,0.1) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-accent text-sm font-semibold tracking-widest uppercase mb-3"
          >
            Location & Hours
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display font-black text-5xl sm:text-6xl md:text-7xl text-foreground mb-6"
          >
            Find Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="text-muted text-lg max-w-md mx-auto"
          >
            We&apos;re in Cheltenham, open most nights until 3 or 4am.
            Come find us.
          </motion.p>
        </div>
      </section>

      {/* Map + Info */}
      <section className="pb-16 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Map */}
            <FadeInSection>
              <div className="rounded-3xl overflow-hidden border border-white/5 bg-surface h-96 lg:h-[520px]">
                <iframe
                  src="https://maps.google.com/maps?q=128+Keys+Road+Cheltenham+VIC+3192+Australia&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    filter: "invert(0.9) hue-rotate(180deg) saturate(0.8)",
                  }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Munchies Kebab on Google Maps"
                />
              </div>
              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://maps.google.com/?q=128+Keys+Road+Cheltenham+VIC+3192"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-6 py-3 rounded-full transition-all hover:scale-105 active:scale-95 text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open in Google Maps
                </a>
                <a
                  href="https://maps.apple.com/?address=128+Keys+Road+Cheltenham+VIC+3192"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-surface border border-white/10 text-foreground font-semibold px-6 py-3 rounded-full transition-all text-sm"
                >
                  <MapPin className="w-4 h-4" />
                  Open in Apple Maps
                </a>
              </div>
            </FadeInSection>

            {/* Info cards */}
            <div className="space-y-5">
              {/* Address */}
              <FadeInSection delay={0.1}>
                <div className="bg-surface rounded-3xl p-6 border border-white/5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-accent/15 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-foreground text-lg mb-1">
                        Address
                      </h3>
                      <p className="text-muted leading-relaxed">
                        128-130 Keys Road
                        <br />
                        Cheltenham VIC 3192
                        <br />
                        Melbourne, Australia
                      </p>
                    </div>
                  </div>
                </div>
              </FadeInSection>

              {/* Phone */}
              <FadeInSection delay={0.15}>
                <div className="bg-surface rounded-3xl p-6 border border-white/5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-accent/15 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-foreground text-lg mb-1">
                        Phone
                      </h3>
                      <p className="text-muted">
                        Call ahead or order online for the fastest service.
                      </p>
                    </div>
                  </div>
                </div>
              </FadeInSection>

              {/* Hours */}
              <FadeInSection delay={0.2}>
                <div className="bg-surface rounded-3xl p-6 border border-white/5">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-accent/15 flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-foreground text-lg">
                        Opening Hours
                      </h3>
                      <p className="text-muted text-sm">We&apos;re up late so you don&apos;t have to go to bed hungry</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {hours.map((row) => (
                      <div
                        key={row.day}
                        className={`flex items-center justify-between py-2.5 px-3 rounded-xl transition-colors ${
                          row.day === currentDay
                            ? "bg-accent/10 border border-accent/20"
                            : "border border-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {row.day === currentDay && (
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                          )}
                          <span
                            className={`text-sm font-medium ${
                              row.day === currentDay
                                ? "text-foreground font-bold"
                                : "text-muted"
                            }`}
                          >
                            {row.day}
                            {row.day === currentDay && (
                              <span className="ml-2 text-accent text-xs font-semibold">
                                Today
                              </span>
                            )}
                          </span>
                        </div>
                        <span
                          className={`text-sm font-medium ${
                            row.closed
                              ? "text-muted/50"
                              : row.day === currentDay
                              ? "text-accent font-bold"
                              : "text-foreground"
                          }`}
                        >
                          {row.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeInSection>

              {/* Order online */}
              <FadeInSection delay={0.3}>
                <div className="bg-accent/10 border border-accent/20 rounded-3xl p-6">
                  <h3 className="font-display font-bold text-foreground text-lg mb-2">
                    Order for Delivery
                  </h3>
                  <p className="text-muted text-sm mb-4">
                    Can&apos;t make it in? Get Munchies delivered straight to your door.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="https://www.ubereats.com/au/store/munchies-kebab/ibOWMAC-QzOvx0UlHpWqRQ"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-5 py-2.5 rounded-full transition-all text-sm"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      UberEats
                    </a>
                    <a
                      href="https://www.doordash.com/store/munchies-kebab-cheltenham-25808405/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-bg border border-white/10 text-foreground font-semibold px-5 py-2.5 rounded-full transition-all text-sm"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      DoorDash
                    </a>
                  </div>
                </div>
              </FadeInSection>
            </div>
          </div>
        </div>
      </section>

      {/* Getting here tips */}
      <section className="py-16 bg-surface border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-10">
            <h2 className="font-display font-black text-3xl sm:text-4xl text-foreground">
              Getting Here
            </h2>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: "🚗",
                title: "By Car",
                text: "Parking available on Keys Road and surrounding streets. We're easy to find off the Nepean Highway.",
              },
              {
                icon: "🚌",
                title: "By Public Transport",
                text: "Cheltenham train station is a short walk away. Multiple bus routes also service Keys Road.",
              },
              {
                icon: "🚲",
                title: "On Foot",
                text: "Walking distance from Cheltenham CBD and the surrounding residential streets. Follow your nose.",
              },
            ].map((tip, i) => (
              <FadeInSection key={tip.title} delay={i * 0.1}>
                <div className="bg-bg rounded-2xl p-6 border border-white/5 text-center">
                  <div className="text-4xl mb-3">{tip.icon}</div>
                  <h3 className="font-display font-bold text-foreground text-lg mb-2">
                    {tip.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">{tip.text}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8 bg-bg border-t border-white/5">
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
