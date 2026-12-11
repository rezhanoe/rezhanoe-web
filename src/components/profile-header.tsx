import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { profile } from "@/content/profile";

// Network graph from the LinkedIn banner, drawn as faint line art that follows the theme.
const nodes = [[20, 78], [44, 22], [62, 92], [70, 50], [96, 40], [104, 62], [128, 18], [132, 70], [148, 36], [154, 8]];
const edges = [[0, 1], [0, 2], [1, 3], [1, 6], [2, 3], [3, 4], [3, 5], [4, 6], [4, 8], [5, 7], [6, 9], [7, 8], [8, 9], [5, 8], [2, 5]];

export function Network({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 170 100" className={className} aria-hidden>
      {edges.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="currentColor" strokeOpacity=".35" strokeWidth=".4" />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" fill="currentColor" className="motion-safe:animate-pulse" style={{ animationDelay: `${i * 0.3}s`, animationDuration: "3s" }} />
      ))}
    </svg>
  );
}

const avatar = "size-24 rounded-full object-cover ring-2 ring-accent ring-offset-2 ring-offset-background sm:size-32";

export function ProfileHeader() {
  const [first, second] = profile.tagline;
  return (
    <div className="screen-line-top screen-line-bottom border-x border-line">
      <div className="relative isolate overflow-hidden px-5 pt-12 pb-10 sm:px-8 sm:pt-16">
        {/* soft amber light, no box: the banner sits on the page itself */}
        <div className="absolute -top-24 -right-24 -z-10 size-96 rounded-full bg-accent/25 blur-3xl dark:bg-accent/12" aria-hidden />
        <Network className="absolute top-6 right-2 -z-10 w-[52%] max-w-80 text-accent-strong [mask-image:linear-gradient(to_left,black_40%,transparent)] dark:text-accent" />

        <p className="enter flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
          <span className="size-1.5 rounded-full bg-accent-2" aria-hidden />
          Pharma manufacturing systems · Integration
        </p>
        <p className="enter mt-5 text-[2.5rem] leading-[1.08] font-bold tracking-tight md:text-5xl md:whitespace-nowrap" style={{ animationDelay: "80ms" }}>
          <span className="block">{first}</span>
          <span className="block bg-linear-to-r from-accent-strong to-accent-2 bg-clip-text text-transparent dark:from-accent dark:to-accent-2">{second}</span>
        </p>
        <p className="enter mt-6 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground" style={{ animationDelay: "160ms" }}>
          {profile.stack.map((s) => <span key={s}>{s}</span>)}
        </p>
      </div>

      <div className="flex border-t border-line">
        <div className="shrink-0 border-r border-line p-2">
          {/* Both render; CSS shows the one for the theme, so there is no flash on load. */}
          <Image src={profile.photo.light} alt={`Photo of ${profile.name}`} width={128} height={128} priority className={`${avatar} dark:hidden`} />
          <Image src={profile.photo.dark} alt={`Photo of ${profile.name}`} width={128} height={128} priority className={`${avatar} hidden dark:block`} />
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-end">
          <div className="flex items-center gap-2 px-4 pb-2">
            <h1 className="text-3xl font-bold tracking-tight">{profile.name}</h1>
            <BadgeCheck className="size-5 shrink-0 fill-accent text-navy" aria-label="Verified" />
            <p className="ml-auto -rotate-2 font-hand text-2xl leading-none text-sky-700 max-sm:hidden dark:text-sky-300">{profile.motto}</p>
          </div>
          <p className="-mt-1 px-4 pb-2 font-hand text-xl leading-none text-sky-700 sm:hidden dark:text-sky-300">{profile.motto}</p>
          <p className="border-t border-line px-4 py-2 text-sm text-muted-foreground">{profile.role} · {profile.headline}</p>
        </div>
      </div>
    </div>
  );
}
