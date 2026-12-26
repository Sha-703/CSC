import type { Metadata } from "next";
import { ArrowRight, Compass, HeartHandshake, Lightbulb, BookOpen } from "lucide-react";
import { Badge, ButtonLink, Container, PageHero, Section, SectionHeading } from "@/components/ui";
import { roadmap, site, values } from "@/content/site";

export const metadata: Metadata = {
  title: "Le club",
  description: "Mission, valeurs et fonctionnement du CSC — Computer Science Club.",
};

const valueIcons = [BookOpen, Lightbulb, HeartHandshake, Compass];

export default function ClubPage() {
  return (
    <>
      <PageHero
        eyebrow="Le club"
        title={
          <>
            Une communauté tech <span className="text-yellow">faite pour apprendre ensemble.</span>
          </>
        }
        description={site.description}
      />

      <Section>
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Badge tone="yellow">Notre mission</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              Rendre l'informatique accessible, concrète et collective.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Le <strong className="text-paper">CSC — Computer Science Club</strong>, club des sciences
                informatiques de l'<strong className="text-paper">{site.school}</strong>, est né d'une idée simple :
                apprendre l'informatique ne devrait pas se faire seul, derrière un écran, avec des cours qui ne
                débouchent sur rien.
              </p>
              <p>
                Ici, on se retrouve pour manipuler, explorer, se tromper, corriger et recommencer. On aborde le
                développement, les réseaux, la cybersécurité, les systèmes, les bases de données, la maintenance PC,
                la data et la bureautique à travers des ateliers et des projets utiles à l'école et au quotidien.
              </p>
              <p>
                Aucun diplôme ni niveau préalable n'est exigé. La seule condition : venir avec l'envie d'apprendre
                et de partager ce que l'on sait.
              </p>
            </div>
            <p className="mt-8 border-l-2 border-yellow pl-5 font-display text-xl font-medium text-paper">
              « {site.tagline} »
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="card-surface rounded-lg p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-yellow">// manifeste</p>
              <ul className="mt-6 space-y-5 text-sm leading-relaxed text-paper/90">
                <li className="flex gap-3">
                  <span className="font-mono text-yellow">01.</span>
                  <span>Pas de spectateur : chaque membre manipule, pose des questions et contribue.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-yellow">02.</span>
                  <span>On préfère un projet terminé et imparfait à un tutoriel regardé et oublié.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-yellow">03.</span>
                  <span>La connaissance est faite pour circuler : tout ce que l'on apprend est partagé.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-yellow">04.</span>
                  <span>La technologie est un outil au service des problèmes réels autour de nous.</span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-line/60 bg-surface/25">
        <Container>
          <SectionHeading
            eyebrow="Valeurs"
            title="Ce qui nous guide"
            description="Des règles simples pour que le club reste un endroit où chacun a envie de revenir."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <div key={v.title} className="card-surface card-hover rounded-lg p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-yellow/10 text-yellow">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading
            eyebrow="Fonctionnement"
            title="Comment ça se passe concrètement ?"
            description="Quatre étapes, sans inscription compliquée ni pression."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((r) => (
              <div key={r.step} className="card-surface rounded-lg p-6">
                <span className="font-mono text-sm text-yellow">{r.step} /</span>
                <h3 className="mt-3 font-display text-lg font-bold">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <ButtonLink href="/rejoindre">Faire le premier pas</ButtonLink>
            <p className="mt-3 font-mono text-xs text-muted">Ou explore <ArrowRight className="inline h-3 w-3" /> les programmes</p>
          </div>
        </Container>
      </Section>
    </>
  );
}
