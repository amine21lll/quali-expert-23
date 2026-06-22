"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import StatCounter from "@/components/ui/StatCounter";
import { STATS } from "@/lib/constants";
import { staggerContainer, fadeUpVariant } from "@/lib/utils";

export default function StatsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-20 bg-surface-muted">
      <motion.div
        className="max-w-[1280px] mx-auto px-6"
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div
          variants={fadeUpVariant}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0"
        >
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`${
                index < STATS.length - 1
                  ? "md:border-r md:border-gray-200"
                  : ""
              } px-4`}
            >
              <StatCounter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                context={stat.context}
              />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
