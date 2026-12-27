import Link from "next/link";
import { ArrowUpRight, MapPin, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { navigation, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-surface/60">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo className="h-12 w-auto" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{site.baseline}</p>
            <p className="mt-4 font-mono text-xs uppercase tracking-widest text-yellow">{site.subtitle}</p>
            <p className="mt-1 text-xs text-muted">{site.school}</p>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Navigation</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-paper/85 transition-colors hover:text-yellow">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm text-paper/85">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-red-soft" /> {site.location}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-red-soft" />
                <a href={`mailto:${site.contactEmail}`} className="hover:text-yellow">
                  {site.contactEmail}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={site.whatsappGroup}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-yellow bg-yellow/10 px-3 py-1.5 text-xs font-semibold text-yellow transition-colors hover:bg-yellow hover:text-navy"
              >
                Communauté WhatsApp <ArrowUpRight className="h-3 w-3" />
              </a>
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-xs font-medium text-paper transition-colors hover:border-yellow/60 hover:text-yellow"
                >
                  {s.label} <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CSC — Computer Science Club. Tous droits réservés.</p>
          <p className="font-mono">{site.subtitle} · {site.school}</p>
        </div>
      </div>
      <p className="px-5 pb-6 text-center text-sm"><a href="/admin" className="text-muted underline hover:text-paper">Administration</a></p>
    </footer>
  );
}
