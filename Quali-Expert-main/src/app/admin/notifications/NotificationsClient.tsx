"use client";

import { motion } from "framer-motion";
import { Bell, CheckCircle2, AlertCircle, Info, XCircle, Clock, Trash2, Check } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useState } from "react";

export default function NotificationsClient({
  notifications,
}: {
  notifications: {
    id: string;
    title: string;
    content: string;
    type: string;
    read: boolean;
    link: string | null;
    createdAt: Date;
  }[];
}) {
  const [items, setItems] = useState(notifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const filtered = filter === "unread" ? items.filter((n) => !n.read) : items;

  const typeConfig = (type: string) => {
    switch (type) {
      case "SUCCESS":
        return { icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" };
      case "WARNING":
        return { icon: AlertCircle, color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-100" };
      case "ERROR":
        return { icon: XCircle, color: "text-red-600", bg: "bg-red-50", border: "border-red-100" };
      default:
        return { icon: Info, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" };
    }
  };

  const markAsRead = (id: string) => {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const deleteNotification = (id: string) => {
    setItems((prev) => prev.filter((n) => n.id !== id));
  };

  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const itemVars = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
  };

  return (
    <div className="space-y-4">
      {/* Filter tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            filter === "all"
              ? "bg-slate-800 text-white shadow-elevation-1"
              : "bg-white text-slate-600 border border-slate-200/60 hover:bg-slate-50"
          }`}
        >
          Toutes ({items.length})
        </button>
        <button
          onClick={() => setFilter("unread")}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            filter === "unread"
              ? "bg-slate-800 text-white shadow-elevation-1"
              : "bg-white text-slate-600 border border-slate-200/60 hover:bg-slate-50"
          }`}
        >
          Non lues ({items.filter((n) => !n.read).length})
        </button>
      </div>

      <motion.div variants={containerVars} initial="hidden" animate="show" className="space-y-3">
        {filtered.map((notification) => {
          const config = typeConfig(notification.type);
          const Icon = config.icon;
          return (
            <motion.div
              key={notification.id}
              variants={itemVars}
              className={`bg-white rounded-2xl border ${
                notification.read ? "border-slate-200/60" : "border-blue-200/60 bg-blue-50/30"
              } p-5 shadow-elevation-1 hover:shadow-elevation-2 transition-all group`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center border ${config.border} shrink-0`}>
                  <Icon className={`w-5 h-5 ${config.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className={`font-bold ${notification.read ? "text-slate-700" : "text-slate-900"}`}>
                      {notification.title}
                    </h3>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {!notification.read && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                          title="Marquer comme lu"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 mt-1 leading-relaxed">{notification.content}</p>
                  <div className="flex items-center gap-1.5 mt-3 text-xs text-slate-400 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {format(new Date(notification.createdAt), "d MMMM yyyy à HH:mm", { locale: fr })}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

        {filtered.length === 0 && (
          <motion.div
            variants={itemVars}
            className="flex flex-col items-center justify-center py-20 text-slate-400"
          >
            <Bell className="w-12 h-12 mb-4 opacity-40" />
            <p className="text-lg font-semibold">Aucune notification</p>
            <p className="text-sm mt-1">Vous serez alerté des événements importants ici.</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
