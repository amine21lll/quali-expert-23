"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ClipboardCheck, Target, Handshake, ArrowRight, Building2, Award } from "lucide-react";
import { COMMITMENT } from "@/lib/constants";
import { fadeUpVariant, staggerContainer } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  ClipboardCheck,
  Target,
  Handshake,
  Building2,
  Award,
};

export default function ContractualCommitment() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section
      ref={ref}
      className="py-20 md:py-28 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1A2A5E 0%, #0F1A3E 100%)",
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        className="max-w-[1280px] mx-auto px-6 relative z-10"
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <motion.div variants={fadeUpVariant}>
            <span className="section-badge-gold">{COMMITMENT.badge}</span>
          </motion.div>

          {/* Title */}
          <motion.h2
            variants={fadeUpVariant}
            className="section-title-white mb-6"
          >
            {COMMITMENT.title}
          </motion.h2>

          {/* Text */}
          <motion.p
            variants={fadeUpVariant}
            className="text-lg text-white/60 leading-body mb-12 max-w-2xl mx-auto"
          >
            {COMMITMENT.text}
          </motion.p>
        </div>

        {/* 3 Pillars */}
        <motion.div
          variants={fadeUpVariant}
          className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12"
        >
          {COMMITMENT.pillars.map((pillar) => {
            const Icon = iconMap[pillar.icon] || Target;
            return (
              <div
                key={pillar.title}
                className="text-center p-8 rounded-card bg-white/5 border border-white/10 hover:border-gold/30 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={24} className="text-gold" />
                </div>
                <h3 className="text-white font-semibold text-base mb-2">
                  {pillar.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div variants={fadeUpVariant} className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-gold font-semibold hover:gap-3 transition-all duration-200"
          >
            {COMMITMENT.cta}
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
