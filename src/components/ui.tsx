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

export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description?: string }) {
  return (
    <div className="max-w-2xl">
      <Badge>{eyebrow}</Badge>
      <h2 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 text-base leading-relaxed text-muted">{description}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <div className="relative border-b-2 border-yellow bg-grid">
      <div className="absolute inset-y-0 left-0 w-1 bg-red" />
      <Container className="py-12 sm:py-16">
        <Badge tone="yellow">{eyebrow}</Badge>
        <h1 className="mt-5 max-w-4xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          {title}
        </h1>
        {description && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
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
