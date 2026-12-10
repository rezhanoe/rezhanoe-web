import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { profile } from "@/content/profile";

// Network graph from the LinkedIn banner: fixed points, so server and client agree.
const nodes = [[20, 78], [44, 22], [62, 92], [70, 50], [96, 40], [104, 62], [128, 18], [132, 70], [148, 36], [154, 8]];
const edges = [[0, 1], [0, 2], [1, 3], [1, 6], [2, 3], [3, 4], [3, 5], [4, 6], [4, 8], [5, 7], [6, 9], [7, 8], [8, 9], [5, 8], [2, 5]];

function Network() {
  return (
    <svg viewBox="0 0 170 100" className="h-full w-full" aria-hidden>
      {edges.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#fdb913" strokeOpacity=".45" strokeWidth=".6" />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.6" fill="#fdb913" className="motion-safe:animate-pulse" style={{ animationDelay: `${i * 0.3}s`, animationDuration: "3s" }} />
      ))}
    </svg>
  );
}

export function ProfileHeader() {
  const [first, second] = profile.tagline;
  return (
    <div className="screen-line-top screen-line-bottom border-x border-line">
      {/* Brand plate, same language as the LinkedIn banner */}
      <div className="enter relative grid overflow-hidden bg-accent text-navy sm:grid-cols-[1fr_11rem]">
        <div className="p-5 sm:p-7">
          <p className="inline-block rounded bg-navy px-2 py-1 font-mono text-[11px] font-semibold tracking-wider text-white uppercase">Pharma manufacturing systems · Integration</p>
          <p className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-[2.6rem]">
            {first}
            <br />
            <span className="underline decoration-accent-2 decoration-4 underline-offset-[6px]">{second}</span>
          </p>
          <p className="mt-4 font-mono text-xs font-semibold">{profile.stack.join(" · ")}</p>
        </div>
        <div className="relative hidden bg-navy p-4 sm:block">
          <div className="absolute inset-y-0 -left-6 w-10 -skew-x-12 bg-accent-2" aria-hidden />
          <div className="absolute inset-y-0 -left-3 w-8 -skew-x-12 bg-navy" aria-hidden />
          <div className="relative h-full"><Network /></div>
        </div>
      </div>

      <div className="flex border-t border-line">
        <div className="shrink-0 border-r border-line p-2">
          <Image src={profile.photo} alt={`Photo of ${profile.name}`} width={128} height={128} priority className="size-24 rounded-full object-cover ring-2 ring-accent ring-offset-2 ring-offset-background sm:size-32" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-end">
          <div className="flex items-center gap-2 px-4 pb-2">
            <h1 className="text-3xl font-bold tracking-tight">{profile.name}</h1>
            <BadgeCheck className="size-5 shrink-0 fill-accent text-navy" aria-label="Verified" />
          </div>
          <p className="border-t border-line px-4 py-2 text-sm text-muted-foreground">{profile.role} · {profile.headline}</p>
        </div>
      </div>
    </div>
  );
}
