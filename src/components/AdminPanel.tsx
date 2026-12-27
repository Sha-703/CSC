"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui";

type Item = Record<string, string | string[]>;
type Key = "events" | "pastEvents" | "programs";
type Photo = { src: string; caption: string };
type Data = Record<Key, Item[]> & { sha: string; gallery: Photo[] };

function send(body: unknown) {
  const password = sessionStorage.getItem("csc_password") ?? "";
  return fetch("/api/content", { method: "POST", headers: { "x-password": encodeURIComponent(password) }, body: JSON.stringify(body) });
}

// Réduit la photo avant l'envoi (1600 px maximum, JPEG).
async function shrink(file: File) {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.8);
}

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
  const [tab, setTab] = useState<Key | "gallery">("events");
  const [previews, setPreviews] = useState<Record<string, string>>({});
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
    if (data?.events.some((e) => !e.photo)) {
      setNotice({ ok: false, text: "Rien n'a été enregistré. Ajoute une photo à chaque événement à venir." });
      return;
    }
    setBusy(true);
    setNotice(null);
    try {
      const r = await send(data);
      if (r.status === 401) {
        sessionStorage.setItem("csc_password", window.prompt("Mot de passe administrateur") ?? "");
        throw new Error("Mot de passe demandé : clique de nouveau sur Publier.");
      }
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
  const setGallery = (change: (g: Photo[]) => Photo[]) => setData((d) => d && { ...d, gallery: change(d.gallery) });

  async function addPhoto(file: File, done: (src: string) => void) {
    setBusy(true);
    setNotice(null);
    try {
      const url = await shrink(file);
      const r = await send({ upload: url.split(",")[1] });
      if (r.status === 401) sessionStorage.setItem("csc_password", window.prompt("Mot de passe administrateur") ?? "");
      const json = await r.json();
      if (!r.ok) throw new Error(json.error);
      setPreviews((p) => ({ ...p, [json.src]: url }));
      done(json.src);
      setNotice({ ok: true, text: "Photo envoyée. Clique sur Publier pour l'enregistrer." });
    } catch (e) {
      setNotice({ ok: false, text: `Photo non ajoutée. ${e instanceof Error ? e.message : ""}` });
    } finally {
      setBusy(false);
    }
  }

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
            <button type="button" aria-pressed={tab === "gallery"} onClick={() => setTab("gallery")} className={`${button} ${tab === "gallery" ? "bg-surface-2" : ""}`}>
              Photos
            </button>
          </div>
          {tab === "gallery" && (
            <div className="mt-6 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
              {data.gallery.map((g) => (
                <div key={g.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={previews[g.src] ?? g.src} alt="" className="aspect-[4/3] w-full rounded object-cover" />
                  <label className="mt-2 block text-sm">
                    Légende
                    <input className={input} value={g.caption} onChange={(e) => setGallery((all) => all.map((x) => (x.src === g.src ? { ...x, caption: e.target.value } : x)))} />
                  </label>
                  <button type="button" className={`${button} mt-2`} onClick={() => window.confirm("Retirer cette photo ?") && setGallery((all) => all.filter((x) => x.src !== g.src))}>
                    Retirer
                  </button>
                </div>
              ))}
              {data.gallery.length < 5 && <label className="block text-sm sm:col-span-2">
                Ajouter une photo ({data.gallery.length} sur 5)
                <input type="file" accept="image/*" disabled={busy} className={input} onChange={(e) => { const f = e.target.files?.[0]; if (f) void addPhoto(f, (src) => setGallery((g) => [...g, { src, caption: "" }])); e.target.value = ""; }} />
              </label>}
            </div>
          )}
          {tab !== "gallery" && data[tab].length === 0 && (
            <p className="mt-6 border-t border-line pt-6 text-muted">
              Rien ici pour le moment. Clique sur le bouton ci-dessous pour remplir un nouveau formulaire{tab === "pastEvents" ? ", ou sur « Archiver » depuis un événement à venir" : ""}.
            </p>
          )}
          {tab !== "gallery" && data[tab].map((item, i) => (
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
              {tab !== "programs" && (
                <label className="text-sm sm:col-span-2">
                  Photo de l&apos;événement
                  {item.photo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={previews[item.photo as string] ?? (item.photo as string)} alt="" className="my-2 w-48 rounded" />
                  )}
                  <input type="file" accept="image/*" disabled={busy} className={input} onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void addPhoto(f, (src) => setData((d) => d && { ...d, [tab]: d[tab as Key].map((it, j) => (j === i ? { ...it, photo: src } : it)) }));
                    e.target.value = "";
                  }} />
                </label>
              )}
              {tab === "events" && (
                <button
                  type="button"
                  className={`${button} justify-self-start`}
                  onClick={() => {
                    setData((d) => d && { ...d, events: d.events.filter((_, j) => j !== i), pastEvents: [item, ...d.pastEvents] });
                    setNotice({ ok: true, text: "Événement déplacé dans les archives. Clique sur Publier pour l'enregistrer." });
                  }}
                >
                  Archiver
                </button>
              )}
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
            {tab !== "gallery" && <button type="button" className={button} onClick={() => setList([...data[tab], {}])}>{tab === "events" ? "Ajouter un événement" : tab === "pastEvents" ? "Ajouter une archive" : "Ajouter un programme"}</button>}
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
