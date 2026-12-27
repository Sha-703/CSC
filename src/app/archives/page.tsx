import type { Metadata } from "next";
import { EventList } from "@/components/EventList";
import { Container, PageHero } from "@/components/ui";
import { pastEvents } from "@/content/site";

export const metadata: Metadata = { title: "Archives", description: "Les événements passés du CSC." };

export default function ArchivesPage() {
  return (
    <>
      <PageHero title="Archives" description="Les événements que le club a déjà organisés." />
      <Container className="py-12">
        <EventList items={pastEvents} empty="Aucune archive pour le moment." />
      </Container>
    </>
  );
}
