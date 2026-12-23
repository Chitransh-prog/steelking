import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, type AdminTokenPayload } from "./auth";

export async function requireAdmin(
  request: NextRequest
): Promise<
  | { session: AdminTokenPayload; error: null }
  | { session: null; error: NextResponse }
> {
  const session = await getAdminSession(request);
  if (!session) {
    return {
      session: null,
      error: NextResponse.json(
        { error: "Unauthorized. Valid JWT token required." },
        { status: 401 }
      ),
    };
  }
  return { session, error: null };
}

