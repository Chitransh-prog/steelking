import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { requireAdmin } from "@/lib/require-admin";
import { updateStore } from "@/lib/store";
import { generateId } from "@/lib/utils";

export async function PATCH(request: NextRequest) {
  const { session, error } = await requireAdmin(request);
  if (error) return error;

  const body = (await request.json()) as {
    action: "change-password" | "add-admin";
    currentPassword?: string;
    newPassword?: string;
    email?: string;
    name?: string;
    role?: "admin" | "editor";
  };

  if (body.action === "change-password") {
    if (!body.currentPassword || !body.newPassword || body.newPassword.length < 8) {
      return NextResponse.json(
        { error: "Current password and new password (min 8 chars) are required." },
        { status: 400 }
      );
    }

    let ok = false;
    let errMsg = "";
    updateStore((draft) => {
      const admin = draft.admins.find((a) => a.id === session.sub);
      if (!admin) {
        errMsg = "Admin user not found.";
        return;
      }
      if (!bcrypt.compareSync(body.currentPassword!, admin.passwordHash)) {
        errMsg = "Current password is incorrect.";
        return;
      }
      admin.passwordHash = bcrypt.hashSync(body.newPassword!, 10);
      ok = true;
    });
    if (!ok) return NextResponse.json({ error: errMsg || "Failed to update password." }, { status: 400 });
    return NextResponse.json({ ok: true });
  }

  if (body.action === "add-admin") {
    if (session.role !== "admin") {
      return NextResponse.json({ error: "Only admins can add users." }, { status: 403 });
    }
    if (!body.email || !body.name || !body.newPassword || body.newPassword.length < 8) {
      return NextResponse.json({ error: "Name, email, and password (min 8 chars) required." }, { status: 400 });
    }
    let duplicate = false;
    updateStore((draft) => {
      const normalized = body.email!.trim().toLowerCase();
      if (draft.admins.some((a) => a.email.toLowerCase() === normalized)) {
        duplicate = true;
        return;
      }
      draft.admins.push({
        id: generateId("admin"),
        email: normalized,
        name: body.name!.trim(),
        role: body.role || "editor",
        passwordHash: bcrypt.hashSync(body.newPassword!, 10),
        createdAt: new Date().toISOString(),
      });
    });
    if (duplicate) return NextResponse.json({ error: "Email already exists." }, { status: 409 });
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
}

