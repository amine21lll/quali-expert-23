"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, PenTool, Rocket, TrendingUp, ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { METHOD_STEPS } from "@/lib/constants";
import { fadeUpVariant, staggerContainer } from "@/lib/utils";

const stepIcons: Record<string, React.ElementType> = {
  Search, PenTool, Rocket, TrendingUp,
};

export default function MethodSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section
      ref={ref}
      id="methode"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0F1A3E 0%, #1A2A5E 100%)",
      }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <motion.div
        className="max-w-[1280px] mx-auto px-6 relative z-10"
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div variants={fadeUpVariant}>
          <SectionTitle
            badge="NOTRE MÉTHODE"
            title="Une approche en 4 étapes éprouvée"
            subtitle="Méthode structurée pour obtenir votre certification dans les meilleurs délais, sans bureaucratie inutile."
            dark
          />
        </motion.div>

        {/* Steps */}
        <motion.div variants={fadeUpVariant} className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-emerald/30 to-transparent" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {METHOD_STEPS.map((step, index) => {
              const Icon = stepIcons[step.icon] ?? Search;
              return (
                <div key={step.title} className="relative group text-center lg:text-left">
                  {/* Step number + icon */}
                  <div className="flex flex-col items-center lg:items-start gap-3 mb-5">
                    <div className="relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald to-emerald-dark flex items-center justify-center shadow-lg shadow-emerald/20 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={22} className="text-white" />
                    </div>
                    <span className="text-5xl font-display font-black text-white/5 group-hover:text-emerald/15 transition-colors duration-300 leading-none">
                      {step.number}
                    </span>
                  </div>

                  <span className="text-xs text-emerald-light font-semibold uppercase tracking-wide block mb-1">
                    {step.subtitle}
                  </span>
                  <h3 className="font-display font-bold text-white text-xl mb-3">
                    {step.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-4">
                    {step.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 bg-white/5 border border-white/10 px-3 py-1.5 rounded-pill">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-light" />
                    {step.duration}
                  </span>

                  {/* Arrow */}
                  {index < METHOD_STEPS.length - 1 && (
                    <div className="hidden lg:block absolute top-8 -right-4 z-10 text-emerald/40 text-xl">
                      →
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div variants={fadeUpVariant} className="mt-16 text-center">
          <a href="#contact" className="btn-primary text-base">
            Démarrer par un diagnostic gratuit
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
