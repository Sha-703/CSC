import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Badge, ButtonLink, Container, PageHero, Section, Tag } from "@/components/ui";
import { domainIcons } from "@/components/DomainIcon";
import { domains, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Domaines",
  description:
    "Tous les domaines de l'informatique au CSC : développement, réseaux, cybersécurité, systèmes, bases de données, matériel, data, cloud et bureautique.",
};

export default function DomainesPage() {
  return (
    <>
      <PageHero
        eyebrow="Domaines"
        title={
          <>
            L'informatique <span className="text-yellow">toute entière.</span>
          </>
        }
        description={`Au ${site.name}, on ne se limite pas au code. ${site.subtitle} : chaque branche de l'informatique a sa place, ses ateliers et ses projets.`}
      />

      <Section>
        <Container>
          <div className="mb-10 flex flex-wrap gap-2">
            {domains.map((d) => (
              <a
                key={d.name}
                href={`#${d.icon}`}
                className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-yellow/60 hover:text-yellow"
              >
                {d.name}
              </a>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {domains.map((d, i) => {
              const Icon = domainIcons[d.icon];
              return (
                <article key={d.name} id={d.icon} className="card-surface card-hover flex flex-col rounded-lg p-7">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-yellow/10 text-yellow">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h2 className="mt-5 font-display text-xl font-bold sm:text-2xl">{d.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{d.summary}</p>
                  <div className="mt-6 flex-1">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-yellow">// ce qu'on y fait</p>
                    <ul className="mt-3 space-y-2">
                      {d.activities.map((a) => (
                        <li key={a} className="flex items-start gap-2 text-sm text-paper/90">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 border-t border-line pt-4">
                    <Tag>{d.level}</Tag>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="card-surface mt-10 flex flex-col justify-between gap-4 rounded-lg p-8 sm:flex-row sm:items-center">
            <div>
              <Badge tone="yellow">Tu ne sais pas encore choisir ?</Badge>
              <h3 className="mt-4 font-display text-2xl font-bold">C'est justement le but du club.</h3>
              <p className="mt-2 max-w-xl text-sm text-muted">
                Viens découvrir plusieurs domaines, essaie, change d'avis : l'important est d'explorer avant de se
                spécialiser.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2">
              <ButtonLink href="/rejoindre">Rejoindre le CSC</ButtonLink>
              <ButtonLink href="/programmes" variant="secondary">
                Voir les programmes
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
