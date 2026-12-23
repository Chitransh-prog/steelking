import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

export const AUTH_COOKIE_NAME = "steelking_jwt";
const TOKEN_ISSUER = "steel-king-platform";
const TOKEN_AUDIENCE = "steel-king-admin";
const TOKEN_TTL = "24h";

export interface AdminTokenPayload extends JWTPayload {
  sub: string;
  email: string;
  name: string;
  role: "admin" | "editor";
}

function getJwtSecret(): Uint8Array {
  const secret =
    process.env.JWT_SECRET ||
    "steel-king-dev-fallback-secret-change-in-production-2026";
  return new TextEncoder().encode(secret);
}

export async function signAdminToken(payload: {
  id: string;
  email: string;
  name: string;
  role: "admin" | "editor";
}): Promise<string> {
  return new SignJWT({
    email: payload.email,
    name: payload.name,
    role: payload.role,
  })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(payload.id)
    .setIssuer(TOKEN_ISSUER)
    .setAudience(TOKEN_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(TOKEN_TTL)
    .sign(getJwtSecret());
}

export async function verifyAdminToken(
  token: string
): Promise<AdminTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret(), {
      issuer: TOKEN_ISSUER,
      audience: TOKEN_AUDIENCE,
    });
    if (!payload.sub || typeof payload.email !== "string") return null;
    return payload as AdminTokenPayload;
  } catch {
    return null;
  }
}

export function extractTokenFromRequest(request: NextRequest): string | null {
  const authHeader = request.headers.get("authorization");
  if (authHeader && authHeader.toLowerCase().startsWith("bearer ")) {
    const token = authHeader.slice(7).trim();
    if (token) return token;
  }
  const cookieToken = request.cookies.get(AUTH_COOKIE_NAME)?.value;
  return cookieToken || null;
}

export async function getAdminSession(
  request?: NextRequest
): Promise<AdminTokenPayload | null> {
  if (request) {
    const token = extractTokenFromRequest(request);
    if (!token) return null;
    return verifyAdminToken(token);
  }
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}

export function buildAuthCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24, // 24h
  };
}

