import type { Metadata } from "next";
import { Mail, MessageCircle, MapPin } from "lucide-react";
import { Badge, ButtonLink, Container, PageHero, Section, SectionHeading } from "@/components/ui";
import { JoinForm } from "@/components/JoinForm";
import { faq, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Rejoindre",
  description: "Comment rejoindre le CSC — Computer Science Club de l'ISP Mbanza Ngungu : formulaire, contact et questions fréquentes.",
};

export default function RejoindrePage() {
  return (
    <>
      <PageHero
        eyebrow="Rejoindre"
        title={
          <>
            Hey, bienvenue <span className="text-yellow">chez CSC.</span>
          </>
        }
        description="Pas de formulaire administratif interminable : rejoins la communauté WhatsApp ou envoie-nous un message."
      />

      <div className="border-b border-line bg-navy">
        <Container className="flex flex-col justify-between gap-5 py-7 sm:flex-row sm:items-center">
          <div>
            <Badge tone="yellow">Communauté</Badge>
            <h2 className="mt-3 font-display text-xl font-bold sm:text-2xl">
              Rejoins le groupe WhatsApp du CSC
            </h2>
            <p className="mt-1 max-w-xl text-sm text-muted">
              Les annonces d'ateliers, les dates des événements et les échanges entre membres se passent là.
            </p>
          </div>
          <ButtonLink href={site.whatsappGroup}>Ouvrir le groupe WhatsApp</ButtonLink>
        </Container>
      </div>

      <Section>
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Badge tone="yellow">Adhésion libre</Badge>
            <h2 className="mt-4 font-display text-3xl font-bold">Viens comme tu es</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Étudiant, autodidacte, en reconversion ou simplement curieux : si tu veux apprendre et construire, le
              club est fait pour toi.
            </p>
            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-yellow" />
                <div>
                  <p className="font-semibold text-paper">Email du club</p>
                  <a href={`mailto:${site.contactEmail}`} className="text-muted hover:text-yellow">
                    {site.contactEmail}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-yellow" />
                <div>
                  <p className="font-semibold text-paper">Groupe WhatsApp de la communauté</p>
                  <a
                    href={site.whatsappGroup}
                    target="_blank"
                    rel="noreferrer"
                    className="break-all text-muted hover:text-yellow"
                  >
                    Rejoindre le groupe
                  </a>
                </div>
              </li>
              {site.whatsappNumber && (
                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-yellow" />
                  <div>
                    <p className="font-semibold text-paper">Message direct</p>
                    <a
                      href={`https://wa.me/${site.whatsappNumber}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-muted hover:text-yellow"
                    >
                      Écrire au club
                    </a>
                  </div>
                </li>
              )}
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-yellow" />
                <div>
                  <p className="font-semibold text-paper">Où ?</p>
                  <p className="text-muted">{site.location} · lieux annoncés avant chaque séance</p>
                </div>
              </li>
            </ul>
            <p className="mt-8 rounded-lg border border-yellow/30 bg-yellow/5 p-4 font-mono text-xs leading-relaxed text-yellow">
              // astuce : le groupe WhatsApp est le moyen le plus rapide de suivre les annonces et de nous écrire.
            </p>
          </div>

          <div className="lg:col-span-8">
            <JoinForm />
          </div>
        </Container>
      </Section>

      <Section className="border-t border-line/60 bg-surface/25">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Questions fréquentes" />
          <div className="mt-10 divide-y divide-line rounded-lg border border-line bg-surface/60">
            {faq.map((item) => (
              <details key={item.q} className="group p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-paper">
                  {item.q}
                  <span className="font-mono text-xl text-yellow transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
