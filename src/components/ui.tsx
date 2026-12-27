import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({ children, id, className = "" }: { children: ReactNode; id?: string; className?: string }) {
  return (
    <section id={id} className={`py-14 sm:py-18 ${className}`}>
      {children}
    </section>
  );
}

export function Badge({ children, tone = "red" }: { children: ReactNode; tone?: "red" | "yellow" | "neutral" }) {
  const tones = {
    red: "border-red bg-ink text-red-soft",
    yellow: "border-yellow bg-ink text-yellow",
    neutral: "border-line bg-surface text-muted",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50";
  const styles =
    variant === "primary"
      ? "border-yellow bg-yellow text-navy hover:border-[#ffd24a] hover:bg-[#ffd24a] active:bg-[#e5ad00]"
      : "border-line bg-surface text-paper hover:border-yellow hover:text-yellow active:bg-surface-2";

  const external = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("https://wa.me/");

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={`${base} ${styles} ${className}`}>
        {children} <ArrowUpRight className="h-4 w-4" />
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children} <ArrowUpRight className="h-4 w-4" />
    </Link>
  );
}

export function SectionHeading({ title, description }: { eyebrow?: string; title: ReactNode; description?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 leading-relaxed text-muted">{description}</p>}
    </div>
  );
}

export function PageHero({ title, description }: { eyebrow?: string; title: ReactNode; description?: string }) {
  return (
    <div className="border-b border-line bg-navy">
      <Container className="py-10 sm:py-14">
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl leading-relaxed text-muted">{description}</p>}
      </Container>
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded border border-line bg-ink px-2 py-0.5 font-mono text-[11px] text-muted">
      {children}
    </span>
  );
}
