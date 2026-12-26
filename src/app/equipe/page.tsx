import type { Metadata } from "next";
import { Users } from "lucide-react";
import { Badge, ButtonLink, Container, PageHero, Section, SectionHeading, Tag } from "@/components/ui";
import { roles } from "@/content/site";

export const metadata: Metadata = {
  title: "Équipe",
  description: "Les rôles et pôles qui font vivre le CSC — Computer Science Club.",
};

export default function EquipePage() {
  return (
    <>
      <PageHero
        eyebrow="Équipe"
        title={
          <>
            Un club porté par <span className="text-yellow">celles et ceux qui s'impliquent.</span>
          </>
        }
        description="Le CSC fonctionne grâce à des membres bénévoles qui organisent, animent et accueillent. Les rôles ci-dessous sont ouverts à toute personne motivée."
      />

      <Section>
        <Container>
          <SectionHeading eyebrow="Pôles du club" title="Qui fait quoi ?" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {roles.map((r) => (
              <article key={r.title} className="card-surface card-hover rounded-lg p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-red/15 text-red-soft">
                    <Users className="h-5 w-5" />
                  </span>
                  <Tag>{r.tag}</Tag>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.text}</p>
                <p className="mt-5 font-mono text-xs text-yellow">Poste ouvert · candidature libre</p>
              </article>
            ))}
          </div>

          <div className="card-surface accent-bar mt-10 p-8 sm:p-10">
            <Badge tone="yellow">Tu veux aider à construire le club ?</Badge>
            <h2 className="mt-5 max-w-xl font-display text-2xl font-bold sm:text-3xl">
              Pas besoin d'être « le meilleur » pour animer un pôle.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
              La seule chose qui compte, c'est l'envie de donner un coup de main et de faire grandir la communauté.
              Écris-nous en précisant le pôle qui t'intéresse.
            </p>
            <div className="mt-7">
              <ButtonLink href="/rejoindre">Rejoindre l'équipe</ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
