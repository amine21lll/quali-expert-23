import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyJWT } from "@/lib/auth";
import BillingClient from "./BillingClient";

export const dynamic = "force-dynamic";

interface SessionUser {
  userId: string;
  email: string;
  name: string;
  role: string;
}

export default async function BillingPage() {
  const token = cookies().get("admin_session")?.value;
  if (!token) {
    redirect("/login");
  }

  const session = (await verifyJWT(token)) as SessionUser | null;
  if (!session) {
    redirect("/login");
  }

  const settings = await prisma.setting.findMany({
    where: { category: "GENERAL" },
    select: { key: true, value: true },
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Facturation</h1>
        <p className="text-slate-500 mt-1 font-medium">Gérez votre abonnement et vos factures.</p>
      </div>

      <BillingClient settings={settings} />
    </div>
  );
}
