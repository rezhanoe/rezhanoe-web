// Small animated diagrams, one per project. Lines use currentColor (muted), highlights the brand amber and orange.
const label = { fontSize: 8, fontFamily: "var(--font-geist-mono)", fill: "currentColor" } as const;
const box = "fill-card stroke-current";
const hot = "fill-accent stroke-none";
const flow = "art-flow stroke-accent-2";
const d = (s: number) => ({ animationDelay: `${s}s` });

function Node({ x, y, w = 44, text, active }: { x: number; y: number; w?: number; text: string; active?: boolean }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 10} width={w} height={20} rx={5} className={active ? hot : box} strokeOpacity=".4" />
      <text x={x} y={y + 3} textAnchor="middle" style={label} className={active ? "fill-navy" : ""}>{text}</text>
    </g>
  );
}

const arts: Record<string, React.ReactNode> = {
  // SPC chart with control limits, points blinking along the run
  ews: (
    <>
      <line x1="16" y1="24" x2="224" y2="24" strokeDasharray="3 3" strokeOpacity=".5" stroke="currentColor" />
      <line x1="16" y1="72" x2="224" y2="72" strokeDasharray="3 3" strokeOpacity=".5" stroke="currentColor" />
      <line x1="16" y1="48" x2="224" y2="48" strokeOpacity=".25" stroke="currentColor" />
      <text x="16" y="18" style={label}>UCL</text>
      <text x="16" y="86" style={label}>LCL</text>
      <polyline points="40,52 64,40 88,56 112,44 136,50 160,36 184,54 208,46" fill="none" className="stroke-accent-2" strokeWidth="1.5" />
      {[[40, 52], [64, 40], [88, 56], [112, 44], [136, 50], [160, 36], [184, 54], [208, 46]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" className="art-blink fill-accent" style={d(i * 0.3)} />
      ))}
    </>
  ),
  // ERP hub with data flowing to each system
  erp: (
    <>
      {[[40, 24, "MES"], [40, 72, "WMS"], [200, 24, "Blue Y."], [200, 72, "Serial."]].map(([x, y, t], i) => (
        <g key={t as string}>
          <line x1="120" y1="48" x2={x} y2={y} className={flow} style={d(i * 0.2)} />
          <Node x={x as number} y={y as number} text={t as string} />
        </g>
      ))}
      <Node x={120} y={48} w={52} text="Oracle ERP" active />
    </>
  ),
  // lab results queued through RabbitMQ
  etesting: (
    <>
      <Node x={36} y={48} text="Lab" />
      <line x1="58" y1="48" x2="182" y2="48" className={flow} />
      {[0, 1, 2].map((i) => <rect key={i} x={92 + i * 18} y="40" width="12" height="16" rx="2" className="art-blink fill-accent" style={d(i * 0.4)} />)}
      <text x="120" y="76" textAnchor="middle" style={label}>RabbitMQ</text>
      <Node x={204} y={48} text="Oracle" active />
    </>
  ),
  // one endpoint fanning out to several models
  gateway: (
    <>
      <Node x={36} y={48} text="app" />
      <line x1="58" y1="48" x2="96" y2="48" className={flow} />
      {[20, 48, 76].map((y, i) => (
        <g key={y}>
          <line x1="144" y1="48" x2="182" y2={y} className={flow} style={d(i * 0.3)} />
          <Node x={204} y={y} text={["model A", "model B", "model C"][i]} />
        </g>
      ))}
      <Node x={120} y={48} w={48} text="LiteLLM" active />
    </>
  ),
  // two databases, data moving, a progress bar filling
  database: (
    <>
      {[48, 192].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy="28" rx="22" ry="7" className={i ? hot : box} strokeOpacity=".5" />
          <path d={`M${x - 22} 28v36a22 7 0 0 0 44 0V28`} className={i ? "fill-accent/70 stroke-none" : box} strokeOpacity=".5" />
        </g>
      ))}
      <line x1="76" y1="46" x2="164" y2="46" className={flow} />
      <rect x="76" y="80" width="88" height="5" rx="2.5" className="fill-current" fillOpacity=".15" />
      <rect x="76" y="80" width="88" height="5" rx="2.5" className="art-grow fill-accent-2" />
      <text x="120" y="74" textAnchor="middle" style={label}>27 days</text>
    </>
  ),
  // the validation lifecycle, ticked in order
  gxp: (
    <>
      <line x1="30" y1="48" x2="210" y2="48" stroke="currentColor" strokeOpacity=".3" />
      {["URS", "IQ", "OQ", "PQ"].map((t, i) => (
        <g key={t}>
          <circle cx={30 + i * 60} cy="48" r="13" className="art-blink fill-accent" style={d(i * 0.6)} />
          <path d={`M${24 + i * 60} 48l4 4 8-8`} fill="none" className="stroke-navy" strokeWidth="2" />
          <text x={30 + i * 60} y="78" textAnchor="middle" style={label}>{t}</text>
        </g>
      ))}
    </>
  ),
  // passing tests as bars
  labkit: (
    <>
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={28 + i * 20} y="20" width="12" height="56" rx="2" className="art-rise fill-accent" style={d(i * 0.2)} />
      ))}
      <line x1="20" y1="76" x2="220" y2="76" stroke="currentColor" strokeOpacity=".4" />
      <text x="120" y="90" textAnchor="middle" style={label}>21 tests passing</text>
    </>
  ),
  // commit to live: CI, image, deploy
  site: (
    <>
      <line x1="40" y1="48" x2="200" y2="48" className={flow} />
      <Node x={36} y={48} text="commit" />
      <Node x={100} y={48} text="CI" />
      <Node x={150} y={48} text="image" />
      <Node x={204} y={48} text="live" active />
    </>
  ),
};

// AI drafts, a checker gates, the audit log records, a person approves
arts.pipeline = (
  <>
    <line x1="36" y1="48" x2="204" y2="48" className={flow} />
    <Node x={36} y={48} text="AI draft" w={48} />
    <Node x={92} y={48} text="check" />
    <Node x={148} y={48} text="audit" />
    <Node x={204} y={48} text="human" active />
  </>
);

export function ProjectArt({ art }: { art: string }) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-line bg-tint/40 text-muted-foreground">
      <svg viewBox="0 0 240 96" className="block aspect-[5/2] w-full" aria-hidden>{arts[art]}</svg>
    </div>
  );
}
