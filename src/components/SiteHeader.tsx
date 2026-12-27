"use client";

import { useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { navigation } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const logoClicks = useRef<number[]>([]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  // 5 clics rapides sur le logo -> espace administrateur caché
  function handleLogoClick(e: MouseEvent<HTMLAnchorElement>) {
    setOpen(false);
    const now = Date.now();
    const recent = logoClicks.current.filter((t) => now - t < 2500);
    recent.push(now);
    logoClicks.current = recent;
    if (recent.length >= 5) {
      e.preventDefault();
      logoClicks.current = [];
      router.push("/admin");
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b-2 border-navy bg-ink">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2" onClick={handleLogoClick} aria-label="CSC — Accueil">
          <Logo className="h-11 w-auto sm:h-12" />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Navigation principale">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-surface-2 text-yellow"
                  : "text-muted hover:bg-surface hover:text-paper"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/rejoindre"
            className="inline-flex items-center gap-1.5 rounded-lg border border-yellow bg-yellow px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-[#ffd24a] hover:bg-[#ffd24a] active:bg-[#e5ad00]"
          >
            Rejoindre <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-paper transition-colors hover:border-yellow hover:text-yellow active:bg-surface-2 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="menu-enter border-t border-line bg-ink px-5 py-4 lg:hidden" aria-label="Navigation mobile">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-4 py-3 text-sm font-medium ${
                  isActive(item.href) ? "bg-surface-2 text-yellow" : "bg-surface text-paper hover:border-line"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/rejoindre"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-yellow bg-yellow px-4 py-3 text-sm font-semibold text-navy transition-colors hover:bg-[#ffd24a] active:bg-[#e5ad00]"
          >
            Rejoindre le club <ArrowUpRight className="h-4 w-4" />
          </Link>
        </nav>
      )}
    </header>
  );
}
