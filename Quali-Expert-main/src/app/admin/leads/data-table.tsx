"use client";

import { useState, useMemo } from "react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Download, 
  FileText, 
  FileSpreadsheet,
  Filter,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Eye,
  CheckCircle2,
  Trash2
} from "lucide-react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { updateLeadStatus } from "../../actions/lead";

// We need to type extension for jspdf-autotable
interface jsPDFCustom extends jsPDF {
  autoTable: (options: any) => void;
}

export default function LeadsClient({ initialData }: { initialData: any[] }) {
  const [data, setData] = useState(initialData);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tous");
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filtre et recherche
  const filteredData = useMemo(() => {
    return data.filter(lead => {
      const matchesSearch = 
        lead.entreprise.toLowerCase().includes(search.toLowerCase()) ||
        lead.nom.toLowerCase().includes(search.toLowerCase()) ||
        lead.email.toLowerCase().includes(search.toLowerCase());
      
      const matchesStatus = statusFilter === "Tous" || lead.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [data, search, statusFilter]);

  // Pagination logic
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Exports
  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filteredData.map(l => ({
      "Date": format(new Date(l.createdAt), "dd/MM/yyyy"),
      "Entreprise": l.entreprise,
      "Contact": l.nom,
      "Email": l.email,
      "Besoin": l.besoin,
      "Normes": l.normes || "-",
      "Urgence": l.urgence,
      "Statut": l.status
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Prospects");
    XLSX.writeFile(wb, `Prospects_QualiExpert_${format(new Date(), "yyyyMMdd")}.xlsx`);
    setIsExportMenuOpen(false);
  };

  const exportToPDF = () => {
    const doc = new jsPDF() as jsPDFCustom;
    
    doc.setFontSize(18);
    doc.text("Liste des Prospects - Quali-Expert", 14, 22);
    
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Généré le ${format(new Date(), "dd/MM/yyyy à HH:mm")}`, 14, 30);

    doc.autoTable({
      startY: 40,
      head: [["Date", "Entreprise", "Contact", "Besoin", "Urgence", "Statut"]],
      body: filteredData.map(l => [
        format(new Date(l.createdAt), "dd/MM/yyyy"),
        l.entreprise,
        l.nom,
        l.besoin,
        l.urgence,
        l.status
      ]),
      theme: 'grid',
      headStyles: { fillColor: [59, 130, 246] },
      styles: { fontSize: 8, cellPadding: 3 },
    });

    doc.save(`Prospects_QualiExpert_${format(new Date(), "yyyyMMdd")}.pdf`);
    setIsExportMenuOpen(false);
  };

  // Real status change connected to SQLite
  const updateStatus = async (id: string, newStatus: string) => {
    // Optimistic UI update
    setData(prev => prev.map(lead => lead.id === id ? { ...lead, status: newStatus } : lead));
    try {
      const formData = new FormData();
      formData.append("status", newStatus);
      await updateLeadStatus(id, formData);
    } catch (error) {
      console.error("Failed to update lead status:", error);
      alert("Impossible de mettre à jour le statut du prospect en base de données.");
      // Revert status
      setData(initialData);
    }
  };

  return (
    <div className="glass-panel border border-slate-200/60 shadow-elevation-2 rounded-2xl flex flex-col bg-white/70">
      
      {/* ─── TOOLBAR ─── */}
      <div className="p-5 border-b border-slate-200/60 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between bg-white/50 rounded-t-2xl">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Rechercher par nom, email..."
              value={search}
              onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-admin-accent/20 focus:border-admin-accent transition-all shadow-sm"
            />
          </div>
          
          <div className="relative hidden sm:block">
            <select 
              value={statusFilter}
              onChange={e => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              className="pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 appearance-none focus:outline-none focus:ring-2 focus:ring-admin-accent/20 focus:border-admin-accent shadow-sm cursor-pointer"
            >
              <option value="Tous">Tous les statuts</option>
              <option value="Nouveau">Nouveau</option>
              <option value="En cours">En cours</option>
              <option value="Traité">Traité</option>
            </select>
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
        </div>

        <div className="relative">
          <button 
            onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
            className="btn-secondary text-sm shadow-sm"
          >
            <Download className="w-4 h-4" />
            Exporter
          </button>
          
          <AnimatePresence>
            {isExportMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 shadow-elevation-3 rounded-xl overflow-hidden z-50"
              >
                <div className="p-1">
                  <button onClick={exportToPDF} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-admin-accent rounded-lg transition-colors font-medium">
                    <FileText className="w-4 h-4 text-red-500" />
                    Export PDF
                  </button>
                  <button onClick={exportToExcel} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-admin-accent rounded-lg transition-colors font-medium">
                    <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
                    Export Excel
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ─── TABLE ─── */}
      <div className="overflow-x-auto w-full">
        <table className="w-full text-left whitespace-nowrap">
          <thead className="bg-slate-50/80 border-b border-slate-200/60">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Prospect</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Besoin & Norme</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Urgence</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Statut</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/60 bg-white/30">
            <AnimatePresence>
              {paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-3">
                        <Search className="w-8 h-8 text-slate-300" />
                      </div>
                      <p className="font-semibold text-slate-700">Aucun prospect trouvé</p>
                      <p className="text-sm">Essayez de modifier vos filtres de recherche.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedData.map((lead, i) => (
                  <motion.tr 
                    key={lead.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="hover:bg-admin-accent/5 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="text-sm font-bold text-slate-700">
                        {format(new Date(lead.createdAt), "dd MMM yyyy", { locale: fr })}
                      </div>
                      <div className="text-xs font-medium text-slate-400">
                        {format(new Date(lead.createdAt), "HH:mm")}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-slate-100 to-slate-200 flex items-center justify-center text-slate-600 font-bold border border-slate-200">
                          {lead.entreprise.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-800">{lead.entreprise}</div>
                          <div className="text-xs font-medium text-slate-500">{lead.nom} • {lead.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-slate-700 max-w-[200px] truncate" title={lead.besoin}>
                        {lead.besoin}
                      </div>
                      <div className="text-xs font-bold text-admin-accent mt-0.5">
                        {lead.normes || "Non spécifié"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border ${
                        lead.urgence.toLowerCase().includes('immédiat') ? 'bg-red-50 text-red-700 border-red-200' :
                        lead.urgence.toLowerCase().includes('mois') ? 'bg-orange-50 text-orange-700 border-orange-200' :
                        'bg-slate-100 text-slate-600 border-slate-200'
                      }`}>
                        {lead.urgence.toLowerCase().includes('immédiat') && <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />}
                        {lead.urgence}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={lead.status}
                        onChange={(e) => updateStatus(lead.id, e.target.value)}
                        className={`text-xs font-bold pl-3 pr-8 py-1.5 rounded-full border appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                          lead.status === 'Nouveau' ? 'bg-blue-50 text-blue-700 border-blue-200 focus:ring-blue-500' :
                          lead.status === 'En cours' ? 'bg-orange-50 text-orange-700 border-orange-200 focus:ring-orange-500' :
                          'bg-emerald-50 text-emerald-700 border-emerald-200 focus:ring-emerald-500'
                        }`}
                      >
                        <option value="Nouveau">Nouveau</option>
                        <option value="En cours">En cours</option>
                        <option value="Traité">Traité</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 text-slate-400 hover:text-admin-accent hover:bg-admin-accent/10 rounded-lg transition-colors" title="Voir détails">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => updateStatus(lead.id, 'Traité')}
                          className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors" 
                          title="Marquer comme traité"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Supprimer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* ─── PAGINATION ─── */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-slate-200/60 flex items-center justify-between bg-slate-50/50 rounded-b-2xl">
          <p className="text-sm text-slate-500 font-medium">
            Affichage de <span className="font-bold text-slate-700">{(currentPage - 1) * itemsPerPage + 1}</span> à <span className="font-bold text-slate-700">{Math.min(currentPage * itemsPerPage, filteredData.length)}</span> sur <span className="font-bold text-slate-700">{filteredData.length}</span> prospects
          </p>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 border border-slate-200 rounded-lg text-slate-600 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="px-4 text-sm font-bold text-slate-700">
              {currentPage} / {totalPages}
            </div>
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 border border-slate-200 rounded-lg text-slate-600 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
