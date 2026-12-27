import type { Metadata } from "next";
import { EventList } from "@/components/EventList";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { events } from "@/content/site";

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
        <div className="mt-8">
          <ButtonLink href="/rejoindre">Proposer une idée</ButtonLink>
        </div>
      </Container>
    </>
  );
}
