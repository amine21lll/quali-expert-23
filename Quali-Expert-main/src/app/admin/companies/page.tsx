import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyJWT } from "@/lib/auth";
import CompaniesClient from "./CompaniesClient";

export const dynamic = "force-dynamic";

interface SessionUser {
  userId: string;
  email: string;
  name: string;
  role: string;
}

export default async function CompaniesPage() {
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
    select: {
      id: true,
      entreprise: true,
      nom: true,
      email: true,
      besoin: true,
      status: true,
      createdAt: true,
    },
  });

  // Group by company name
  const companiesMap = new Map<string, typeof leads>();
  leads.forEach((lead) => {
    const key = lead.entreprise.trim().toLowerCase();
    if (!companiesMap.has(key)) {
      companiesMap.set(key, []);
    }
    companiesMap.get(key)!.push(lead);
  });

  const companies = Array.from(companiesMap.entries()).map(([_, leads]) => ({
    name: leads[0].entreprise,
    contactCount: leads.length,
    lastContact: leads[0].createdAt,
    status: leads[0].status,
    email: leads[0].email,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Entreprises</h1>
        <p className="text-slate-500 mt-1 font-medium">
          {companies.length} entreprise{companies.length > 1 ? "s" : ""} identifiée{companies.length > 1 ? "s" : ""} via les prospects.
        </p>
      </div>

      <CompaniesClient companies={companies} />
    </div>
  );
}
