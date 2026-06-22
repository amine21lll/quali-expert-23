import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyJWT } from "@/lib/auth";
import DemandsClient from "./DemandsClient";

export const dynamic = "force-dynamic";

interface SessionUser {
  userId: string;
  email: string;
  name: string;
  role: string;
}

export default async function DemandsPage() {
  const token = cookies().get("admin_session")?.value;
  if (!token) {
    redirect("/login");
  }

  const session = (await verifyJWT(token)) as SessionUser | null;
  if (!session) {
    redirect("/login");
  }

  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
  });

  // Group by besoin for a demand-centric view
  const besoinsMap = new Map<string, typeof leads>();
  leads.forEach((lead) => {
    const key = lead.besoin.trim().toLowerCase();
    if (!besoinsMap.has(key)) {
      besoinsMap.set(key, []);
    }
    besoinsMap.get(key)!.push(lead);
  });

  const demandes = Array.from(besoinsMap.entries()).map(([_, leads]) => ({
    type: leads[0].besoin,
    count: leads.length,
    normes: leads[0].normes || "—",
    urgence: leads[0].urgence,
    lastActivity: leads[0].createdAt,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Demandes & Normes</h1>
        <p className="text-slate-500 mt-1 font-medium">
          {demandes.length} type{demandes.length > 1 ? "s" : ""} de demande identifié{demandes.length > 1 ? "s" : ""}.
        </p>
      </div>

      <DemandsClient demandes={demandes} />
    </div>
  );
}
