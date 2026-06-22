import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyJWT } from "@/lib/auth";
import DocumentsClient from "./DocumentsClient";

export const dynamic = "force-dynamic";

interface SessionUser {
  userId: string;
  email: string;
  name: string;
  role: string;
}

export default async function DocumentsPage() {
  const token = cookies().get("admin_session")?.value;
  if (!token) {
    redirect("/login");
  }

  const session = (await verifyJWT(token)) as SessionUser | null;
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Documents</h1>
        <p className="text-slate-500 mt-1 font-medium">
          Gérez vos documents, rapports et attestations.
        </p>
      </div>

      <DocumentsClient />
    </div>
  );
}
