import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyJWT } from "@/lib/auth";
import SecurityClient from "./SecurityClient";

export const dynamic = "force-dynamic";

interface SessionUser {
  userId: string;
  email: string;
  name: string;
  role: string;
}

export default async function SecurityPage() {
  const token = cookies().get("admin_session")?.value;
  if (!token) {
    redirect("/login");
  }

  const session = (await verifyJWT(token)) as SessionUser | null;
  if (!session) {
    redirect("/login");
  }

  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      status: true,
      role: { select: { name: true } },
      createdAt: true,
    },
    orderBy: { name: "asc" },
  });

  const currentUser = users.find((u) => u.id === session.userId);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Sécurité & Accès</h1>
        <p className="text-slate-500 mt-1 font-medium">Gérez les utilisateurs, les rôles et la sécurité de votre compte.</p>
      </div>

      <SecurityClient users={users} currentUserId={session.userId} />
    </div>
  );
}
