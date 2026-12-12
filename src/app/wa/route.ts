import { connection } from "next/server";

// The number lives only in the server's .env, so no page or repo file shows it to scrapers.
// shortcut: a bot that follows /wa still sees the wa.me Location header; add a JS-only click if that ever matters.
export async function GET() {
  await connection(); // read the env at request time, never at build
  const n = process.env.WHATSAPP_NUMBER?.replace(/\D/g, "");
  // Relative fallback: behind the tunnel req.url is the container's own 0.0.0.0:3000.
  return new Response(null, { status: 302, headers: { Location: n ? `https://wa.me/${n}` : "/contact", "X-Robots-Tag": "noindex, nofollow" } });
}
