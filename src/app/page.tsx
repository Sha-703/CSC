import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Badge, ButtonLink, Container } from "@/components/ui";

export default function HomePage() {
  return (
    <section className="min-h-screen bg-navy text-paper">
      <Container className="max-w-2xl mx-auto py-12">
        <Badge tone="yellow">CSC</Badge>
        <h1 className="mt-4 text-display">CSC — Club des Sciences Informatiques</h1>
        <p className="mt-4 text-body">Explore, pratique, partage.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link href="/domaines" className="nav-link">
            <h3 className="font-medium">Domaines</h3>
            <p>Développement, réseaux, sécurité</p>
          </Link>
          <Link href="/programmes" className="nav-link">
            <h3 className="font-medium">Programmes</h3>
            <p>Ateliers, laboratoire</p>
          </Link>
          <Link href="/rejoindre" className="nav-link">
            <h3 className="font-medium">Rejoindre</h3>
            <p>Rejoins le club</p>
          </Link>
        </div>
      </Container>
    </section>
  );
}