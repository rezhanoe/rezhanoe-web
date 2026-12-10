"use client";

import { authClient } from "@/lib/auth-client";

const btn = "rounded border border-line px-3 py-1.5 text-sm hover:border-accent";

export function SignInButtons({ callbackURL, passkey = false }: { callbackURL: string; passkey?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" className={btn} onClick={() => authClient.signIn.social({ provider: "github", callbackURL })}>Sign in with GitHub</button>
      <button type="button" className={btn} onClick={() => authClient.signIn.social({ provider: "google", callbackURL })}>Sign in with Google</button>
      {passkey && (
        <button type="button" className={btn} onClick={async () => { const r = await authClient.signIn.passkey(); if (!r?.error) location.assign(callbackURL); }}>Passkey</button>
      )}
    </div>
  );
}

export function SignOutButton() {
  return <button type="button" className={btn} onClick={async () => { await authClient.signOut(); location.reload(); }}>Sign out</button>;
}

export function AddPasskeyButton() {
  return (
    <button
      type="button"
      className={btn}
      onClick={async () => {
        const r = await authClient.passkey.addPasskey({ name: navigator.platform || "device" });
        alert(r?.error ? `Failed: ${r.error.message}` : "Passkey added.");
      }}
    >
      Add a passkey on this device
    </button>
  );
}
