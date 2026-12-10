import type { Metadata } from "next";
import { Suspense } from "react";
import { getSession, isOwner } from "@/lib/auth";
import { AddPasskeyButton, SignInButtons, SignOutButton } from "@/components/sign-in";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function Login() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Account</h1>
      <Suspense fallback={null}>
        <Account />
      </Suspense>
    </div>
  );
}

async function Account() {
  const session = await getSession();
  if (!session) {
    return (
      <>
        <p className="text-muted">Guests sign in with GitHub or Google to like and comment. Only your name is shown publicly.</p>
        <SignInButtons callbackURL="/" passkey />
      </>
    );
  }
  const owner = isOwner(session.user);
  return (
    <>
      <p>Signed in as <b>{session.user.name}</b>{owner && " (owner)"}.</p>
      <div className="flex flex-wrap gap-2">
        {owner && <AddPasskeyButton />}
        <SignOutButton />
      </div>
    </>
  );
}
