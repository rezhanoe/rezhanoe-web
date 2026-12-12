import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { Github, Linkedin, Whatsapp } from "@/components/brand-icons";
import { Divider, ext, PageTitle, Panel } from "@/components/panel";

export const metadata: Metadata = { title: "Contact", description: "Reach Rezha Nugraha about integration, GxP systems or applied AI roles: LinkedIn, WhatsApp or email.", alternates: { canonical: "/contact" } };

export default function Contact() {
  const items = [
    { icon: Linkedin, label: "LinkedIn", text: "linkedin.com/in/rezhanoe", href: profile.links.linkedin },
    { icon: Whatsapp, label: "WhatsApp", text: "Message me on WhatsApp", href: profile.links.whatsapp },
    { icon: Mail, label: "Email", text: profile.email, href: `mailto:${profile.email}` },
    { icon: Github, label: "GitHub", text: "github.com/rezhanoe", href: profile.links.github },
  ];
  return (
    <>
      <PageTitle title="Contact" lead={`${profile.openTo}. LinkedIn or WhatsApp is the fastest way to reach me.`} />
      <Divider />
      <Panel>
        <ul className="divide-y divide-line">
          {items.map(({ icon: Icon, label, text, href }) => (
            <li key={label}>
              <a href={href} {...ext(href)} data-spotlight className="group flex items-center gap-4 p-4 transition hover:bg-tint">
                <span className="grid size-10 place-items-center rounded-lg bg-navy text-accent transition group-hover:-translate-y-0.5"><Icon className="size-5" /></span>
                <span>
                  <span className="block text-sm text-muted-foreground">{label}</span>
                  <span className="block font-medium">{text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="border-t border-line p-4 text-sm text-muted-foreground">Based in {profile.location}.</p>
      </Panel>
      <div className="h-6 border-x border-line" aria-hidden />
    </>
  );
}
