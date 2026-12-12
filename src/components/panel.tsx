import { EditLink } from "./edit-link";

// Ruled panel layout, adapted from chanhdai.com (MIT). `src` = the content file behind this section (owner sees an Edit link).
export function Panel({ title, id, children, action, src }: { title?: string; id?: string; children: React.ReactNode; action?: React.ReactNode; src?: string }) {
  return (
    <section id={id} className="screen-line-top screen-line-bottom scroll-mt-16 border-x border-line">
      {title && (
        <header className="screen-line-bottom flex items-end justify-between gap-4 px-4 pt-6 pb-2">
          <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
          {(action || src) && <span className="flex items-center gap-3">{action}{src && <EditLink file={src} />}</span>}
        </header>
      )}
      {children}
    </section>
  );
}

export function Divider() {
  return <div className="stripe-divider" aria-hidden />;
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-md border border-line bg-card px-1.5 py-0.5 font-mono text-xs text-muted-foreground">{children}</span>;
}

export function PageTitle({ title, lead }: { title: string; lead?: string }) {
  return (
    <Panel>
      <div className="enter px-4 pt-10 pb-6">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {lead && <p className="mt-3 max-w-xl text-balance text-muted-foreground">{lead}</p>}
      </div>
    </Panel>
  );
}

// Off-site links open in a new tab so visitors keep this site open.
export const ext = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});
