"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui";

type Item = Record<string, string | string[]>;
type Key = "events" | "pastEvents" | "programs";
type Data = Record<Key, Item[]> & { sha: string };

const EVENT = { title: "Titre", date: "Date et heure", type: "Type", place: "Lieu", description: "Description" };
const SECTIONS: Record<Key, { label: string; fields: Record<string, string> }> = {
  events: { label: "Événements à venir", fields: EVENT },
  pastEvents: { label: "Archives", fields: EVENT },
  programs: {
    label: "Programmes",
    fields: { title: "Titre", duration: "Fréquence", level: "Niveau", description: "Description", items: "Points (un par ligne)" },
  },
};

const input = "mt-1 w-full rounded border border-line bg-ink px-3 py-2 text-paper focus:border-yellow focus:outline-none";
const button = "rounded border border-line px-4 py-2 text-sm font-semibold hover:border-yellow disabled:opacity-50";

export function AdminPanel() {
  const [data, setData] = useState<Data | null>(null);
  const [tab, setTab] = useState<Key>("events");
  const [status, setStatus] = useState("Chargement…");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/content")
      .then(async (r) => {
        const json = await r.json().catch(() => null);
        if (!r.ok || !json) throw new Error(json?.error ?? `Fonction /api/content introuvable ou en panne (code ${r.status}).`);
        setData(json);
        setStatus("");
      })
      .catch((e: Error) => setStatus(`Impossible de charger le contenu. ${e.message}`));
  }, []);

  async function publish() {
    setBusy(true);
    setNotice(null);
    try {
      const r = await fetch("/api/content", { method: "POST", body: JSON.stringify(data) });
      const json = await r.json();
      if (!r.ok) throw new Error(json.error);
      setData((d) => d && { ...d, sha: json.sha });
      setNotice({ ok: true, text: "Modifications enregistrées. Elles seront visibles sur le site dans quelques minutes." });
    } catch (e) {
      setNotice({ ok: false, text: `Rien n'a été enregistré. ${e instanceof Error ? e.message : ""}` });
    } finally {
      setBusy(false);
    }
  }

  const setList = (list: Item[]) => setData((d) => d && { ...d, [tab]: list });

  return (
    <Container className="py-10">
      <h1 className="font-display text-3xl font-bold">Administration</h1>
      <p role="status" className="mt-2 text-muted">{status}</p>
      {data && (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            {(Object.keys(SECTIONS) as Key[]).map((k) => (
              <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={`${button} ${tab === k ? "bg-surface-2" : ""}`}>
                {SECTIONS[k].label}
              </button>
            ))}
          </div>
          {data[tab].map((item, i) => (
            <fieldset key={i} className="mt-6 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
              {Object.entries(SECTIONS[tab].fields).map(([key, label]) => {
                const long = key === "description" || key === "items";
                const value = Array.isArray(item[key]) ? (item[key] as string[]).join("\n") : (item[key] ?? "");
                const change = (v: string) =>
                  setList(data[tab].map((it, j) => (j === i ? { ...it, [key]: key === "items" ? v.split("\n") : v } : it)));
                return (
                  <label key={key} className={long ? "sm:col-span-2" : ""}>
                    <span className="text-sm">{label}</span>
                    {long ? (
                      <textarea rows={4} className={input} value={value} onChange={(e) => change(e.target.value)} />
                    ) : (
                      <input className={input} value={value} onChange={(e) => change(e.target.value)} />
                    )}
                  </label>
                );
              })}
              <button
                type="button"
                className={`${button} justify-self-start`}
                onClick={() => window.confirm("Supprimer cet élément ?") && setList(data[tab].filter((_, j) => j !== i))}
              >
                Supprimer
              </button>
            </fieldset>
          ))}
          <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
            <button type="button" className={button} onClick={() => setList([...data[tab], {}])}>Ajouter</button>
            <button type="button" disabled={busy} onClick={publish} className="rounded bg-yellow px-5 py-2 text-sm font-semibold text-navy disabled:opacity-50">
              {busy ? "Publication…" : "Publier"}
            </button>
          </div>
        </>
      )}
      {notice && (
        <div
          role={notice.ok ? "status" : "alert"}
          className={`menu-enter fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-lg items-center gap-4 rounded-lg border-2 bg-paper p-4 text-navy ${notice.ok ? "border-[#15803d]" : "border-red"}`}
        >
          <p className="flex-1 font-semibold">{notice.text}</p>
          <button type="button" onClick={() => setNotice(null)} className="rounded border border-navy px-3 py-1 text-sm">Fermer</button>
        </div>
      )}
    </Container>
  );
}
