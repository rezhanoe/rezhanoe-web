import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { passkey } from "@better-auth/passkey";
import { headers } from "next/headers";
import { db } from "@/db";
import * as schema from "@/db/schema";

const siteUrl = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";

export const auth = betterAuth({
  baseURL: siteUrl,
  database: drizzleAdapter(db, { provider: "pg", schema }),
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID ?? "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET ?? "",
      scope: ["user:email"],
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    },
  },
  // Behind Cloudflare and NPM the socket address is the proxy; the real client is in these headers.
  advanced: { ipAddress: { ipAddressHeaders: ["cf-connecting-ip", "x-forwarded-for"] } },
  plugins: [
    passkey({ rpID: new URL(siteUrl).hostname, rpName: "rezhanoe.com", origin: siteUrl }),
    nextCookies(), // must stay last
  ],
});

// The owner is whoever signs in with OWNER_EMAIL (verified by GitHub/Google). Everyone else is a guest.
export function isOwner(user: { email: string; emailVerified: boolean } | undefined) {
  return !!user && user.emailVerified && user.email.toLowerCase() === process.env.OWNER_EMAIL?.toLowerCase();
}

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}
