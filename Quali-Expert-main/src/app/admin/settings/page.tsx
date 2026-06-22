import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyJWT } from "@/lib/auth";
import SettingsClient from "./SettingsClient";

export const dynamic = "force-dynamic";

interface SessionUser {
  userId: string;
  email: string;
  name: string;
  role: string;
}

export default async function SettingsPage() {
  const token = cookies().get("admin_session")?.value;
  if (!token) {
    redirect("/login");
  }

  const session = (await verifyJWT(token)) as SessionUser | null;
  if (!session) {
    redirect("/login");
  }

  // Fetch all necessary settings data in parallel
  const [currentUser, users, apiKeys, settings] = await Promise.all([
    // 1. Fetch current admin user
    prisma.user.findUnique({
      where: { id: session.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: { select: { name: true } },
      },
    }),
    
    // 2. Fetch all team users
    prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        status: true,
        role: { select: { name: true } },
      },
      orderBy: { name: "asc" },
    }),

    // 3. Fetch all active API keys
    prisma.apiKey.findMany({
      select: {
        id: true,
        name: true,
        key: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    }),

    // 4. Fetch all platform settings
    prisma.setting.findMany({
      select: {
        key: true,
        value: true,
      },
    }),
  ]);

  if (!currentUser) {
    redirect("/login");
  }

  return (
    <SettingsClient
      currentUser={{
        id: currentUser.id,
        name: currentUser.name,
        email: currentUser.email,
        roleName: currentUser.role.name,
      }}
      initialUsers={users}
      initialApiKeys={apiKeys}
      initialSettings={settings}
    />
  );
}
