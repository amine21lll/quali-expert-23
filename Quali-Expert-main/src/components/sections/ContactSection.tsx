"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Send, CheckCircle2, AlertCircle, Phone, Mail, MapPin, MessageCircle, Lock,
} from "lucide-react";
import {
  CONTACT, FORM_SECTEURS, FORM_BESOINS, FORM_NORMES, FORM_TAILLES, FORM_URGENCES, CTA
} from "@/lib/constants";
import { fadeUpVariant, staggerContainer } from "@/lib/utils";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactSection() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [selectedBesoins, setSelectedBesoins] = useState<string[]>([]);
  const [selectedNormes, setSelectedNormes] = useState<string[]>([]);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const toggleItem = (item: string, list: string[], setter: (v: string[]) => void) => {
    setter(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          besoins: selectedBesoins,
          normes: selectedNormes,
        }),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
        setSelectedBesoins([]);
        setSelectedNormes([]);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section ref={ref} id="contact" className="py-20 md:py-28 bg-surface-muted">
      <motion.div
        className="max-w-[1280px] mx-auto px-6"
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <div className="grid lg:grid-cols-[2fr_3fr] gap-12">
          {/* Left: Info */}
          <motion.div variants={fadeUpVariant}>
            <span className="section-badge">CONTACT</span>
            <h2 className="section-title mb-4">Parlons de votre certification.</h2>
            <p className="text-text-secondary text-lg leading-body mb-10">
              Diagnostic personnalisé · 30 minutes · Sans engagement
            </p>

            <div className="space-y-5 mb-10">
              <a
                href={CONTACT.phoneTel}
                className="flex items-center gap-4 text-text-primary font-semibold hover:text-emerald transition-colors group"
                aria-label={`Appeler ${CONTACT.phone}`}
              >
                <div className="w-11 h-11 rounded-xl bg-emerald/10 flex items-center justify-center group-hover:bg-emerald/20 transition-colors">
                  <Phone size={18} className="text-emerald" />
                </div>
                {CONTACT.phone}
              </a>

              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-text-primary font-semibold hover:text-[#25D366] transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#25D366]/10 flex items-center justify-center group-hover:bg-[#25D366]/20 transition-colors">
                  <MessageCircle size={18} className="text-[#25D366]" />
                </div>
                WhatsApp direct
              </a>

              <a
                href={CONTACT.emailHref}
                className="flex items-center gap-4 text-text-primary font-semibold hover:text-emerald transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald/10 flex items-center justify-center group-hover:bg-emerald/20 transition-colors">
                  <Mail size={18} className="text-emerald" />
                </div>
                {CONTACT.email}
              </a>

              <div className="flex items-center gap-4 text-text-secondary">
                <div className="w-11 h-11 rounded-xl bg-surface-subtle flex items-center justify-center">
                  <MapPin size={18} className="text-text-muted" />
                </div>
                {CONTACT.location}
              </div>
            </div>

            {/* Google Maps */}
            <div className="rounded-card overflow-hidden border border-gray-200">
              <iframe
                src={CONTACT.mapEmbedUrl}
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation QUALI-EXPERT — Casablanca, Maroc"
              />
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div variants={fadeUpVariant}>
            <div className="bg-white rounded-2xl shadow-card p-8 md:p-10 border border-gray-100">
              {status === "success" ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={32} className="text-emerald" />
                  </div>
                  <h3 className="font-display font-bold text-text-primary text-2xl mb-3">
                    Demande reçue
                  </h3>
                  <p className="text-text-secondary mb-8 max-w-sm mx-auto">
                    Un expert QUALI-EXPERT analyse votre dossier et vous contactera sous 24 heures ouvrées.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="btn-secondary text-sm"
                  >
                    Envoyer une autre demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name row */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="nom" className="text-xs font-semibold text-text-primary mb-1.5 block uppercase tracking-wide">
                        Nom *
                      </label>
                      <input id="nom" name="nom" type="text" required placeholder="Votre nom" className="input-field" />
                    </div>
                    <div>
                      <label htmlFor="prenom" className="text-xs font-semibold text-text-primary mb-1.5 block uppercase tracking-wide">
                        Prénom *
                      </label>
                      <input id="prenom" name="prenom" type="text" required placeholder="Votre prénom" className="input-field" />
                    </div>
                  </div>

                  {/* Company + Email */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="entreprise" className="text-xs font-semibold text-text-primary mb-1.5 block uppercase tracking-wide">
                        Entreprise *
                      </label>
                      <input id="entreprise" name="entreprise" type="text" required placeholder="Nom de l'entreprise" className="input-field" />
                    </div>
                    <div>
                      <label htmlFor="email" className="text-xs font-semibold text-text-primary mb-1.5 block uppercase tracking-wide">
                        Email *
                      </label>
                      <input id="email" name="email" type="email" required placeholder="votre@email.com" className="input-field" />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="telephone" className="text-xs font-semibold text-text-primary mb-1.5 block uppercase tracking-wide">
                      Téléphone *
                    </label>
                    <div className="flex gap-3">
                      <div className="w-14 h-[46px] bg-surface-subtle border border-gray-200 rounded-input flex items-center justify-center text-text-muted flex-shrink-0">
                        <Phone size={18} />
                      </div>
                      <input id="telephone" name="telephone" type="tel" required placeholder="+212 6XX XXX XXX" className="input-field flex-1" />
                    </div>
                  </div>

                  {/* Secteur */}
                  <div>
                    <label htmlFor="secteur" className="text-xs font-semibold text-text-primary mb-1.5 block uppercase tracking-wide">
                      Secteur d&apos;activité *
                    </label>
                    <select id="secteur" name="secteur" required className="input-field">
                      <option value="">Sélectionnez votre secteur</option>
                      {FORM_SECTEURS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  {/* Besoins */}
                  <div>
                    <label className="text-xs font-semibold text-text-primary mb-3 block uppercase tracking-wide">
                      Nature du besoin *
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {FORM_BESOINS.map((besoin) => (
                        <label key={besoin} className="flex items-center gap-2.5 cursor-pointer group px-3 py-2.5 rounded-button border border-gray-200 hover:border-emerald/30 transition-colors">
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={selectedBesoins.includes(besoin)}
                            onChange={() => toggleItem(besoin, selectedBesoins, setSelectedBesoins)}
                          />
                          <div className={`w-4 h-4 rounded border-2 transition-all flex items-center justify-center flex-shrink-0 ${
                            selectedBesoins.includes(besoin) ? "bg-emerald border-emerald" : "border-gray-300 group-hover:border-emerald"
                          }`}>
                            {selectedBesoins.includes(besoin) && <CheckCircle2 size={10} className="text-white" />}
                          </div>
                          <span className={`text-sm ${selectedBesoins.includes(besoin) ? "text-text-primary font-semibold" : "text-text-secondary"}`}>
                            {besoin}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Normes */}
                  <div>
                    <label className="text-xs font-semibold text-text-primary mb-3 block uppercase tracking-wide">
                      Norme(s) concernée(s)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {FORM_NORMES.map((norme) => (
                        <label key={norme} className="flex items-center gap-2.5 cursor-pointer group px-3 py-2 rounded-button border border-gray-200 hover:border-emerald/30 transition-colors">
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={selectedNormes.includes(norme)}
                            onChange={() => toggleItem(norme, selectedNormes, setSelectedNormes)}
                          />
                          <div className={`w-4 h-4 rounded border-2 transition-all flex items-center justify-center flex-shrink-0 ${
                            selectedNormes.includes(norme) ? "bg-emerald border-emerald" : "border-gray-300 group-hover:border-emerald"
                          }`}>
                            {selectedNormes.includes(norme) && <CheckCircle2 size={10} className="text-white" />}
                          </div>
                          <span className={`text-xs ${selectedNormes.includes(norme) ? "text-text-primary font-semibold" : "text-text-secondary"}`}>
                            {norme}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Taille + Urgence */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="taille" className="text-xs font-semibold text-text-primary mb-1.5 block uppercase tracking-wide">
                        Taille de l&apos;entreprise
                      </label>
                      <select id="taille" name="taille" className="input-field">
                        <option value="">Effectif</option>
                        {FORM_TAILLES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="urgence" className="text-xs font-semibold text-text-primary mb-1.5 block uppercase tracking-wide">
                        Urgence
                      </label>
                      <select id="urgence" name="urgence" className="input-field">
                        <option value="">Délai souhaité</option>
                        {FORM_URGENCES.map((u) => (
                          <option key={u} value={u}>{u}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="text-xs font-semibold text-text-primary mb-1.5 block uppercase tracking-wide">
                      Message libre
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Décrivez brièvement votre contexte et vos objectifs"
                      className="input-field resize-none"
                    />
                  </div>

                  {/* Error */}
                  {status === "error" && (
                    <div className="flex items-center gap-2.5 p-4 bg-red-50 border border-red-200 rounded-button text-sm text-red-600">
                      <AlertCircle size={16} className="flex-shrink-0" />
                      Une erreur est survenue. Veuillez réessayer ou nous contacter directement.
                    </div>
                  )}

                  {/* Submit */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="btn-primary flex-1 justify-center text-base py-4"
                    >
                      {status === "loading" ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send size={18} />
                          {CTA.primary}
                        </>
                      )}
                    </button>
                    <a
                      href={CONTACT.phoneTel}
                      className="btn-secondary flex-1 justify-center text-base py-4 border-gray-200 hover:border-emerald/30 hover:bg-emerald/5 transition-colors"
                    >
                      <Phone size={18} />
                      {CTA.secondary}
                    </a>
                  </div>

                  {/* Trust note */}
                  <p className="flex items-center justify-center gap-2 text-xs text-text-muted text-center">
                    <Lock size={12} />
                    Diagnostic orienté décision. Aucune démarche commerciale agressive. Engagement contractuel de résultats.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
