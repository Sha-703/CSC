import type { Metadata } from "next";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { roadmap, site, values } from "@/content/site";

export const metadata: Metadata = { title: "Le club", description: "Mission, valeurs et fonctionnement du CSC." };

const title = "font-display text-2xl font-bold";
const rules = [
  "Pas de spectateur : chaque membre manipule, pose des questions et contribue.",
  "On préfère un projet terminé et imparfait à un tutoriel regardé et oublié.",
  "Tout ce que l'on apprend est partagé.",
  "La technologie sert à résoudre des problèmes réels autour de nous.",
];

export default function ClubPage() {
  return (
    <>
      <PageHero title="Le club" description={site.description} />
      <Container className="grid gap-10 py-14 lg:grid-cols-[3fr_2fr]">
        <div>
          <h2 className={title}>Notre mission</h2>
          <p className="mt-4 font-display text-2xl leading-snug sm:text-3xl">Rendre l&apos;informatique accessible, concrète et collective.</p>
          <p className="mt-5 max-w-prose leading-relaxed text-muted">
            À l&apos;{site.school}, on se retrouve pour manipuler, explorer, se tromper et recommencer. Aucun niveau préalable n&apos;est exigé, seulement l&apos;envie d&apos;apprendre et de partager.
          </p>
        </div>
        <ul className="border-l-4 border-yellow pl-6">
          {rules.map((r) => <li key={r} className="py-3">{r}</li>)}
        </ul>
      </Container>
      <section className="bg-paper text-navy">
        <Container className="py-14">
          <h2 className={title}>Ce qui nous guide</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="border-t-2 border-navy pt-4">
                <h3 className="font-bold">{v.title}</h3>
                <p className="mt-2">{v.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <Container className="py-14">
        <h2 className={title}>Comment ça se passe</h2>
        <ol className="mt-6 border-t border-line">
          {roadmap.map((r) => (
            <li key={r.step} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[3rem_14rem_1fr]">
              <span className="font-display text-xl font-bold text-yellow">{Number(r.step)}</span>
              <h3 className="font-bold">{r.title}</h3>
              <p className="text-muted">{r.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8"><ButtonLink href="/rejoindre">Rejoindre le club</ButtonLink></div>
      </Container>
    </>
  );
}
