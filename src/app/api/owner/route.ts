import { NextResponse } from "next/server";
import { getSession, isOwner } from "@/lib/auth";

// Lets static pages show owner-only controls (Edit links) without making them dynamic. Answers only a boolean.
export async function GET() {
  const session = await getSession();
  return NextResponse.json({ owner: isOwner(session?.user) }, { headers: { "Cache-Control": "private, no-store" } });
}
