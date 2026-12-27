import type { Metadata } from "next";
import { EventList } from "@/components/EventList";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { events, pastEvents } from "@/content/site";

export const metadata: Metadata = {
  title: "Événements",
  description: "Agenda du CSC, ISP Mbanza Ngungu.",
};

export default function EvenementsPage() {
  return (
    <>
      <PageHero title="Événements" description="Les dates et les lieux sont confirmés avec les membres." />
      <Container className="py-12">
        <h2 className="font-display text-2xl font-bold">À venir</h2>
        <EventList items={events} empty="Aucune date annoncée pour le moment." />
        <h2 className="mt-14 font-display text-2xl font-bold">Déjà organisés</h2>
        <EventList items={pastEvents} empty="Les archives sont encore vides." />
        <div className="mt-8">
          <ButtonLink href="/rejoindre">Proposer une idée</ButtonLink>
        </div>
      </Container>
    </>
  );
}
