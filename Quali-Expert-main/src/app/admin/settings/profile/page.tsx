import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyJWT } from "@/lib/auth";
import ProfileClient from "./ProfileClient";

export const dynamic = "force-dynamic";

interface SessionUser {
  userId: string;
  email: string;
  name: string;
  role: string;
}

export default async function ProfilePage() {
  const token = cookies().get("admin_session")?.value;
  if (!token) {
    redirect("/login");
  }

  const session = (await verifyJWT(token)) as SessionUser | null;
  if (!session) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      id: true,
      name: true,
      email: true,
      avatarUrl: true,
      status: true,
      role: { select: { name: true } },
      createdAt: true,
    },
  });

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Mon Profil</h1>
        <p className="text-slate-500 mt-1 font-medium">Gérez vos informations personnelles et votre compte.</p>
      </div>

      <ProfileClient user={user} />
    </div>
  );
}
