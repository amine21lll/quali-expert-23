"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PHILOSOPHY } from "@/lib/constants";
import SectionTitle from "@/components/ui/SectionTitle";
import { fadeUpVariant, staggerContainer } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export default function PhilosophySection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-navy-dark relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-emerald/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-emerald/5 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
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
            badge={PHILOSOPHY.badge}
            title={PHILOSOPHY.title}
            subtitle={PHILOSOPHY.subtitle}
            dark
            centered={false}
          />
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={fadeUpVariant}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {PHILOSOPHY.propositions.map((prop) => (
            <div
              key={prop.number}
              className="group border border-white/10 rounded-card p-6 hover:border-emerald/30 hover:bg-white/5 transition-all duration-300"
            >
              <div className="text-5xl font-display font-black text-white/5 group-hover:text-emerald/15 transition-colors duration-300 mb-4 leading-none">
                {prop.number}
              </div>
              <h3 className="font-display font-bold text-white text-base mb-3 group-hover:text-emerald-light transition-colors duration-300">
                {prop.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors duration-300">
                {prop.description}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={fadeUpVariant}
          className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/10 pt-12"
        >
          <div>
            <p className="text-white font-display font-semibold text-xl mb-1">
              Prêt à structurer votre organisation ?
            </p>
            <p className="text-gray-500 text-sm">
              Prenez 30 minutes. Repartez avec un plan d&apos;action concret.
            </p>
          </div>
          <a href="#contact" className="btn-primary whitespace-nowrap">
            Demander un diagnostic
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
