import { connection, NextResponse } from "next/server";

// The number lives only in the server's .env, so no page or repo file shows it to scrapers.
// shortcut: a bot that follows /wa still sees the wa.me Location header; add a JS-only click if that ever matters.
export async function GET(req: Request) {
  await connection(); // read the env at request time, never at build
  const n = process.env.WHATSAPP_NUMBER?.replace(/\D/g, "");
  const res = NextResponse.redirect(n ? `https://wa.me/${n}` : new URL("/contact", req.url), 302);
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
