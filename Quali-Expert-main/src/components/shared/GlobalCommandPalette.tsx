"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { Search, LayoutDashboard, Users, FileText, Settings, Building2, Bell, Shield, Wallet, ListTodo } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function GlobalCommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  // Toggle the menu when ⌘K is pressed
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <AnimatePresence>
      {open && (
        <Command.Dialog 
          open={open} 
          onOpenChange={setOpen}
          label="Global Command Menu"
          className="fixed inset-0 z-[500] bg-black/40 backdrop-blur-sm flex items-start justify-center pt-[15vh]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full max-w-2xl bg-white/90 backdrop-blur-2xl border border-white/40 rounded-2xl shadow-elevation-4 overflow-hidden"
          >
            <div className="flex items-center px-4 border-b border-slate-200/50">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <Command.Input 
                autoFocus 
                placeholder="Rechercher une action, une page, ou un prospect... (Ctrl+K)" 
                className="w-full bg-transparent px-4 py-4 text-[15px] outline-none placeholder:text-slate-400 font-medium text-slate-800"
              />
            </div>
            
            <Command.List className="max-h-[350px] overflow-y-auto p-2">
              <Command.Empty className="py-12 text-center text-sm font-medium text-slate-500">Aucun résultat trouvé.</Command.Empty>
              
              <Command.Group heading="Navigation" className="px-2 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <Command.Item onSelect={() => runCommand(() => router.push("/admin"))} className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-slate-600 font-medium transition-colors hover:bg-slate-100 data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600">
                  <LayoutDashboard className="w-5 h-5" /> Vue d'ensemble
                </Command.Item>
                <Command.Item onSelect={() => runCommand(() => router.push("/admin/leads"))} className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-slate-600 font-medium transition-colors hover:bg-slate-100 data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600">
                  <Users className="w-5 h-5" /> Prospects & Clients
                </Command.Item>
                <Command.Item onSelect={() => runCommand(() => router.push("/admin/companies"))} className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-slate-600 font-medium transition-colors hover:bg-slate-100 data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600">
                  <Building2 className="w-5 h-5" /> Entreprises
                </Command.Item>
                <Command.Item onSelect={() => runCommand(() => router.push("/admin/demands"))} className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-slate-600 font-medium transition-colors hover:bg-slate-100 data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600">
                  <ListTodo className="w-5 h-5" /> Demandes & Normes
                </Command.Item>
                <Command.Item onSelect={() => runCommand(() => router.push("/admin/documents"))} className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-slate-600 font-medium transition-colors hover:bg-slate-100 data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600">
                  <FileText className="w-5 h-5" /> Documents
                </Command.Item>
              </Command.Group>
              
              <Command.Group heading="Paramètres & Système" className="px-2 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mt-2 border-t border-slate-100">
                <Command.Item onSelect={() => runCommand(() => router.push("/admin/settings/profile"))} className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-slate-600 font-medium transition-colors hover:bg-slate-100 data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600">
                  <Settings className="w-5 h-5" /> Mon Profil
                </Command.Item>
                <Command.Item onSelect={() => runCommand(() => router.push("/admin/settings/security"))} className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-slate-600 font-medium transition-colors hover:bg-slate-100 data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600">
                  <Shield className="w-5 h-5" /> Sécurité & Accès
                </Command.Item>
                <Command.Item onSelect={() => runCommand(() => router.push("/admin/settings/billing"))} className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-slate-600 font-medium transition-colors hover:bg-slate-100 data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600">
                  <Wallet className="w-5 h-5" /> Facturation
                </Command.Item>
                <Command.Item onSelect={() => runCommand(() => router.push("/admin/notifications"))} className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-slate-600 font-medium transition-colors hover:bg-slate-100 data-[selected=true]:bg-blue-50 data-[selected=true]:text-blue-600">
                  <Bell className="w-5 h-5" /> Centre de notifications
                </Command.Item>
              </Command.Group>

            </Command.List>
          </motion.div>
        </Command.Dialog>
      )}
    </AnimatePresence>
  );
}
