import Link from "next/link";
import { EventList } from "@/components/EventList";
import { ButtonLink, Container } from "@/components/ui";
import { events, programs, site } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <section className="border-b border-line bg-navy">
        <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[3fr_2fr]">
          <div>
            <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl">Club des Sciences Informatiques</h1>
            <p className="mt-3 text-lg text-muted">{site.school}, {site.location}</p>
            <p className="mt-6 max-w-prose leading-relaxed">Réseaux, développement, sécurité, maintenance : on apprend en pratiquant, ensemble.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/rejoindre">Rejoindre le club</ButtonLink>
              <ButtonLink href="/domaines" variant="secondary">Voir les domaines</ButtonLink>
            </div>
          </div>
          <ul className="self-end border-t border-line">
            {programs.map((p) => (
              <li key={p.id} className="border-b border-line">
                <Link href={`/programmes#${p.id}`} className="block py-4 hover:underline focus-visible:underline">
                  <span className="block font-display text-lg font-bold">{p.title}</span>
                  <span className="text-sm text-muted">{p.duration}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <Container className="py-12">
        <h2 className="font-display text-2xl font-bold">Prochains rendez-vous</h2>
        <EventList items={events.slice(0, 3)} empty="Aucune date annoncée pour le moment." />
        <p className="mt-6"><Link href="/evenements" className="underline">Tout l&apos;agenda</Link></p>
      </Container>
    </>
  );
}
