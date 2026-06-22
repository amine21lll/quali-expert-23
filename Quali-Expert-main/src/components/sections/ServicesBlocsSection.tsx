"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ClipboardList, Search, UtensilsCrossed, FileCheck, Globe, CheckCircle2 } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { SERVICES_BLOCS } from "@/lib/constants";
import { fadeUpVariant, staggerContainer } from "@/lib/utils";

const blockIcons: Record<string, React.ElementType> = {
  ClipboardList, Search, UtensilsCrossed, FileCheck, Globe,
};

export default function ServicesBlocsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Subtle Background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-navy rounded-full blur-3xl" />
      </div>

      <motion.div
        className="max-w-[1280px] mx-auto px-6 relative z-10"
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div variants={fadeUpVariant}>
          <SectionTitle
            badge={SERVICES_BLOCS.badge}
            title={SERVICES_BLOCS.title}
            subtitle={SERVICES_BLOCS.subtitle}
          />
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES_BLOCS.blocs.map((bloc, index) => {
            const Icon = blockIcons[bloc.icon] ?? ClipboardList;
            return (
              <div
                key={bloc.title}
                className="bg-surface-muted border border-gray-100 rounded-card p-8 hover:border-emerald/30 hover:shadow-card-hover transition-all duration-300 group relative overflow-hidden"
              >
                {/* Decorative background element */}
                <div className="absolute -right-6 -top-6 w-24 h-24 bg-emerald/5 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 group-hover:text-emerald transition-all duration-300">
                    <Icon size={24} className="text-navy group-hover:text-emerald transition-colors" />
                  </div>
                  
                  <h3 className="font-display font-bold text-text-primary text-xl mb-5 leading-tight">
                    {bloc.title}
                  </h3>
                  
                  <ul className="space-y-3">
                    {bloc.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="text-emerald-light flex-shrink-0 mt-0.5" />
                        <span className="text-text-secondary text-sm font-medium">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
