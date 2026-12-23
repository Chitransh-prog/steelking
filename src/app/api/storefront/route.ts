import { NextResponse } from "next/server";
import { getPublicStoreData } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = getPublicStoreData();
  return NextResponse.json(data);
}

