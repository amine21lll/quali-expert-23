"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HERO, CONTACT } from "@/lib/constants";
import { fadeUpVariant, staggerContainer } from "@/lib/utils";

function DiagnosticCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* Main card */}
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-7 border border-white/15 w-full max-w-[400px]">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald animate-pulse" />
          <span className="text-white/60 text-xs font-medium">
            {HERO.diagnosticCard.title}
          </span>
        </div>

        <div className="space-y-4">
          {HERO.diagnosticCard.bars.map((bar) => (
            <div key={bar.label}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-white/70 font-medium">{bar.label}</span>
                <span className="text-emerald-light font-semibold font-mono text-xs">
                  {bar.pct}%
                </span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-emerald to-emerald-light rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${bar.pct}%` }}
                  transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 pt-5 border-t border-white/10 flex items-center justify-between">
          <span className="text-white/50 text-xs">{HERO.diagnosticCard.counter}</span>
          <span className="flex items-center gap-1.5 text-xs text-emerald-light font-semibold">
            <CheckCircle2 size={13} />
            {HERO.diagnosticCard.badge}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0F1A3E 0%, #1A2A5E 50%, #243474 100%)",
      }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-[1280px] mx-auto px-6 py-20 w-full relative z-10">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-16 items-center">
          {/* Left column */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={fadeUpVariant}>
              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-xs font-semibold px-4 py-2 rounded-pill mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-light animate-pulse" />
                {HERO.badge}
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              variants={fadeUpVariant}
              className="text-4xl sm:text-5xl lg:text-[4rem] font-display font-extrabold text-white leading-[1.08] tracking-display mb-6"
            >
              {HERO.titleLine1}
              <br />
              {HERO.titleLine2}
              <br />
              <span className="text-emerald-light">{HERO.titleLine3}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUpVariant}
              className="text-lg text-white/60 leading-body mb-6 max-w-lg"
            >
              {HERO.subtitle}
            </motion.p>

            {/* Gold highlight */}
            <motion.div
              variants={fadeUpVariant}
              className="flex items-start gap-3 mb-8 px-4 py-3 bg-gold/10 border border-gold/20 rounded-button"
            >
              <div className="w-1 h-full min-h-[40px] bg-gold rounded-full flex-shrink-0" />
              <p className="text-gold-light text-sm font-semibold leading-relaxed">
                {HERO.goldHighlight}
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#contact" className="btn-primary text-base">
                {HERO.ctaPrimary}
                <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn-secondary text-base border-white text-white hover:bg-white hover:text-navy">
                {HERO.ctaSecondary}
              </a>
            </motion.div>

            {/* Norms strip */}
            <motion.div variants={fadeUpVariant} className="flex flex-wrap items-center gap-2">
              {HERO.normsStrip.map((norm) => (
                <span
                  key={norm}
                  className="text-xs font-medium text-white/50 bg-white/5 border border-white/10 px-3 py-1.5 rounded-pill"
                >
                  {norm}
                </span>
              ))}
              <a
                href="#services"
                className="text-xs text-emerald-light font-medium hover:text-emerald transition-colors"
              >
                {HERO.normsMore} →
              </a>
            </motion.div>
          </motion.div>

          {/* Right column */}
          <div className="hidden lg:flex items-center justify-center">
            <DiagnosticCard />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-white/40 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
