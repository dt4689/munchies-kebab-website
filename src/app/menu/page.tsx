"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";
import { menuCategories } from "@/data/menu";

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
      transition={{ duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredCategories =
    activeCategory === "all"
      ? menuCategories
      : menuCategories.filter((c) => c.id === activeCategory);

  const allItems = menuCategories.flatMap((c) =>
    c.items.map((item) => ({ ...item, categoryLabel: c.label }))
  );
  const popularItems = allItems.filter((item) => item.popular);

  return (
    <main className="pt-16 min-h-screen bg-bg">
      {/* Header */}
      <section className="relative py-20 bg-bg overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(232,82,26,0.1) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-accent text-sm font-semibold tracking-widest uppercase mb-3"
          >
            128-130 Keys Road, Cheltenham
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display font-black text-5xl sm:text-6xl md:text-7xl text-foreground mb-6"
          >
            The Menu
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="text-muted text-lg max-w-md mx-auto mb-10"
          >
            Everything handcrafted, every order made fresh. Pick your poison.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <a
              href="https://www.ubereats.com/au/store/munchies-kebab/ibOWMAC-QzOvx0UlHpWqRQ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-6 py-3 rounded-full transition-all hover:scale-105 active:scale-95 text-sm"
            >
              <ExternalLink className="w-4 h-4" />
              Order on UberEats
            </a>
            <a
              href="https://www.doordash.com/store/munchies-kebab-cheltenham-25808405/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-surface border border-white/10 text-foreground font-semibold px-6 py-3 rounded-full transition-all hover:scale-105 active:scale-95 text-sm"
            >
              <ExternalLink className="w-4 h-4" />
              Order on DoorDash
            </a>
          </motion.div>
        </div>
      </section>

      {/* Category filter tabs */}
      <div className="sticky top-16 z-40 bg-bg/95 backdrop-blur-md border-b border-white/5 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <button
              onClick={() => setActiveCategory("all")}
              className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                activeCategory === "all"
                  ? "bg-accent text-white"
                  : "bg-surface text-muted hover:text-foreground border border-white/5"
              }`}
            >
              All
            </button>
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat.id
                    ? "bg-accent text-white"
                    : "bg-surface text-muted hover:text-foreground border border-white/5"
                }`}
              >
                <span>{cat.emoji}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Popular items highlight */}
        {activeCategory === "all" && (
          <FadeInSection className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <Star className="w-5 h-5 fill-accent-warm text-accent-warm" />
              <h2 className="font-display font-black text-2xl text-foreground">
                Customer Favourites
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {popularItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="bg-surface rounded-2xl p-5 border border-accent/20 relative overflow-hidden group hover:-translate-y-0.5 transition-transform"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full -translate-y-8 translate-x-8" />
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                          Popular
                        </span>
                        <span className="text-xs text-muted">
                          {item.categoryLabel}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-foreground text-lg">
                        {item.name}
                      </h3>
                    </div>
                    <span className="text-accent font-bold text-lg ml-3 shrink-0">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-muted text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </FadeInSection>
        )}

        {/* Category sections */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-14"
          >
            {filteredCategories.map((category, catIdx) => (
              <FadeInSection key={category.id} delay={catIdx * 0.05}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl">{category.emoji}</span>
                  <h2 className="font-display font-black text-3xl text-foreground">
                    {category.label}
                  </h2>
                  <div className="flex-1 h-px bg-white/5 ml-2" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {category.items.map((item, itemIdx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: catIdx * 0.05 + itemIdx * 0.06,
                        duration: 0.4,
                      }}
                      className="group flex items-stretch bg-surface hover:bg-surface-2 rounded-2xl overflow-hidden border border-white/5 hover:border-accent/20 transition-all cursor-default"
                    >
                      <div className="flex-1 min-w-0 p-5">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-display font-bold text-foreground text-base">
                              {item.name}
                            </h3>
                            {item.popular && (
                              <span className="shrink-0 text-xs font-bold text-accent-warm bg-accent-warm/10 px-2 py-0.5 rounded-full">
                                ★ Popular
                              </span>
                            )}
                          </div>
                          <span className="font-display font-bold text-accent text-base shrink-0">
                            ${item.price.toFixed(2)}
                          </span>
                        </div>
                        <p className="text-muted text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <div className="w-20 shrink-0 relative overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-surface/40 to-transparent" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </FadeInSection>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Order CTA */}
      <section className="py-16 bg-surface border-t border-white/5">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <FadeInSection>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-foreground mb-3">
              Ready to order?
            </h2>
            <p className="text-muted mb-8">
              Available for delivery and pickup on UberEats and DoorDash.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://www.ubereats.com/au/store/munchies-kebab/ibOWMAC-QzOvx0UlHpWqRQ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95"
              >
                <ExternalLink className="w-4 h-4" />
                UberEats
              </a>
              <a
                href="https://www.doordash.com/store/munchies-kebab-cheltenham-25808405/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-bg border border-white/10 text-foreground font-semibold px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95"
              >
                <ExternalLink className="w-4 h-4" />
                DoorDash
              </a>
            </div>
          </FadeInSection>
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
