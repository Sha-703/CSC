import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Badge, ButtonLink } from "@/components/ui";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <section className="relative border-b-2 border-line bg-grid">
      <div className="absolute inset-y-0 left-0 w-1 bg-navy" />
      <div className="max-w-2xl mx-auto py-14 px-6 text-center">
        <Badge tone="red">{site.school} · {site.location}</Badge>
        <h1 className="mt-5 text-3xl font-bold">CSC — Club des Sciences Informatiques</h1>
        <p className="mt-4 text-base">Explore, pratique, partage.</p>
        <div className="mt-8 flex gap-3">
          <ButtonLink href="/domaines">Domaines</ButtonLink>
          <ButtonLink href="/programmes">Programmes</ButtonLink>
          <ButtonLink href="/rejoindre">Rejoindre</ButtonLink>
        </div>
      </div>
    </section>
  );
}