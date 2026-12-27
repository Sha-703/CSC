"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Check, Trash2, ArrowUp, ArrowDown, Plus, RefreshCw, LogOut, Save, ExternalLink } from "lucide-react";
import { Badge, ButtonLink, Container, Section } from "@/components/ui";
import defaultData from "@/content/data.json";
import { checkToken, readContent, writeContent, SESSION_KEY } from "@/lib/github";

type Field = { key: string; label: string; type?: "text" | "textarea" | "list" };
type Item = Record<string, unknown>;
type Data = Record<string, unknown>;

const COLLECTIONS: Record<string, { label: string; fields: Field[] }> = {
  events: {
    label: "Événements à venir",
    fields: [
      { key: "title", label: "Titre" },
      { key: "date", label: "Date / heure" },
      { key: "status", label: "Statut" },
      { key: "type", label: "Type" },
      { key: "place", label: "Lieu" },
      { key: "description", label: "Description", type: "textarea" },
    ],
  },
  pastEvents: {
    label: "Archives",
    fields: [
      { key: "title", label: "Titre" },
      { key: "date", label: "Date" },
      { key: "status", label: "Statut" },
      { key: "type", label: "Type" },
      { key: "place", label: "Lieu" },
      { key: "description", label: "Description", type: "textarea" },
    ],
  },
  programs: {
    label: "Programmes",
    fields: [
      { key: "id", label: "Identifiant (unique)" },
      { key: "eyebrow", label: "Étiquette" },
      { key: "title", label: "Titre" },
      { key: "duration", label: "Fréquence / durée" },
      { key: "level", label: "Niveau" },
      { key: "description", label: "Description", type: "textarea" },
      { key: "items", label: "Points (un par ligne)", type: "list" },
    ],
  },
  projects: {
    label: "Projets",
    fields: [
      { key: "name", label: "Nom" },
      { key: "tag", label: "Catégorie" },
      { key: "status", label: "Statut" },
      { key: "description", label: "Description", type: "textarea" },
      { key: "stack", label: "Outils / technologies (un par ligne)", type: "list" },
    ],
  },
  roles: {
    label: "Équipe / pôles",
    fields: [
      { key: "title", label: "Pôle" },
      { key: "tag", label: "Étiquette" },
      { key: "text", label: "Description", type: "textarea" },
    ],
  },
  domains: {
    label: "Domaines IT",
    fields: [
      { key: "name", label: "Nom" },
      { key: "icon", label: "Icône (code, network, shield, server, database, cpu, brain, cloud, monitor)" },
      { key: "summary", label: "Résumé", type: "textarea" },
      { key: "activities", label: "Activités (une par ligne)", type: "list" },
      { key: "level", label: "Niveau" },
    ],
  },
  faq: {
    label: "FAQ",
    fields: [
      { key: "q", label: "Question" },
      { key: "a", label: "Réponse", type: "textarea" },
    ],
  },
};

const TABS = [
  ...["events", "pastEvents", "programs"].map((key) => ({ key, label: COLLECTIONS[key].label })),
  { key: "site", label: "Général" },
  ...Object.entries(COLLECTIONS).filter(([k]) => !["events", "pastEvents", "programs"].includes(k)).map(([key, c]) => ({ key, label: c.label })),
  { key: "json", label: "JSON brut" },
];

const inputClass =
  "mt-1 w-full rounded-lg border border-line bg-ink px-3 py-2 text-sm text-paper placeholder:text-muted/60 focus:border-yellow focus:outline-none";

export function AdminPanel() {
  const [token, setToken] = useState("");
  const [tokenInput, setTokenInput] = useState("");
  const [login, setLogin] = useState("");
  const [data, setData] = useState<Data | null>(null);
  const [sha, setSha] = useState<string | null>(null);
  const [tab, setTab] = useState("events");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [commitMessage, setCommitMessage] = useState("");
  const [rawJson, setRawJson] = useState("");

  const connect = useCallback(async (tok: string) => {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const user = await checkToken(tok);
      const remote = await readContent(tok);
      setToken(tok);
      setLogin(user.login);
      setSha(remote.sha);
      setData(remote.data ?? (defaultData as Data));
      if (!remote.data) setMessage("Fichier de contenu absent : il sera créé lors de la première publication.");
      sessionStorage.setItem(SESSION_KEY, tok);
    } catch (e) {
      sessionStorage.removeItem(SESSION_KEY);
      setToken("");
      setLogin("");
      setError(e instanceof Error ? e.message : "Connexion impossible.");
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (!saved) return;
    const timer = setTimeout(() => void connect(saved), 0);
    return () => clearTimeout(timer);
  }, [connect]);

  function disconnect() {
    sessionStorage.removeItem(SESSION_KEY);
    setToken("");
    setTokenInput("");
    setLogin("");
    setData(null);
    setSha(null);
    setMessage("");
    setError("");
  }

  async function reload() {
    if (!token) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const remote = await readContent(token);
      setSha(remote.sha);
      setData(remote.data ?? (defaultData as Data));
      setMessage("Contenu rechargé depuis GitHub.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Rechargement impossible.");
    } finally {
      setBusy(false);
    }
  }

  async function publish() {
    if (!token || !data) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const programs = ((data.programs as Item[]) ?? []).map((p) => ({
        ...p,
        items: ((p.items as string[]) ?? []).map((l) => l.trim()).filter(Boolean),
      }));
      const newSha = await writeContent(
        token,
        { ...data, programs },
        sha,
        commitMessage.trim() || "Mise à jour du contenu du site CSC",
      );
      setSha(newSha);
      setCommitMessage("");
      setMessage("Publié sur GitHub. Netlify redéploie le site en quelques secondes.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Publication impossible.");
    } finally {
      setBusy(false);
    }
  }

  function setSection(key: string, value: unknown) {
    setData((prev) => (prev ? { ...prev, [key]: value } : prev));
  }

  /* ---------- Écran de connexion ---------- */
  if (!token || !data) {
    return (
      <Section>
        <Container className="max-w-xl">
          <Badge tone="yellow">Accès réservé</Badge>
          <h1 className="mt-4 font-display text-3xl font-bold">Espace administrateur CSC</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Connecte-toi avec un jeton d&apos;accès personnel GitHub autorisé à lire et écrire le contenu de
            <strong className="text-paper"> Sha-703/CSC</strong>. Le jeton reste uniquement dans cet onglet : il
            n&apos;est jamais écrit dans le site ni envoyé ailleurs que sur l&apos;API GitHub.
          </p>
          <form
            className="card-surface mt-7 space-y-5 p-6"
            onSubmit={(e) => {
              e.preventDefault();
              if (tokenInput.trim()) void connect(tokenInput.trim());
            }}
          >
            <label className="block">
              <span className="text-sm font-medium text-paper">Jeton GitHub (PAT)</span>
              <input
                type="password"
                required
                autoComplete="off"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="github_pat_..."
                className={inputClass}
              />
            </label>
            {error && <p className="rounded-lg border border-red-soft bg-red/15 px-3 py-2 text-sm text-red-soft">{error}</p>}
            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={busy || !tokenInput.trim()}
                className="inline-flex items-center gap-2 rounded-lg border border-yellow bg-yellow px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-[#ffd24a] active:bg-[#e5ad00] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {busy ? "Connexion..." : "Se connecter"}
              </button>
              <ButtonLink href="/" variant="secondary">
                Retour au site
              </ButtonLink>
            </div>
            <p className="border-t border-line pt-4 font-mono text-[11px] leading-relaxed text-muted">
              // Permissions requises : « Contents : Read and write » sur le dépôt Sha-703/CSC.
              En cas de jeton exposé, révoque-le dans GitHub → Settings → Developer settings → Personal access tokens.
            </p>
          </form>
        </Container>
      </Section>
    );
  }

  /* ---------- Interface d'édition ---------- */
  return (
    <Section className="pb-0">
      <Container>
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
          <div>
            <Badge tone="yellow">Admin · {login}</Badge>
            <h1 className="mt-3 font-display text-3xl font-bold">Gestion du contenu</h1>
            <p className="mt-1 text-sm text-muted">
              Modifie les sections puis publie : le fichier <code className="text-yellow">src/content/data.json</code> est
              mis à jour sur GitHub et Netlify redéploie le site.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void reload()}
              disabled={busy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-paper hover:border-yellow hover:text-yellow disabled:opacity-50"
            >
              <RefreshCw className="h-4 w-4" /> Recharger
            </button>
            <button
              type="button"
              onClick={disconnect}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-muted hover:border-red-soft hover:text-red-soft"
            >
              <LogOut className="h-4 w-4" /> Déconnexion
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-paper hover:border-yellow hover:text-yellow"
            >
              Voir le site <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => {
                if (t.key === "json" && data) setRawJson(JSON.stringify(data, null, 2));
                setTab(t.key);
              }}
              className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                tab === t.key
                  ? "border-yellow bg-yellow text-navy"
                  : "border-line bg-surface text-muted hover:border-yellow hover:text-paper"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {message && (
          <p className="mt-4 flex items-center gap-2 rounded-lg border border-yellow bg-yellow/10 px-4 py-3 text-sm text-yellow" role="status">
            <Check className="h-4 w-4 shrink-0" /> {message}
          </p>
        )}
        {error && (
          <p className="mt-4 rounded-lg border border-red-soft bg-red/15 px-4 py-3 text-sm text-red-soft" role="alert">
            {error}
          </p>
        )}

        <div className="mt-6">
          {tab === "site" && <SiteEditor value={(data.site as Data) ?? {}} onChange={(v) => setSection("site", v)} />}

          {COLLECTIONS[tab] && (
            <ItemsEditor
              items={Array.isArray(data[tab]) ? (data[tab] as Item[]) : []}
              fields={COLLECTIONS[tab].fields}
              onChange={(v) => setSection(tab, v)}
            />
          )}

          {tab === "json" && (
            <div className="card-surface p-5">
              <p className="font-mono text-xs text-yellow">// édition directe du fichier complet</p>
              <textarea
                rows={24}
                value={rawJson}
                onChange={(e) => setRawJson(e.target.value)}
                className={`mt-3 w-full rounded-lg border border-line bg-ink p-4 font-mono text-xs text-paper ${inputClass.replace("mt-1 ", "")}`}
              />
              <button
                type="button"
                onClick={() => {
                  try {
                    const parsed = JSON.parse(rawJson);
                    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Objet JSON attendu.");
                    setData(parsed);
                    setMessage("JSON appliqué en mémoire. Clique sur « Publier sur GitHub » pour enregistrer.");
                    setError("");
                  } catch (e) {
                    setError(e instanceof Error ? `JSON invalide : ${e.message}` : "JSON invalide.");
                  }
                }}
                className="mt-3 inline-flex items-center gap-2 rounded-lg border border-yellow bg-yellow px-4 py-2 text-sm font-semibold text-navy hover:bg-[#ffd24a]"
              >
                Appliquer le JSON
              </button>
            </div>
          )}
        </div>

        {/* Barre de publication */}
        <div className="card-surface mt-8 flex flex-col gap-4 p-5 sm:flex-row sm:items-end">
          <label className="flex-1">
            <span className="text-sm font-medium text-paper">Message de commit (facultatif)</span>
            <input
              value={commitMessage}
              onChange={(e) => setCommitMessage(e.target.value)}
              placeholder="Ex. Ajout de l'atelier réseau du 12 décembre"
              className={inputClass}
            />
          </label>
          <button
            type="button"
            onClick={() => void publish()}
            disabled={busy}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-yellow bg-yellow px-6 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-[#ffd24a] active:bg-[#e5ad00] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save className="h-4 w-4" /> {busy ? "En cours..." : "Publier sur GitHub"}
          </button>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Éditeur du bloc Général ---------- */
function SiteEditor({ value, onChange }: { value: Data; onChange: (v: Data) => void }) {
  const longFields = ["baseline", "description", "tagline"];
  return (
    <div className="card-surface space-y-5 p-6">
      <div>
        <Badge tone="yellow">Informations générales</Badge>
        <h2 className="mt-3 font-display text-xl font-bold">Identité & contact</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {Object.entries(value).map(([key, val]) => {
          if (Array.isArray(val)) return null;
          return (
            <label key={key} className={longFields.includes(key) ? "block sm:col-span-2" : "block"}>
              <span className="font-mono text-xs text-muted">{key}</span>
              {longFields.includes(key) ? (
                <textarea
                  rows={3}
                  value={String(val ?? "")}
                  onChange={(e) => onChange({ ...value, [key]: e.target.value })}
                  className={inputClass}
                />
              ) : (
                <input
                  value={String(val ?? "")}
                  onChange={(e) => onChange({ ...value, [key]: e.target.value })}
                  className={inputClass}
                />
              )}
            </label>
          );
        })}
      </div>
      {Array.isArray(value.socials) && (
        <SocialsEditor value={value.socials as { label: string; href: string }[]} onChange={(v) => onChange({ ...value, socials: v })} />
      )}
    </div>
  );
}

function SocialsEditor({ value, onChange }: { value: { label: string; href: string }[]; onChange: (v: { label: string; href: string }[]) => void }) {
  const [text, setText] = useState(value.map((s) => `${s.label}|${s.href}`).join("\n"));
  return (
    <div className="border-t border-line pt-4">
      <label className="block">
        <span className="font-mono text-xs text-muted">socials (format : Nom|URL, un par ligne)</span>
        <textarea
          rows={4}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            const parsed = e.target.value
              .split("\n")
              .map((line) => line.split("|"))
              .filter((p) => p.length === 2 && p[0].trim() && p[1].trim())
              .map((p) => ({ label: p[0].trim(), href: p[1].trim() }));
            onChange(parsed);
          }}
          className={inputClass}
        />
      </label>
    </div>
  );
}

/* ---------- Éditeur générique de listes ---------- */
function ItemsEditor({ items, fields, onChange }: { items: Item[]; fields: Field[]; onChange: (v: Item[]) => void }) {
  const update = (index: number, key: string, value: unknown) =>
    onChange(items.map((it, i) => (i === index ? { ...it, [key]: value } : it)));

  const remove = (index: number) => {
    if (window.confirm("Supprimer cet élément ?")) onChange(items.filter((_, i) => i !== index));
  };
  const move = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };
  const add = () => {
    const blank: Item = {};
    fields.forEach((f) => {
      blank[f.key] = f.type === "list" ? [] : "";
    });
    onChange([...items, blank]);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Badge tone="yellow">{items.length} élément(s)</Badge>
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center gap-1.5 rounded-lg border border-yellow bg-yellow px-3 py-2 text-xs font-semibold text-navy hover:bg-[#ffd24a]"
        >
          <Plus className="h-4 w-4" /> Ajouter
        </button>
      </div>

      {items.map((item, index) => (
        <div key={index} className="card-surface p-5">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <span className="font-mono text-xs text-yellow">#{index + 1} · {String(item.title ?? item.name ?? item.q ?? "")}</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => move(index, -1)}
                aria-label="Monter"
                className="rounded border border-line p-1.5 text-muted hover:border-yellow hover:text-yellow"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => move(index, 1)}
                aria-label="Descendre"
                className="rounded border border-line p-1.5 text-muted hover:border-yellow hover:text-yellow"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => remove(index)}
                aria-label="Supprimer"
                className="rounded border border-line p-1.5 text-muted hover:border-red-soft hover:text-red-soft"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {fields.map((f) => (
              <label key={f.key} className={f.type === "textarea" || f.type === "list" ? "block sm:col-span-2" : "block"}>
                <span className="font-mono text-xs text-muted">{f.label}</span>
                {f.type === "list" ? (
                  <textarea
                    rows={4}
                    value={Array.isArray(item[f.key]) ? (item[f.key] as string[]).join("\n") : String(item[f.key] ?? "")}
                    onChange={(e) =>
                      update(index, f.key, e.target.value.split("\n"))
                    }
                    className={inputClass}
                  />
                ) : f.type === "textarea" ? (
                  <textarea
                    rows={3}
                    value={String(item[f.key] ?? "")}
                    onChange={(e) => update(index, f.key, e.target.value)}
                    className={inputClass}
                  />
                ) : (
                  <input
                    value={String(item[f.key] ?? "")}
                    onChange={(e) => update(index, f.key, e.target.value)}
                    className={inputClass}
                  />
                )}
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
