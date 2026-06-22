"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { SOCIAL_PROOF } from "@/lib/constants";
import { fadeUpVariant, staggerContainer } from "@/lib/utils";

export default function SocialProofSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-white">
      <motion.div
        className="max-w-[1280px] mx-auto px-6"
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div variants={fadeUpVariant}>
          <SectionTitle
            badge={SOCIAL_PROOF.badge}
            title="Des résultats concrets, des clients satisfaits"
            subtitle={SOCIAL_PROOF.subtitle}
          />
        </motion.div>

        {/* Client logos placeholder */}
        <motion.div
          variants={fadeUpVariant}
          className="mb-16 bg-surface-muted rounded-card p-10 border border-gray-100"
        >
          {/* [INTÉGRATION CLIENT] : Remplacer les placeholders par les vrais
              logos et témoignages fournis par QUALI-EXPERT */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="w-24 h-12 bg-gray-200/60 rounded-lg flex items-center justify-center text-xs text-text-muted font-medium"
              >
                Logo {i + 1}
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-text-muted mt-6">
            [LOGOS_CLIENTS — À compléter par QUALI-EXPERT]
          </p>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          variants={fadeUpVariant}
          className="grid md:grid-cols-3 gap-6"
        >
          {SOCIAL_PROOF.testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-surface-muted rounded-card p-7 border border-gray-100 hover:shadow-card transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={14} className="text-gold fill-gold" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-text-secondary text-sm leading-relaxed mb-6 italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center">
                  <span className="text-navy font-semibold text-xs">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-text-primary font-semibold text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-text-muted text-xs">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
