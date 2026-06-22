"use client";

import { motion } from "framer-motion";
import { Building2, Mail, Users, Calendar } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function CompaniesClient({
  companies,
}: {
  companies: {
    name: string;
    contactCount: number;
    lastContact: Date;
    status: string;
    email: string;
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

  return (
    <motion.div
      variants={containerVars}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
    >
      {companies.map((company) => (
        <motion.div
          key={company.name}
          variants={itemVars}
          className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100 shadow-sm shrink-0">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-slate-800 truncate">{company.name}</h3>
              <div className="flex items-center gap-1.5 mt-1 text-sm text-slate-500">
                <Mail className="w-3.5 h-3.5" />
                <span className="truncate">{company.email}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-400" />
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">Contacts</p>
                <p className="text-sm font-bold text-slate-800">{company.contactCount}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-400" />
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">Dernier contact</p>
                <p className="text-sm font-bold text-slate-800">
                  {format(new Date(company.lastContact), "d MMM yyyy", { locale: fr })}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                company.status === "Nouveau"
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : company.status === "En cours"
                  ? "bg-orange-50 text-orange-700 border border-orange-200"
                  : "bg-emerald-50 text-emerald-700 border border-emerald-200"
              }`}
            >
              {company.status}
            </span>
          </div>
        </motion.div>
      ))}

      {companies.length === 0 && (
        <motion.div
          variants={itemVars}
          className="col-span-full flex flex-col items-center justify-center py-20 text-slate-400"
        >
          <Building2 className="w-12 h-12 mb-4 opacity-40" />
          <p className="text-lg font-semibold">Aucune entreprise</p>
          <p className="text-sm mt-1">Les entreprises apparaîtront lorsque des prospects seront créés.</p>
        </motion.div>
      )}
    </motion.div>
  );
}
