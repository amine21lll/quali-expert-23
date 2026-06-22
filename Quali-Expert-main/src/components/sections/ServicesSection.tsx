"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Factory, Wheat, Globe, Sparkles,
  Award, Leaf, ShieldCheck, Users,
  UtensilsCrossed, Store,
  BadgeCheck, MapPin, FileCheck,
  ClipboardCheck, ShieldAlert, FlaskConical
} from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import ServiceCard from "@/components/ui/ServiceCard";
import Badge from "@/components/ui/Badge";
import { SERVICE_POLES } from "@/lib/constants";
import { fadeUpVariant, staggerContainer } from "@/lib/utils";

const lucideIcons: Record<string, React.ElementType> = {
  Factory, Wheat, Globe, Sparkles,
  Award, Leaf, ShieldCheck, Users,
  UtensilsCrossed, Store,
  BadgeCheck, MapPin, FileCheck,
  ClipboardCheck, ShieldAlert, FlaskConical,
};

const tabIcons: Record<string, React.ElementType> = {
  Factory, UtensilsCrossed, Globe, Sparkles,
};

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState(SERVICE_POLES[0].id);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const activePole = SERVICE_POLES.find((p) => p.id === activeTab) ?? SERVICE_POLES[0];

  return (
    <section ref={ref} id="services" className="py-20 md:py-28 bg-surface-muted">
      <motion.div
        className="max-w-[1280px] mx-auto px-6"
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div variants={fadeUpVariant}>
          <SectionTitle
            badge="NOS SERVICES"
            title="4 pôles d'expertise pour votre certification"
            subtitle="Du management QHSE aux labels nationaux, nous couvrons l'ensemble de vos besoins en certification et conformité."
          />
        </motion.div>

        {/* Tabs */}
        <motion.div
          variants={fadeUpVariant}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {SERVICE_POLES.map((pole) => {
            const TabIcon = tabIcons[pole.icon] ?? Factory;
            const isActive = activeTab === pole.id;
            return (
              <button
                key={pole.id}
                onClick={() => setActiveTab(pole.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-button text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-navy text-white shadow-lg"
                    : "bg-white text-text-secondary hover:bg-surface-subtle border border-gray-200"
                }`}
                aria-pressed={isActive}
              >
                <TabIcon size={16} />
                {pole.label}
                {pole.badge && isActive && (
                  <Badge variant="gold" className="ml-1 text-[10px]">
                    {pole.badge}
                  </Badge>
                )}
              </button>
            );
          })}
        </motion.div>

        {/* Active tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {activePole.services.map((service) => {
              const Icon = lucideIcons[service.icon] ?? Award;
              return (
                <ServiceCard
                  key={service.name}
                  icon={<Icon size={22} />}
                  name={service.name}
                  fullName={service.fullName}
                  value={service.value}
                  sectors={service.sectors}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
