import type { Metadata } from "next";
import { Badge, ButtonLink } from "@/components/ui";
import { programs } from "@/content/site";

export const metadata: Metadata = {
  title: "Programmes",
  description: "Ateliers et laboratoire du CSC.",
};

export default function ProgrammesPage() {
  return (
    <section className="py-12 bg-navy text-paper">
      <div className="max-w-2xl mx-auto px-6">
        <h1 className="text-3xl font-bold mb-6">Programmes</h1>
        {programs.map((p) => (
          <div key={p.id} className="card-surface p-6 mb-6">
            <Badge tone="red">{p.eyebrow}</Badge>
            <h2 className="text-2xl font-bold mb-3">{p.title}</h2>
            <p className="text-muted">{p.description}</p>
            <p className="text-sm">{p.duration}</p>
          </div>
        ))}
        <ButtonLink href="/">Retour à l'accueil</ButtonLink>
      </div>
    </section>
  );
}