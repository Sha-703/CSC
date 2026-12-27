import Image from "next/image";
import Link from "next/link";
import { EventList } from "@/components/EventList";
import { ButtonLink, Container } from "@/components/ui";
import { domains, events, gallery, programs, roadmap, site, values } from "@/content/site";

// Pour mettre une vraie photo : ajoute-la dans public/images et change ce chemin.
const PHOTO = "/images/accueil.svg";
const title = "font-display text-2xl font-bold sm:text-3xl";

export default function HomePage() {
  return (
    <>
      <section className="bg-navy">
        <Container className="grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-2">
          <div>
            <h1 className="font-display text-3xl font-bold leading-tight sm:text-5xl">Club des Sciences Informatiques</h1>
            <p className="mt-4 text-lg text-muted">{site.school}</p>
            <p className="mt-4 max-w-prose leading-relaxed">Réseaux, développement, sécurité, maintenance : on apprend en pratiquant, ensemble.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/rejoindre">Rejoindre le club</ButtonLink>
              <ButtonLink href="/evenements" variant="secondary">Voir les événements</ButtonLink>
            </div>
          </div>
          <Image src={PHOTO} alt="Ordinateurs reliés en réseau" width={640} height={440} priority unoptimized className="h-auto w-full rounded-lg object-cover" />
        </Container>
      </section>

      <Container className="py-14">
        <h2 className={title}>Ce qu&apos;on apprend</h2>
        <div className="mt-6 grid gap-8 md:grid-cols-3">
          {domains.map((d) => (
            <div key={d.name} className="border-t-2 border-yellow pt-4">
              <h3 className="font-display text-xl font-bold">{d.name}</h3>
              <p className="mt-2 text-muted">{d.summary}</p>
            </div>
          ))}
        </div>
        <p className="mt-6"><Link href="/domaines" className="underline">Tous les domaines</Link></p>
      </Container>

      <Container className="pb-14">
        <h2 className={title}>La vie du club</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[0, 1, 2, 3, 4].map((i) => {
            const g = gallery[i];
            return (
              <figure key={i} className={`relative overflow-hidden rounded-lg bg-surface ${i === 0 ? "col-span-2 row-span-2" : ""} aspect-[4/3]`}>
                {g ? (
                  <Image src={g.src} alt={g.caption || "Photo du club"} fill unoptimized className="object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-muted">Photo à venir</div>
                )}
                {g?.caption && <figcaption className="absolute inset-x-0 bottom-0 bg-ink/80 px-3 py-1 text-sm">{g.caption}</figcaption>}
              </figure>
            );
          })}
        </div>
      </Container>

      <section className="bg-paper text-navy">
        <Container className="grid gap-8 py-14 lg:grid-cols-[1fr_2fr]">
          <h2 className={title}>L&apos;esprit du club</h2>
          <dl>
            {values.map((v) => (
              <div key={v.title} className="grid gap-1 border-b border-navy/20 py-4 sm:grid-cols-[14rem_1fr]">
                <dt className="font-bold">{v.title}</dt>
                <dd>{v.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Container className="grid gap-12 py-14 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 className={title}>Prochains rendez-vous</h2>
          <EventList items={events.slice(0, 3)} empty="Aucune date annoncée pour le moment." />
          <p className="mt-6"><Link href="/evenements" className="underline">Tout l&apos;agenda</Link></p>
        </div>
        <div>
          <h2 className={title}>Programmes</h2>
          <ul className="mt-4 border-t border-line">
            {programs.map((p) => (
              <li key={p.id} className="border-b border-line">
                <Link href={`/programmes#${p.id}`} className="block py-4 hover:underline">
                  <span className="block font-bold">{p.title}</span>
                  <span className="text-sm text-muted">{p.duration}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <section className="border-t border-line bg-surface">
        <Container className="py-14">
          <h2 className={title}>Comment nous rejoindre</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-2">
            {roadmap.map((r) => (
              <li key={r.step}>
                <h3 className="font-display text-xl font-bold">{Number(r.step)}. {r.title}</h3>
                <p className="mt-2 text-muted">{r.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8"><ButtonLink href="/rejoindre">Rejoindre le club</ButtonLink></div>
        </Container>
      </section>
    </>
  );
}
