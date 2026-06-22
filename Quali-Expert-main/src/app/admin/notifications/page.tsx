import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyJWT } from "@/lib/auth";
import NotificationsClient from "./NotificationsClient";

export const dynamic = "force-dynamic";

interface SessionUser {
  userId: string;
  email: string;
  name: string;
  role: string;
}

export default async function NotificationsPage() {
  const token = cookies().get("admin_session")?.value;
  if (!token) {
    redirect("/login");
  }

  const session = (await verifyJWT(token)) as SessionUser | null;
  if (!session) {
    redirect("/login");
  }

  const notifications = await prisma.notification.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Centre de notifications</h1>
          <p className="text-slate-500 mt-1 font-medium">
            {unreadCount > 0 ? (
              <span className="text-red-600 font-semibold">{unreadCount} non lue{unreadCount > 1 ? "s" : ""}</span>
            ) : (
              "Toutes vos notifications sont à jour."
            )}
          </p>
        </div>
      </div>

      <NotificationsClient notifications={notifications} />
    </div>
  );
}
