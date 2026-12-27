import type { Metadata } from "next";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { programs } from "@/content/site";

export const metadata: Metadata = { title: "Programmes", description: "Ateliers et laboratoire du CSC." };

export default function ProgrammesPage() {
  return (
    <>
      <PageHero title="Programmes" description="Ce que nous faisons, à quel rythme et pour qui." />
      <Container className="py-10">
        {programs.map((p) => (
          <article key={p.id} id={p.id} className="grid gap-4 border-b border-line py-8 md:grid-cols-[1fr_2fr] md:gap-10">
            <div>
              <h2 className="font-display text-2xl font-bold">{p.title}</h2>
              <p className="mt-2 text-sm text-muted">{p.duration}</p>
              <p className="text-sm text-muted">{p.level}</p>
            </div>
            <div>
              <p className="max-w-prose leading-relaxed">{p.description}</p>
              <ul className="mt-4 grid list-disc gap-x-8 gap-y-1 pl-5 text-muted sm:grid-cols-2">
                {p.items?.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          </article>
        ))}
        <div className="mt-8">
          <ButtonLink href="/rejoindre">Rejoindre le club</ButtonLink>
        </div>
      </Container>
    </>
  );
}
