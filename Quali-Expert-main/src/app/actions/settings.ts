"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { hashPassword, verifyPassword, verifyJWT } from "@/lib/auth";
import crypto from "crypto";

interface SessionUser {
  userId: string;
  email: string;
  name: string;
  role: string;
}

/**
 * Helper to retrieve and verify current session user
 */
async function getSessionUser(): Promise<SessionUser | null> {
  const token = cookies().get("admin_session")?.value;
  if (!token) return null;
  return verifyJWT(token) as Promise<SessionUser | null>;
}

/**
 * Action: Update Administrator Profile
 */
export async function updateProfileAction(formData: FormData) {
  const session = await getSessionUser();
  if (!session) throw new Error("Non autorisé");

  const name = formData.get("name") as string;
  if (!name || name.trim().length < 2) {
    return { error: "Le nom doit comporter au moins 2 caractères." };
  }

  try {
    await prisma.user.update({
      where: { id: session.userId },
      data: { name: name.trim() },
    });

    await prisma.activityLog.create({
      data: {
        action: "UPDATE",
        entity: "USER",
        entityId: session.userId,
        details: JSON.stringify({ name: name.trim() }),
        userId: session.userId,
      },
    });

    revalidatePath("/admin/settings");
    return { success: true };
  } catch (error) {
    console.error("Profile update error:", error);
    return { error: "Impossible de mettre à jour le profil." };
  }
}

/**
 * Action: Update Account Security (Password)
 */
export async function updateSecurityAction(formData: FormData) {
  const session = await getSessionUser();
  if (!session) throw new Error("Non autorisé");

  const currentPassword = formData.get("currentPassword") as string;
  const newPassword = formData.get("newPassword") as string;

  if (!currentPassword || !newPassword) {
    return { error: "Veuillez remplir tous les champs de mot de passe." };
  }
  if (newPassword.length < 8) {
    return { error: "Le nouveau mot de passe doit comporter au moins 8 caractères." };
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
    });

    if (!user || !user.passwordHash) {
      return { error: "Utilisateur non trouvé." };
    }

    const isCorrect = await verifyPassword(currentPassword, user.passwordHash);
    if (!isCorrect) {
      return { error: "Le mot de passe actuel est incorrect." };
    }

    const newHash = await hashPassword(newPassword);
    await prisma.user.update({
      where: { id: session.userId },
      data: { passwordHash: newHash },
    });

    await prisma.activityLog.create({
      data: {
        action: "UPDATE",
        entity: "USER",
        entityId: session.userId,
        details: "Password changed",
        userId: session.userId,
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Password change error:", error);
    return { error: "Impossible de modifier le mot de passe." };
  }
}

/**
 * Action: Add a new Team Member
 */
export async function addTeamUserAction(formData: FormData) {
  const session = await getSessionUser();
  if (!session) throw new Error("Non autorisé");
  if (session.role !== "SUPER_ADMIN") {
    return { error: "Permissions insuffisantes (Super Administrateur requis)." };
  }

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const roleName = formData.get("role") as string; // SUPER_ADMIN, ADMIN, MANAGER, VIEWER

  if (!name || !email || !password || !roleName) {
    return { error: "Veuillez remplir tous les champs obligatoires." };
  }

  try {
    // Check if email already registered
    const existing = await prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() },
    });
    if (existing) {
      return { error: "Cette adresse email est déjà enregistrée." };
    }

    // Get or create Role
    let role = await prisma.role.findUnique({
      where: { name: roleName },
    });
    if (!role) {
      let permissions = '["leads:read"]';
      if (roleName === "SUPER_ADMIN" || roleName === "ADMIN") {
        permissions = '["leads:read", "leads:write", "settings:read", "settings:write"]';
      } else if (roleName === "MANAGER") {
        permissions = '["leads:read", "leads:write"]';
      }
      role = await prisma.role.create({
        data: { name: roleName, permissions },
      });
    }

    const passwordHash = await hashPassword(password);
    const newUser = await prisma.user.create({
      data: {
        email: email.trim().toLowerCase(),
        name: name.trim(),
        passwordHash,
        roleId: role.id,
        status: "ACTIVE",
      },
    });

    await prisma.activityLog.create({
      data: {
        action: "CREATE",
        entity: "USER",
        entityId: newUser.id,
        details: JSON.stringify({ email: newUser.email, role: roleName }),
        userId: session.userId,
      },
    });

    revalidatePath("/admin/settings");
    return { success: true };
  } catch (error) {
    console.error("Add team user error:", error);
    return { error: "Impossible de créer le nouveau membre d'équipe." };
  }
}

/**
 * Action: Delete a Team Member
 */
export async function deleteTeamUserAction(userId: string) {
  const session = await getSessionUser();
  if (!session) throw new Error("Non autorisé");
  if (session.role !== "SUPER_ADMIN") {
    return { error: "Permissions insuffisantes." };
  }

  if (session.userId === userId) {
    return { error: "Vous ne pouvez pas supprimer votre propre compte." };
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return { error: "Utilisateur introuvable." };
    }

    await prisma.user.delete({
      where: { id: userId },
    });

    await prisma.activityLog.create({
      data: {
        action: "DELETE",
        entity: "USER",
        entityId: userId,
        details: JSON.stringify({ email: user.email }),
        userId: session.userId,
      },
    });

    revalidatePath("/admin/settings");
    return { success: true };
  } catch (error) {
    console.error("Delete team user error:", error);
    return { error: "Impossible de supprimer ce membre." };
  }
}

/**
 * Action: Create a cryptographically secure API Key
 */
export async function createApiKeyAction(formData: FormData) {
  const session = await getSessionUser();
  if (!session) throw new Error("Non autorisé");

  const name = formData.get("name") as string;
  if (!name || name.trim().length < 2) {
    return { error: "Veuillez fournir un nom pour identifier cette clé API." };
  }

  try {
    // Generate secure random API key: qe_live_...
    const randomBytes = crypto.randomBytes(24).toString("hex");
    const rawKey = `qe_live_${randomBytes}`;

    await prisma.apiKey.create({
      data: {
        name: name.trim(),
        key: rawKey,
      },
    });

    await prisma.activityLog.create({
      data: {
        action: "CREATE",
        entity: "SETTING",
        details: JSON.stringify({ name: name.trim(), type: "API_KEY" }),
        userId: session.userId,
      },
    });

    revalidatePath("/admin/settings");
    return { success: true, key: rawKey };
  } catch (error) {
    console.error("API key creation error:", error);
    return { error: "Impossible de générer la clé API." };
  }
}

/**
 * Action: Revoke an API Key
 */
export async function revokeApiKeyAction(id: string) {
  const session = await getSessionUser();
  if (!session) throw new Error("Non autorisé");

  try {
    const key = await prisma.apiKey.findUnique({
      where: { id },
    });
    if (!key) {
      return { error: "Clé API introuvable." };
    }

    await prisma.apiKey.delete({
      where: { id },
    });

    await prisma.activityLog.create({
      data: {
        action: "DELETE",
        entity: "SETTING",
        details: JSON.stringify({ name: key.name, type: "API_KEY" }),
        userId: session.userId,
      },
    });

    revalidatePath("/admin/settings");
    return { success: true };
  } catch (error) {
    console.error("API key revocation error:", error);
    return { error: "Impossible de révoquer cette clé API." };
  }
}

/**
 * Action: Save Setting (e.g. notifications, billing plan)
 */
export async function saveSettingAction(category: string, key: string, valueJSON: string) {
  const session = await getSessionUser();
  if (!session) throw new Error("Non autorisé");

  try {
    await prisma.setting.upsert({
      where: { key },
      create: {
        key,
        value: valueJSON,
        category,
      },
      update: {
        value: valueJSON,
        category,
      },
    });

    await prisma.activityLog.create({
      data: {
        action: "UPDATE",
        entity: "SETTING",
        entityId: key,
        details: JSON.stringify({ category, key }),
        userId: session.userId,
      },
    });

    revalidatePath("/admin/settings");
    return { success: true };
  } catch (error) {
    console.error("Save setting error:", error);
    return { error: "Impossible d'enregistrer les préférences." };
  }
}
