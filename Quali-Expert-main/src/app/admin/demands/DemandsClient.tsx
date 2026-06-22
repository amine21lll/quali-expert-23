"use client";

import { motion } from "framer-motion";
import { ListTodo, ShieldCheck, AlertCircle, Clock, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function DemandsClient({
  demandes,
}: {
  demandes: {
    type: string;
    count: number;
    normes: string;
    urgence: string;
    lastActivity: Date;
  }[];
}) {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.06 },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
  };

  const urgencyColor = (urgence: string) => {
    const u = urgence.toLowerCase();
    if (u.includes("immédiat") || u.includes("urgent")) return "bg-red-50 text-red-700 border-red-200";
    if (u.includes("court")) return "bg-orange-50 text-orange-700 border-orange-200";
    if (u.includes("moyen")) return "bg-yellow-50 text-yellow-700 border-yellow-200";
    return "bg-blue-50 text-blue-700 border-blue-200";
  };

  return (
    <motion.div
      variants={containerVars}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
    >
      {demandes.map((demande) => (
        <motion.div
          key={demande.type}
          variants={itemVars}
          className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center border border-indigo-100 shadow-sm shrink-0">
              <ListTodo className="w-6 h-6 text-indigo-600" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-slate-800 leading-tight">{demande.type}</h3>
              <div className="flex items-center gap-1.5 mt-1 text-sm text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="truncate">{demande.normes}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <ArrowRight className="w-4 h-4 text-slate-400" />
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">Demandes</p>
                <p className="text-sm font-bold text-slate-800">{demande.count}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-400" />
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">Dernière</p>
                <p className="text-sm font-bold text-slate-800">
                  {format(new Date(demande.lastActivity), "d MMM", { locale: fr })}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-slate-400" />
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${urgencyColor(
                demande.urgence
              )}`}
            >
              {demande.urgence}
            </span>
          </div>
        </motion.div>
      ))}

      {demandes.length === 0 && (
        <motion.div
          variants={itemVars}
          className="col-span-full flex flex-col items-center justify-center py-20 text-slate-400"
        >
          <ListTodo className="w-12 h-12 mb-4 opacity-40" />
          <p className="text-lg font-semibold">Aucune demande</p>
          <p className="text-sm mt-1">Les demandes apparaîtront lorsque des prospects seront créés.</p>
        </motion.div>
      )}
    </motion.div>
  );
}
