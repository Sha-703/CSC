"use client";

import { useState, type FormEvent } from "react";
import { Send, MessageCircle } from "lucide-react";
import { site } from "@/content/site";

const interests = [
  "Web & mobile",
  "Algorithmique",
  "Data & IA",
  "Cybersécurité",
  "Cloud & DevOps",
  "Design / UI",
  "Animer un atelier",
];

export function JoinForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [level, setLevel] = useState("Débutant");
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const toggle = (item: string) =>
    setSelected((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]));

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lines = [
      "Bonjour CSC,",
      "",
      `Nom : ${name}`,
      `Contact : ${contact}`,
      `Niveau : ${level}`,
      `Centres d'intérêt : ${selected.length ? selected.join(", ") : "À découvrir"}`,
      message ? `Message : ${message}` : "",
      "",
      "Je souhaite rejoindre le club.",
    ].filter(Boolean);
    const body = lines.join("\n");

    // Un lien de communauté n'accepte pas de texte prérempli : on copie le message avant d'ouvrir WhatsApp.
    void navigator.clipboard?.writeText(body).catch(() => {});
    window.open(site.whatsappGroup, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="card-surface space-y-6 rounded-lg p-7 sm:p-9">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-yellow">// formulaire d'adhésion</p>
        <h3 className="mt-2 font-display text-2xl font-bold">Dis-nous qui tu es</h3>
        <p className="mt-2 text-sm text-muted">
          Aucune donnée n'est stockée sur ce site : ton message est copié, puis la communauté WhatsApp s'ouvre. Colle-le dans la discussion. Les autres membres pourront le voir.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-paper">Nom / prénom *</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ton nom"
            className="mt-2 w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-muted/60 focus:border-yellow focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-paper">Email ou WhatsApp *</span>
          <input
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="email@exemple.com ou +243 ..."
            className="mt-2 w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-muted/60 focus:border-yellow focus:outline-none"
          />
        </label>
      </div>

      <div>
        <span className="text-sm font-medium text-paper">Ton niveau actuel</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {["Débutant", "Intermédiaire", "Avancé", "Curieux"].map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevel(lvl)}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                level === lvl
                  ? "border-yellow bg-yellow/15 text-yellow active:bg-yellow/25"
                  : "border-line bg-ink text-muted hover:border-yellow hover:text-paper active:bg-surface-2"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="text-sm font-medium text-paper">Ce qui t'intéresse (facultatif)</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {interests.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => toggle(item)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                selected.includes(item)
                  ? "border-red-soft bg-red/20 text-red-soft active:bg-red/30"
                  : "border-line bg-ink text-muted hover:border-yellow hover:text-paper active:bg-surface-2"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <label className="block">
        <span className="text-sm font-medium text-paper">Message (facultatif)</span>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Une question, une idée d'atelier, un projet que tu aimerais lancer..."
          className="mt-2 w-full rounded-lg border border-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-muted/60 focus:border-yellow focus:outline-none"
        />
      </label>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-yellow bg-yellow px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-[#ffd24a] hover:bg-[#ffd24a] active:bg-[#e5ad00] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {site.whatsappNumber ? (
          <MessageCircle className="h-4 w-4" />
        ) : (
          <Send className="h-4 w-4" />
        )}
        Envoyer ma demande
      </button>

      <p className="border-t border-line pt-4 text-sm text-muted">
        Tu préfères directement ?{" "}
        <a
          href={site.whatsappGroup}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-yellow hover:underline"
        >
          Rejoindre le groupe WhatsApp du CSC
        </a>
      </p>

      {sent && (
        <p className="rounded-lg border border-yellow/40 bg-yellow/10 px-4 py-3 text-sm text-yellow" role="status">
          Message copié : colle-le dans la communauté WhatsApp. Si rien ne s’ouvre, écris-nous à {site.contactEmail}.
        </p>
      )}
    </form>
  );
}
