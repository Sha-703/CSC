import type { Metadata } from "next";
import { Calendar, MapPin } from "lucide-react";
import { Badge, ButtonLink, Container, PageHero, Section, SectionHeading, Tag } from "@/components/ui";
import { events, pastEvents, type EventItem } from "@/content/site";

export const metadata: Metadata = {
  title: "Événements",
  description: "Agenda des ateliers, laboratoires, défis techniques et rencontres du CSC — ISP Mbanza Ngungu.",
};

function EventCard({ event }: { event: EventItem }) {
  return (
    <article className="card-surface card-hover flex flex-col rounded-lg p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge tone={event.status === "À venir" ? "yellow" : "neutral"}>{event.status}</Badge>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-red-soft">
          <Calendar className="h-3.5 w-3.5" /> {event.date}
        </span>
      </div>
      <h3 className="mt-5 font-display text-xl font-bold">{event.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{event.description}</p>
      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-4">
        <Tag>{event.type}</Tag>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
          <MapPin className="h-3.5 w-3.5" /> {event.place}
        </span>
      </div>
    </article>
  );
}

export default function EvenementsPage() {
  return (
    <>
      <PageHero
        eyebrow="Événements"
        title={
          <>
            L'agenda du club, <span className="text-yellow">en mouvement.</span>
          </>
        }
        description="Rencontres d'accueil, ateliers tous domaines et séances de laboratoire. Les dates et lieux sont confirmés avec les membres."
      />

      <Section>
        <Container>
          <SectionHeading eyebrow="À venir" title="Prochaines sessions" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {events.map((e) => (
              <EventCard key={e.title} event={e} />
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-t border-line/60 bg-surface/25">
        <Container>
          <SectionHeading eyebrow="Archives" title="Déjà organisés" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {pastEvents.map((e) => (
              <EventCard key={e.title} event={e} />
            ))}
          </div>
          <div className="card-surface mt-8 flex flex-col justify-between gap-4 rounded-lg p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-bold">Une idée d'atelier ou d'événement ?</h3>
              <p className="mt-1 text-sm text-muted">Propose ton thème : les meilleures idées deviennent des sessions.</p>
            </div>
            <ButtonLink href="/rejoindre">Proposer une idée</ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
