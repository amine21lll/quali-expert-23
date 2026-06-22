"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import {
  LayoutDashboard,
  Users,
  Settings,
  Bell,
  Search,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Command,
} from "lucide-react";
import { GlobalCommandPalette } from "@/components/shared/GlobalCommandPalette";
import { logoutAdminAction } from "../actions/auth";

const NAV_ITEMS = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Prospects", href: "/admin/leads", icon: Users },
  { name: "Paramètres", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <div className="flex h-screen overflow-hidden font-poppins bg-admin-bg">
      {/* Command Palette */}
      <GlobalCommandPalette />

      {/* ═══════ SIDEBAR ═══════ */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 80 : 264 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-30 flex flex-col border-r border-slate-800/40 bg-admin-sidebar overflow-hidden shrink-0"
      >
        {/* Aurora glow inside sidebar */}
        <div className="pointer-events-none absolute -top-20 -left-20 w-60 h-60 rounded-full bg-admin-accent/10 blur-[100px]" />

        {/* Logo */}
        <div className="relative flex h-[72px] items-center gap-3 border-b border-white/5 px-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 shadow-lg backdrop-blur-md">
            <Image src="/logo.png" alt="Logo" width={22} height={22} className="object-contain" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="whitespace-nowrap text-[15px] font-bold tracking-tight text-white"
              >
                Quali-Expert
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <nav className="mt-6 flex-1 space-y-1.5 px-3">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link key={item.name} href={item.href}>
                <motion.div
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`group relative flex items-center gap-3.5 rounded-xl px-3.5 py-3 transition-all duration-200 ${
                    active
                      ? "bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
                  } ${collapsed ? "justify-center" : ""}`}
                  title={collapsed ? item.name : undefined}
                >
                  {/* Active indicator */}
                  {active && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute left-0 top-1/2 h-7 w-[3px] -translate-y-1/2 rounded-r-full bg-admin-accent shadow-[0_0_12px_rgba(59,130,246,0.6)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <item.icon
                    className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                      active ? "text-admin-accent" : "text-slate-500 group-hover:text-slate-300"
                    }`}
                  />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        className="whitespace-nowrap text-[13px] font-semibold"
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-white/5 p-3">
          <button
            onClick={() => logoutAdminAction()}
            className={`flex w-full items-center gap-3.5 rounded-xl px-3.5 py-3 text-slate-500 transition-colors hover:bg-white/[0.04] hover:text-slate-300 ${
              collapsed ? "justify-center" : ""
            }`}
            title={collapsed ? "Déconnexion" : undefined}
          >
            <LogOut className="h-[18px] w-[18px] shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  className="whitespace-nowrap text-[13px] font-semibold"
                >
                  Déconnexion
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.aside>

      {/* ═══════ MAIN ═══════ */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* ═══════ HEADER ═══════ */}
        <header className="relative z-20 flex h-[72px] shrink-0 items-center justify-between border-b border-slate-200/60 bg-white/70 px-6 backdrop-blur-xl lg:px-8">
          <div className="flex items-center gap-5">
            {/* Collapse toggle */}
            <button
              onClick={() => setCollapsed((c) => !c)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/60 bg-white text-slate-500 shadow-elevation-1 transition-all hover:border-slate-300 hover:text-slate-700 hover:shadow-elevation-2"
            >
              {collapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>

            {/* Search trigger for Ctrl+K */}
            <button
              onClick={() =>
                document.dispatchEvent(
                  new KeyboardEvent("keydown", { key: "k", ctrlKey: true })
                )
              }
              className="hidden items-center gap-3 rounded-xl border border-slate-200/60 bg-slate-50/80 px-4 py-2 text-sm text-slate-400 transition-all hover:border-slate-300 hover:bg-white hover:shadow-sm md:flex lg:w-80"
            >
              <Search className="h-4 w-4" />
              <span className="font-medium">Rechercher…</span>
              <kbd className="ml-auto flex items-center gap-0.5 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-400 shadow-sm">
                <Command className="h-2.5 w-2.5" />K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-5">
            {/* Live clock */}
            <div className="hidden flex-col items-end lg:flex">
              <span className="text-[13px] font-bold capitalize text-slate-800">
                {format(time, "EEEE d MMMM", { locale: fr })}
              </span>
              <span className="tabular-nums text-[11px] font-semibold text-slate-400">
                {format(time, "HH:mm:ss")}
              </span>
            </div>

            <div className="hidden h-7 w-px bg-slate-200/60 lg:block" />

            {/* Notifications */}
            <button className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/60 bg-white text-slate-500 shadow-elevation-1 transition-all hover:border-slate-300 hover:text-slate-700 hover:shadow-elevation-2">
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 animate-ping rounded-full bg-red-500" />
            </button>

            {/* Avatar */}
            <button className="flex items-center gap-3 transition-opacity hover:opacity-80">
              <div className="hidden text-right sm:block">
                <p className="text-[13px] font-bold text-slate-800">Admin</p>
                <p className="text-[11px] font-semibold text-slate-400">Super Admin</p>
              </div>
              <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-admin-accent to-blue-400 p-[2px] shadow-sm">
                <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-white bg-white">
                  <span className="text-xs font-bold text-admin-accent">AD</span>
                </div>
              </div>
            </button>
          </div>
        </header>

        {/* ═══════ CONTENT ═══════ */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8 admin-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="mx-auto max-w-[1360px]"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
