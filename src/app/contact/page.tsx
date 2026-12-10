import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  const items = [
    ["Email", `mailto:${profile.email}`, profile.email],
    ["LinkedIn", profile.links.linkedin, "linkedin.com/in/rezhanoe"],
    ["GitHub", profile.links.github, "github.com/rezhanoe"],
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="text-muted">Open to Solution, Integration and AI engineering roles, including relocation. LinkedIn is the fastest way to reach me.</p>
      <dl className="space-y-3">
        {items.map(([label, href, text]) => (
          <div key={label} className="flex gap-4">
            <dt className="w-20 text-muted">{label}</dt>
            <dd><a href={href} className="text-accent hover:underline">{text}</a></dd>
          </div>
        ))}
      </dl>
      <p className="text-sm text-muted">Based in {profile.location}.</p>
    </div>
  );
}
