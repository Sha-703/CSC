import Link from "next/link";
import { ArrowRight, Terminal, Calendar, Compass, Users, Wrench, Check } from "lucide-react";
import { Badge, ButtonLink, Container, Section, SectionHeading, Tag } from "@/components/ui";
import { domainIcons } from "@/components/DomainIcon";
import { commitments, domains, events, pillars, programs, projects, site, skillsMarquee } from "@/content/site";

const pillarIcons = [Compass, Wrench, Users];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative border-b-2 border-yellow bg-grid">
        <div className="absolute inset-y-0 left-0 w-1 bg-red" />
        <Container className="grid items-center gap-10 py-14 sm:py-18 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Badge tone="yellow">{site.school} · {site.location}</Badge>
            <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              Toutes les sciences informatiques, <span className="text-yellow">un seul club.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{site.baseline}</p>
            <p className="mt-3 font-mono text-xs text-yellow">// {site.subtitle}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/rejoindre">Rejoindre le club</ButtonLink>
              <ButtonLink href={site.whatsappGroup}>Groupe WhatsApp</ButtonLink>
              <ButtonLink href="/domaines" variant="secondary">
                Explorer les domaines
              </ButtonLink>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2 border-t border-line pt-5 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-yellow" /> Sans prérequis
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-yellow" /> Tous niveaux
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-yellow" /> Tous les domaines IT
              </span>
            </div>
          </div>

          {/* Bloc "session" sobre, sans animation */}
          <div className="lg:col-span-5">
            <div className="card-surface p-0">
              <div className="flex items-center gap-2 border-b border-line bg-navy px-4 py-3">
                <span className="h-2.5 w-2.5 bg-red" />
                <span className="h-2.5 w-2.5 bg-yellow" />
                <span className="h-2.5 w-2.5 bg-line" />
                <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                  <Terminal className="h-3.5 w-3.5" /> csc — session
                </span>
              </div>
              <div className="space-y-2 p-5 font-mono text-xs leading-relaxed sm:text-sm">
                <p>
                  <span className="text-yellow">$</span> <span className="text-paper">csc init --isp mbanza-ngungu</span>
                </p>
                <p className="text-muted">&gt; {site.fullName}</p>
                <p className="text-muted">&gt; {site.subtitle}</p>
                <p className="pt-2">
                  <span className="text-yellow">$</span> <span className="text-paper">csc explorer --domaines</span>
                </p>
                <p className="text-muted">&gt; Développement · Réseaux · Sécurité</p>
                <p className="text-muted">&gt; Systèmes · Matériel · Data · Bureautique</p>
                <p className="pt-2 text-yellow">✓ Aucun prérequis</p>
                <p className="text-yellow">✓ Ateliers &amp; laboratoire</p>
                <p className="pt-2">
                  <span className="text-yellow">$</span> <span className="text-paper">csc pratiquer ensemble</span>
                  <span className="ml-0.5 inline-block h-4 w-2 bg-yellow align-middle" />
                </p>
              </div>
            </div>
          </div>
        </Container>

        {/* Bandeau statique des sujets IT */}
        <div className="border-t border-line bg-navy py-4">
          <Container>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-muted">
              <span className="text-yellow">// Domaines :</span>
              {skillsMarquee.map((skill) => (
                <span key={skill} className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-yellow" />
                  {skill}
                </span>
              ))}
            </div>
          </Container>
        </div>
      </section>

      {/* ENGAGEMENTS */}
      <Section className="border-b border-line">
        <Container>
          <div className="grid gap-4 sm:grid-cols-3">
            {commitments.map((c) => (
              <div key={c.label} className="card-surface accent-bar p-6">
                <p className="font-display text-3xl font-bold text-yellow">{c.value}</p>
                <p className="mt-2 font-mono text-xs uppercase tracking-wider text-paper">{c.label}</p>
                <p className="mt-2 text-sm text-muted">{c.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* DOMAINES */}
      <Section>
        <Container>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Tous les domaines"
              title="L'informatique dans toute sa richesse"
              description="Du montage d'un PC à la sécurité des réseaux, en passant par les bases de données, la data et le développement : chaque branche a sa place au CSC."
            />
            <Link href="/domaines" className="inline-flex items-center gap-2 font-mono text-sm text-yellow hover:underline">
              Voir les 9 domaines <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {domains.map((d) => {
              const Icon = domainIcons[d.icon];
              return (
                <Link key={d.name} href="/domaines" className="card-surface card-hover flex items-center gap-4 p-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-yellow text-yellow">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-paper">{d.name}</h3>
                    <p className="mt-0.5 line-clamp-2 text-xs text-muted">{d.summary}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* PILIERS */}
      <Section className="border-y border-line bg-navy">
        <Container>
          <SectionHeading
            eyebrow="Notre approche"
            title="Trois façons d'avancer, une seule communauté"
            description="Le CSC n'est pas un cours magistral : c'est un endroit où l'on explore, où l'on manipule et où l'on grandit ensemble."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {pillars.map((p, i) => {
              const Icon = pillarIcons[i];
              return (
                <div key={p.number} className="card-surface p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-red-soft text-red-soft">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-muted">{p.number}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* PROGRAMMES */}
      <Section>
        <Container>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Programmes"
              title="Des formats pensés pour passer à l'action"
              description="Ateliers tous domaines, laboratoire d'accompagnement, mentorat et défis techniques."
            />
            <Link href="/programmes" className="inline-flex items-center gap-2 font-mono text-sm text-yellow hover:underline">
              Tous les programmes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {programs.slice(0, 3).map((p) => (
              <Link key={p.id} href="/programmes" className="card-surface card-hover flex flex-col p-6">
                <Badge tone={p.accent === "yellow" ? "yellow" : "red"}>{p.eyebrow}</Badge>
                <h3 className="mt-4 font-display text-lg font-bold">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-3 font-mono text-xs text-muted">
                  <span>{p.duration}</span>
                  <ArrowRight className="h-4 w-4 text-yellow" />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* AGENDA + PROJETS */}
      <Section className="border-t border-line bg-navy">
        <Container className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Badge tone="yellow">À l'agenda</Badge>
            <h2 className="mt-4 font-display text-2xl font-bold">Prochaine rencontre</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Un point d'entrée simple pour découvrir le club, poser tes questions et trouver ta première équipe.
            </p>
            <div className="card-surface mt-5 p-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-yellow">
                <Calendar className="h-4 w-4" /> {events[0].date}
              </div>
              <h3 className="mt-3 font-display text-lg font-bold">{events[0].title}</h3>
              <p className="mt-2 text-sm text-muted">{events[0].description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Tag>{events[0].type}</Tag>
                <Tag>{events[0].place}</Tag>
              </div>
              <Link href="/evenements" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-yellow hover:underline">
                Voir l'agenda <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="flex items-end justify-between gap-4">
              <div>
                <Badge>Projets</Badge>
                <h2 className="mt-4 font-display text-2xl font-bold">Ce qu'on prépare</h2>
              </div>
              <Link href="/projets" className="inline-flex items-center gap-1.5 font-mono text-xs text-yellow hover:underline">
                Tout voir <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {projects.slice(0, 4).map((p) => (
                <div key={p.name} className="card-surface card-hover p-5">
                  <div className="flex items-center justify-between gap-2">
                    <Tag>{p.tag}</Tag>
                    <span className="font-mono text-[11px] text-yellow">{p.status}</span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold">{p.name}</h3>
                  <p className="mt-2 text-sm text-muted">{p.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span key={s} className="font-mono text-[11px] text-red-soft">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA FINAL — aligné à gauche, sans halo ni centrage géant */}
      <Section>
        <Container>
          <div className="card-surface accent-bar p-7 sm:p-10">
            <Badge tone="yellow">{site.school}</Badge>
            <h2 className="mt-4 max-w-2xl font-display text-2xl font-bold sm:text-3xl">
              Ton prochain projet informatique commence ici.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Code, réseaux, sécurité, matériel ou bureautique : tu n'as pas besoin d'être expert, juste d'envie
              d'apprendre avec d'autres.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/rejoindre">Rejoindre le CSC</ButtonLink>
              <ButtonLink href={site.whatsappGroup}>Groupe WhatsApp</ButtonLink>
              <ButtonLink href="/club" variant="secondary">
                Découvrir le club
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
