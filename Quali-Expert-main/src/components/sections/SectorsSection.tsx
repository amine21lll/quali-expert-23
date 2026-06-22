"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Factory, Wheat, HardHat, Handshake, Landmark, FlaskConical,
} from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { SECTORS } from "@/lib/constants";
import { fadeUpVariant, staggerContainer } from "@/lib/utils";

const sectorIcons: Record<string, React.ElementType> = {
  Factory, Wheat, HardHat, Handshake, Landmark, FlaskConical,
};

const accentColors = [
  "from-emerald/10 to-emerald/5 border-emerald/20 hover:border-emerald/40",
  "from-gold/10 to-gold/5 border-gold/20 hover:border-gold/40",
  "from-navy/10 to-navy/5 border-navy/20 hover:border-navy/40",
  "from-emerald/10 to-emerald/5 border-emerald/20 hover:border-emerald/40",
  "from-navy/10 to-navy/5 border-navy/20 hover:border-navy/40",
  "from-gold/10 to-gold/5 border-gold/20 hover:border-gold/40",
];

const iconColors = [
  "text-emerald",
  "text-gold",
  "text-navy",
  "text-emerald",
  "text-navy",
  "text-gold",
];

export default function SectorsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} id="secteurs" className="py-20 md:py-28 bg-white">
      <motion.div
        className="max-w-[1280px] mx-auto px-6"
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div variants={fadeUpVariant}>
          <SectionTitle
            badge="SECTEURS"
            title="Nous intervenons dans tous vos secteurs"
            subtitle="De la TPE rurale à l'administration publique, notre méthode s'adapte à votre réalité terrain."
          />
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SECTORS.map((sector, index) => {
            const Icon = sectorIcons[sector.icon] ?? Factory;
            return (
              <div
                key={sector.name}
                className={`bg-gradient-to-br ${accentColors[index]} border rounded-card p-7 hover:shadow-card-hover transition-all duration-300 group`}
              >
                <div className={`w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} className={iconColors[index]} />
                </div>
                <h3 className="font-display font-bold text-text-primary text-base mb-2">
                  {sector.name}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {sector.description}
                </p>
              </div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
