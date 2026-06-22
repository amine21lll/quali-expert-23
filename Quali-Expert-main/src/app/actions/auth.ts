"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyPassword, signJWT, ensureAdminExists } from "@/lib/auth";

export interface ActionResponse {
  error?: string;
  success?: boolean;
}

/**
 * Server action to authenticate the administrator and establish a session
 */
export async function loginAdminAction(
  prevState: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Veuillez remplir tous les champs." };
  }

  try {
    // Ensure default admin user and role are initialized in SQLite
    await ensureAdminExists();

    // Look up administrator user by email
    const user = await prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() },
      include: { role: true },
    });

    if (!user || user.status !== "ACTIVE") {
      return { error: "Identifiants invalides ou compte inactif." };
    }

    if (!user.passwordHash) {
      return { error: "Le mot de passe de ce compte n'a pas été configuré." };
    }

    // Compare credentials
    const isPasswordCorrect = await verifyPassword(password, user.passwordHash);
    if (!isPasswordCorrect) {
      return { error: "Identifiants invalides ou compte inactif." };
    }

    // Sign session JWT
    const token = await signJWT({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role.name,
    });

    // Set secure HttpOnly cookie
    const cookieStore = cookies();
    cookieStore.set("admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24, // 24 hours
    });

  } catch (error) {
    console.error("Authentication error:", error);
    return { error: "Une erreur est survenue lors de la connexion." };
  }

  // Redirect to admin dashboard on success
  redirect("/admin");
}

/**
 * Server action to clear the administrator session and log out
 */
export async function logoutAdminAction() {
  const cookieStore = cookies();
  cookieStore.set("admin_session", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0, // Expire immediately
  });

  redirect("/login");
}
