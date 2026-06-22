"use client";

import { motion } from "framer-motion";
import { User, Mail, Shield, Calendar, Camera, Save } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useState } from "react";

export default function ProfileClient({
  user,
}: {
  user: {
    id: string;
    name: string;
    email: string;
    avatarUrl: string | null;
    status: string;
    role: { name: string };
    createdAt: Date;
  };
}) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 600));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const itemVars = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
  };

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
      {/* Avatar card */}
      <motion.div variants={itemVars} className="lg:col-span-1">
        <div className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-elevation-1 text-center">
          <div className="relative inline-block">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-admin-accent to-blue-400 p-[3px] mx-auto">
              <div className="w-full h-full rounded-full border-2 border-white bg-white flex items-center justify-center">
                {user.avatarUrl ? (
                  <img src={user.avatarUrl} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                ) : (
                  <span className="text-2xl font-bold text-admin-accent">
                    {user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center shadow-elevation-2 hover:bg-slate-700 transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <h3 className="mt-4 font-bold text-slate-800">{user.name}</h3>
          <p className="text-sm text-slate-500">{user.role.name}</p>
          <div className="mt-3 inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            {user.status}
          </div>
        </div>
      </motion.div>

      {/* Form card */}
      <motion.div variants={itemVars} className="lg:col-span-2">
        <div className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-elevation-1 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800">Informations personnelles</h3>
            <button
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 text-white text-sm font-semibold hover:bg-slate-700 transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? "Enregistrement…" : saved ? "Enregistré !" : "Enregistrer"}
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-600 mb-1.5">
                <User className="w-4 h-4" />
                Nom complet
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200/60 bg-slate-50/80 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-admin-accent/20 focus:border-admin-accent transition-all"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-600 mb-1.5">
                <Mail className="w-4 h-4" />
                Adresse e-mail
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200/60 bg-slate-50/80 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-admin-accent/20 focus:border-admin-accent transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-600 mb-1.5">
                  <Shield className="w-4 h-4" />
                  Rôle
                </label>
                <input
                  type="text"
                  value={user.role.name}
                  disabled
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200/60 bg-slate-100 text-sm font-medium text-slate-500 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-600 mb-1.5">
                  <Calendar className="w-4 h-4" />
                  Membre depuis
                </label>
                <input
                  type="text"
                  value={format(new Date(user.createdAt), "d MMMM yyyy", { locale: fr })}
                  disabled
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200/60 bg-slate-100 text-sm font-medium text-slate-500 cursor-not-allowed"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
