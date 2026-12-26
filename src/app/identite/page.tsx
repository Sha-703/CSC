import type { Metadata } from "next";
import { Download, Check, AlertTriangle } from "lucide-react";
import { Badge, Container, PageHero, Section, SectionHeading, Tag } from "@/components/ui";
import { palette, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Identité visuelle",
  description: "Charte graphique officielle du CSC — Computer Science Club, Club des Sciences Informatiques de l'ISP Mbanza Ngungu.",
};

const downloads = [
  { label: "Logo couleur (PNG transparent)", file: "/brand/logo-officiel.png" },
  { label: "Logo couleur (JPG)", file: "/brand/logo-officiel.jpg" },
  { label: "Logo pastille blanche (PNG)", file: "/brand/logo-officiel-disc.png" },
  { label: "Vectoriel bleu de nuit (SVG)", file: "/brand/logo-officiel-navy.svg" },
  { label: "Vectoriel blanc (SVG)", file: "/brand/logo-officiel-white.svg" },
  { label: "Vectoriel noir (SVG)", file: "/brand/logo-officiel-black.svg" },
  { label: "Favicon (SVG)", file: "/brand/favicon.svg" },
  { label: "Image de partage (PNG)", file: "/brand/og.png" },
];

export default function IdentitePage() {
  return (
    <>
      <PageHero
        eyebrow="Identité officielle"
        title={
          <>
            L'identité de <span className="text-yellow">CSC</span>, fidèle au club.
          </>
        }
        description={`Bleu de nuit, jaune et rouge : les couleurs du logo officiel du ${site.subtitle} — ${site.school}.`}
      />

      <Section>
        <Container>
          <SectionHeading eyebrow="Logo officiel" title="Le blason du CSC" />
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <div className="bg-paper flex min-h-80 items-center justify-center rounded-lg p-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-officiel.png" alt="Logo officiel du CSC" className="h-72 w-auto object-contain" />
            </div>
            <div className="card-surface bg-grid flex min-h-80 items-center justify-center rounded-lg p-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-officiel-disc.png" alt="Logo CSC sur pastille blanche" className="h-64 w-auto object-contain" />
            </div>
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div className="card-surface rounded-lg p-6">
              <h3 className="font-display text-lg font-bold">Lecture du blason</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Le <strong className="text-paper">mortier</strong> rattache le club à l'ISP Mbanza Ngungu ;
                l'<strong className="text-paper">ordinateur marqué &lt;/&gt;</strong> représente l'informatique dans
                toutes ses dimensions ; le <strong className="text-paper">ruban jaune et rouge</strong> et les
                <strong className="text-paper"> pixels colorés</strong> donnent son énergie à la communauté. Le blason
                porte les mentions <em>Computer Science Club</em>, <em>Club des Sciences Informatiques</em> et{' '}
                <em>ISP Mbanza Ngungu</em>.
              </p>
            </div>
            <div className="card-surface rounded-lg p-6">
              <h3 className="font-display text-lg font-bold">À télécharger</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {downloads.map((d) => (
                  <a
                    key={d.file}
                    href={d.file}
                    download
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-ink px-3 py-2 text-xs font-medium text-paper transition-colors hover:border-yellow/60 hover:text-yellow"
                  >
                    <Download className="h-3.5 w-3.5" /> {d.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-line/60 bg-surface/25">
        <Container>
          <SectionHeading
            eyebrow="Couleurs"
            title="Palette officielle"
            description="Bleu de nuit, jaune et rouge : les trois couleurs du blason, complétées par leurs nuances pour le web."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {palette.map((c) => (
              <div key={c.name} className="card-surface overflow-hidden rounded-lg">
                <div className="flex h-24 items-end justify-between p-4" style={{ backgroundColor: c.hex }}>
                  <span
                    className="font-mono text-xs font-bold"
                    style={{ color: c.on === "dark" ? "#011955" : "#F7F9FF" }}
                  >
                    {c.hex}
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-display text-base font-bold">{c.name}</p>
                  <p className="text-xs text-muted">{c.role}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted">
            Règle de contraste : les boutons principaux sont <strong className="text-yellow">jaune #FEC202</strong>{' '}
            avec texte <strong className="text-paper">bleu de nuit #011955</strong>. Le rouge vif{' '}
            <strong className="text-red-soft">#FF6B61</strong> sert d'accent secondaire lisible sur fond sombre ; le
            rouge du logo <strong className="text-paper">#C80702</strong> reste réservé aux éléments graphiques.
          </p>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-8 lg:grid-cols-3">
          <div className="card-surface rounded-lg p-7">
            <Badge>Typographie</Badge>
            <h3 className="mt-5 font-display text-3xl font-bold">Space Grotesk</h3>
            <p className="mt-2 text-sm text-muted">Titres, chiffres et accroches.</p>
            <p className="mt-6 font-display text-2xl font-bold">IBM Plex Sans</p>
            <p className="mt-2 text-sm text-muted">Texte courant, lisible sur mobile et sur ordinateur.</p>
            <p className="mt-6 font-mono text-lg text-yellow">IBM Plex Mono</p>
            <p className="mt-2 text-sm text-muted">Étiquettes, dates, commandes et références techniques.</p>
          </div>

          <div className="card-surface rounded-lg p-7">
            <Badge tone="yellow">Voix & ton</Badge>
            <h3 className="mt-5 font-display text-xl font-bold">Clair, ouvert, encourageant</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow" /> Tutoiement, phrases courtes, français simple.</li>
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow" /> On parle de <strong className="text-paper">toute</strong> l'informatique : code, réseaux, sécurité, matériel, data, bureautique.</li>
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow" /> On valorise l'essai et l'entraide, jamais le « niveau ».</li>
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow" /> Identité : « {site.subtitle} · {site.school} ».</li>
            </ul>
          </div>

          <div className="card-surface rounded-lg p-7">
            <Badge tone="red">Règles d'usage</Badge>
            <h3 className="mt-5 font-display text-xl font-bold">À respecter</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow" /> Utiliser le logo officiel en priorité, sur fond clair ou sur la pastille blanche.</li>
              <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow" /> Pour un fond sombre, poser la pastille blanche ou employer la version vectorielle blanche.</li>
              <li className="flex gap-2"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-soft" /> Ne pas changer les couleurs officielles ni déformer le blason.</li>
              <li className="flex gap-2"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-soft" /> Garder une zone de respiration autour du logo.</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              <Tag>Affiches</Tag> <Tag>Réseaux</Tag> <Tag>T-shirts</Tag> <Tag>Documents</Tag>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
