import Link from "next/link";
import type { Metadata } from "next";
import { Badge, Container, SectionHeading } from "@/components/ui";
import { programs } from "@/content/site";

export const metadata: Metadata = {
  title: "Programmes",
  description: "Ateliers et laboratoire du CSC.",
};

export default function ProgrammesPage() {
  return (
    <section className="py-12 bg-night text-paper">
      <Container className="max-w-2xl mx-auto px-4">
        <SectionHeading
          eyebrow="Programmes"
          title="Formats d'apprentissage"
          description="Ateliers thématiques et laboratoire d'accompagnement."
        />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {programs.map((p) => (
            <Link key={p.id} href="/programmes" className="bg-ink rounded p-4 hover:bg-navy transition-colors">
              <Badge tone="yellow"> {p.eyebrow} </Badge>
              <h3 className="text-display mt-2 font-bold">{p.title}</h3>
              <p className="text-body mt-1 leading-relaxed">{p.description}</p>
              <p className="text-sm mt-2 text-muted">{p.duration}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}