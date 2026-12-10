import type { Metadata } from "next";
import { Suspense } from "react";
import { getSession, isOwner } from "@/lib/auth";
import { Divider, PageTitle, Panel } from "@/components/panel";
import { AddPasskeyButton, SignInButtons, SignOutButton } from "@/components/sign-in";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function Login() {
  return (
    <>
      <PageTitle title="Account" />
      <Divider />
      <Panel>
        <div className="space-y-4 p-4">
          <Suspense fallback={null}>
            <Account />
          </Suspense>
        </div>
      </Panel>
      <div className="h-6 border-x border-line" aria-hidden />
    </>
  );
}

async function Account() {
  const session = await getSession();
  if (!session) {
    return (
      <>
        <p className="text-muted-foreground">Guests sign in with GitHub or Google to like and comment. Only your name is shown publicly.</p>
        <SignInButtons callbackURL="/" passkey />
      </>
    );
  }
  const owner = isOwner(session.user);
  return (
    <>
      <p>Signed in as <b>{session.user.name}</b>{owner && " (owner)"}.</p>
      <div className="flex flex-wrap gap-2">
        {owner && <a href="/lab" className="rounded-md bg-navy px-3 py-1.5 text-sm font-medium text-accent">Open the lab</a>}
        {owner && <AddPasskeyButton />}
        <SignOutButton />
      </div>
    </>
  );
}
