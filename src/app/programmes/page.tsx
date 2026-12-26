import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Badge, ButtonLink, Container, PageHero, Section, Tag } from "@/components/ui";
import { programs, roadmap } from "@/content/site";

export const metadata: Metadata = {
  title: "Programmes",
  description: "Ateliers, mentorat, hackathons et soirées de partage du CSC.",
};

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        eyebrow="Programmes"
        title={
          <>
            Apprendre par la pratique, <span className="text-yellow">du premier pas au projet réel.</span>
          </>
        }
        description="Quatre formats complémentaires pour progresser à son rythme, seul ou en équipe."
      />

      <Section>
        <Container className="space-y-6">
          {programs.map((p) => (
            <article key={p.id} id={p.id} className="card-surface card-hover rounded-lg p-7 sm:p-9">
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <Badge tone={p.accent === "yellow" ? "yellow" : "red"}>{p.eyebrow}</Badge>
                  <h2 className="mt-5 font-display text-2xl font-bold sm:text-3xl">{p.title}</h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{p.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <Tag>{p.duration}</Tag>
                    <Tag>{p.level}</Tag>
                  </div>
                </div>
                <div className="lg:col-span-7 lg:border-l lg:border-line lg:pl-9">
                  <p className="font-mono text-xs uppercase tracking-widest text-yellow">// au programme</p>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {p.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-paper/90">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </Container>
      </Section>

      <Section className="border-t border-line/60 bg-surface/25">
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <Badge tone="yellow">Parcours type</Badge>
              <h2 className="mt-4 font-display text-3xl font-bold">De curieux à contributeur</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                Chacun avance à son rythme : tu peux venir à une seule séance ou t'impliquer sur toute l'année.
              </p>
            </div>
            <ButtonLink href="/rejoindre">Rejoindre une session</ButtonLink>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((r) => (
              <div key={r.step} className="card-surface rounded-lg p-6">
                <span className="font-mono text-sm text-yellow">{r.step}</span>
                <h3 className="mt-2 font-display text-lg font-bold">{r.title}</h3>
                <p className="mt-2 text-sm text-muted">{r.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
