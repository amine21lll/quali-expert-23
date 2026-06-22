import { prisma } from "@/lib/prisma";
import LeadsClient from "./data-table";

export const dynamic = "force-dynamic";

export default async function LeadsPage() {
  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Prospects & Clients</h1>
        <p className="text-slate-500 mt-1 font-medium">Gérez vos demandes de diagnostic et suivez leur statut.</p>
      </div>
      
      <LeadsClient initialData={leads} />
    </div>
  );
}
