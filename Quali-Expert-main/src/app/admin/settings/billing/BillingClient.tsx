"use client";

import { motion } from "framer-motion";
import { Wallet, CreditCard, Receipt, CheckCircle2, Zap, ArrowRight } from "lucide-react";

export default function BillingClient({
  settings,
}: {
  settings: { key: string; value: string }[];
}) {
  const itemVars = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
  };

  const planFeatures = [
    "Diagnostics illimités",
    "Rapports PDF exportables",
    "Support prioritaire",
    "Tableau de bord avancé",
  ];

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.08 } },
      }}
      className="grid grid-cols-1 lg:grid-cols-3 gap-6"
    >
      {/* Current plan */}
      <motion.div variants={itemVars} className="lg:col-span-2">
        <div className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-elevation-1">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center border border-emerald-100">
                <Zap className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Plan Professionnel</h3>
                <p className="text-sm text-slate-500">Facturation annuelle</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-black text-slate-800">199 €</p>
              <p className="text-sm text-slate-500">/an</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {planFeatures.map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 pt-5 border-t border-slate-100">
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-semibold hover:bg-slate-700 transition-colors">
              <CreditCard className="w-4 h-4" />
              Modifier le paiement
            </button>
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200/60 text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-colors">
              <ArrowRight className="w-4 h-4" />
              Changer de plan
            </button>
          </div>
        </div>
      </motion.div>

      {/* Summary card */}
      <motion.div variants={itemVars} className="lg:col-span-1">
        <div className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-elevation-1 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100">
              <Wallet className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-bold text-slate-800">Résumé</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 font-medium">Prochaine facture</span>
              <span className="font-bold text-slate-800">—</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 font-medium">Méthode de paiement</span>
              <span className="font-bold text-slate-800">—</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 font-medium">Statut</span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                Actif
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Invoices */}
      <motion.div variants={itemVars} className="lg:col-span-3">
        <div className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-elevation-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center border border-indigo-100">
              <Receipt className="w-5 h-5 text-indigo-600" />
            </div>
            <h3 className="font-bold text-slate-800">Historique des factures</h3>
          </div>

          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <Receipt className="w-12 h-12 mb-4 opacity-40" />
            <p className="text-lg font-semibold">Aucune facture</p>
            <p className="text-sm mt-1">Vos factures apparaîtront ici après votre premier paiement.</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
