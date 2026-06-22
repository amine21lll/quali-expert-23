import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";

const JWT_SECRET = process.env.JWT_SECRET || "default_super_secret_key_quali_expert_2026_at_least_32_chars";
const key = new TextEncoder().encode(JWT_SECRET);

/**
 * Hash a plain text password using bcryptjs
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

/**
 * Verify a plain text password against a bcryptjs hash
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * Sign a secure JWT session token
 */
export async function signJWT(payload: any): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(key);
}

/**
 * Verify a JWT session token and return the payload if valid
 */
export async function verifyJWT(token: string): Promise<any> {
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    return null;
  }
}

/**
 * Ensures that the SUPER_ADMIN role and a default admin user exist in the database
 */
export async function ensureAdminExists() {
  try {
    // Check if role exists
    let role = await prisma.role.findUnique({
      where: { name: "SUPER_ADMIN" },
    });

    if (!role) {
      role = await prisma.role.create({
        data: {
          name: "SUPER_ADMIN",
          permissions: JSON.stringify(["leads:read", "leads:write", "settings:read", "settings:write"]),
        },
      });
    }

    // Check if any admin user exists
    const adminCount = await prisma.user.count();
    if (adminCount === 0) {
      const defaultPasswordHash = await hashPassword("AdminQuali2026!");
      await prisma.user.create({
        data: {
          email: "admin@quali-expert.ma",
          name: "Admin Quali-Expert",
          passwordHash: defaultPasswordHash,
          roleId: role.id,
          status: "ACTIVE",
        },
      });
      console.log("Seeded default admin user (admin@quali-expert.ma / AdminQuali2026!)");
    }
  } catch (error) {
    console.error("Failed to seed default admin:", error);
  }
}

