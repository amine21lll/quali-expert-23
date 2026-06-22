"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function updateLeadStatus(id: string, formData: FormData) {
  const status = formData.get("status") as string;
  
  if (!status) return;

  try {
    await prisma.lead.update({
      where: { id },
      data: { status },
    });
    
    // Revalider le chemin pour forcer le rafraîchissement des données
    revalidatePath("/admin");
    revalidatePath("/admin/leads");
  } catch (error) {
    console.error("Failed to update lead status:", error);
    throw new Error("Impossible de mettre à jour le statut du prospect.");
  }
}
