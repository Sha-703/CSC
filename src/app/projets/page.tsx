import type { Metadata } from "next";
import { GitBranch } from "lucide-react";
import { Badge, ButtonLink, Container, PageHero, Section, SectionHeading, Tag } from "@/components/ui";
import { projects } from "@/content/site";

export const metadata: Metadata = {
  title: "Projets",
  description: "Projets collectifs et idées ouvertes aux membres du CSC.",
};

export default function ProjetsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projets"
        title={
          <>
            On ne se contente pas d'apprendre : <span className="text-yellow">on livre.</span>
          </>
        }
        description="Un site, un Laboratoire réseau, une cellule d'aide technique, une campagne de sensibilisation : chaque projet réunit plusieurs domaines de l'informatique."
      />

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Chantiers du club"
            title="Projets en cours & idées ouvertes"
            description="Rejoins un chantier existant ou propose le tien. Aucune idée n'est trop petite."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {projects.map((p) => (
              <article key={p.name} className="card-surface card-hover flex flex-col rounded-lg p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge tone={p.status === "En cours" ? "yellow" : "red"}>{p.status}</Badge>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                    <GitBranch className="h-3.5 w-3.5 text-red-soft" /> {p.tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">{p.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-4">
                  {p.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10">
            <ButtonLink href="/rejoindre">Rejoindre un projet</ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
