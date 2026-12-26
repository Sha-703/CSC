import Link from "next/link";
import type { Metadata } from "next";
import { Badge, ButtonLink, Container, SectionHeading } from "@/components/ui";
import { programs } from "@/content/site";

export const metadata: Metadata = {
  title: "Programmes",
  description: "Ateliers et laboratoire du CSC.",
};

export default function ProgrammesPage() {
  return (
    <section className="py-12">
      <Container className="max-w-2xl mx-auto">
        <SectionHeading
          eyebrow="Programmes"
          title="Formats d'apprentissage"
          description="Ateliers thématiques et laboratoire d'accompagnement."
        />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {programs.map((p) => (
            <Link key={p.id} href="/programmes" className="card-surface p-6">
              <Badge>{p.eyebrow}</Badge>
              <h3 className="mt-3 font-display text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
              <div className="mt-3 text-sm text-muted">
                <span>{p.duration}</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}