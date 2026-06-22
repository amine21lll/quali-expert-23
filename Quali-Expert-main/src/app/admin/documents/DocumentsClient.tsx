"use client";

import { motion } from "framer-motion";
import { FileText, Upload, FolderOpen, FileSpreadsheet, FileCheck, FileWarning } from "lucide-react";
import { useState } from "react";

const documentTypes = [
  { label: "Rapports de diagnostic", icon: FileCheck, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
  { label: "Attestations", icon: FileSpreadsheet, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" },
  { label: "Contrats", icon: FileText, color: "text-indigo-600", bg: "bg-indigo-50", border: "border-indigo-100" },
  { label: "Fiches de non-conformité", icon: FileWarning, color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-100" },
];

export default function DocumentsClient() {
  const [activeTab, setActiveTab] = useState(0);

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
    <motion.div variants={containerVars} initial="hidden" animate="show" className="space-y-6">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {documentTypes.map((type, i) => (
          <button
            key={type.label}
            onClick={() => setActiveTab(i)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === i
                ? "bg-slate-800 text-white shadow-elevation-2"
                : "bg-white text-slate-600 border border-slate-200/60 hover:bg-slate-50"
            }`}
          >
            <type.icon className="w-4 h-4" />
            {type.label}
          </button>
        ))}
      </div>

      {/* Upload area */}
      <motion.div
        variants={itemVars}
        className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 flex flex-col items-center justify-center text-center hover:border-slate-400 transition-colors"
      >
        <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100 mb-4">
          <Upload className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-bold text-slate-700">Déposer des fichiers ici</h3>
        <p className="text-sm text-slate-500 mt-1 max-w-sm">
          Glissez-déposez vos documents ou cliquez pour parcourir. PDF, DOCX, XLSX acceptés.
        </p>
        <button className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-semibold hover:bg-slate-700 transition-colors">
          <FolderOpen className="w-4 h-4" />
          Parcourir
        </button>
      </motion.div>

      {/* Empty state */}
      <motion.div
        variants={itemVars}
        className="bg-white rounded-2xl border border-slate-200/60 p-8"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className={`w-10 h-10 rounded-lg ${documentTypes[activeTab].bg} flex items-center justify-center border ${documentTypes[activeTab].border}`}>
            {(() => {
              const Icon = documentTypes[activeTab].icon;
              return <Icon className={`w-5 h-5 ${documentTypes[activeTab].color}`} />;
            })()}
          </div>
          <h3 className="font-bold text-slate-800">{documentTypes[activeTab].label}</h3>
        </div>
        <div className="flex flex-col items-center justify-center py-12 text-slate-400">
          <FileText className="w-10 h-10 mb-3 opacity-40" />
          <p className="text-sm font-semibold">Aucun document dans cette catégorie</p>
          <p className="text-xs mt-1">Les documents téléversés apparaîtront ici.</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
