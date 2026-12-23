import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { readStore } from "@/lib/store";
import {
  AUTH_COOKIE_NAME,
  buildAuthCookieOptions,
  signAdminToken,
} from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Valid email and password are required." },
        { status: 400 }
      );
    }

    const store = readStore();
    const email = parsed.data.email.trim().toLowerCase();
    const admin = store.admins.find((a) => a.email.toLowerCase() === email);
    if (!admin) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const envPassword = process.env.ADMIN_PASSWORD;
    const isDefaultAdmin =
      admin.id === "admin-1" &&
      Boolean(envPassword) &&
      envPassword !== "SteelKing@2026";
    const match = isDefaultAdmin
      ? parsed.data.password === envPassword
      : await bcrypt.compare(parsed.data.password, admin.passwordHash);
    if (!match) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = await signAdminToken({
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
    });

    const response = NextResponse.json({
      token,
      user: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role,
      },
    });
    response.cookies.set(AUTH_COOKIE_NAME, token, buildAuthCookieOptions());
    return response;
  } catch {
    return NextResponse.json(
      { error: "Authentication service error." },
      { status: 500 }
    );
  }
}

