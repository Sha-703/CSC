// Accès public : seules les sections programmes et événements sont modifiables.
const URL_FILE = "https://api.github.com/repos/Sha-703/CSC/contents/src/content/data.json";

const FIELDS: Record<string, string[]> = {
  events: ["title", "date", "type", "place", "description"],
  pastEvents: ["title", "date", "type", "place", "description"],
  programs: ["id", "eyebrow", "title", "duration", "level", "description", "accent"],
};

const text = (v: unknown) => String(v ?? "").slice(0, 1000);
const reply = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

function clean(section: string, list: unknown) {
  if (!Array.isArray(list) || list.length > 50) throw new Error("Liste invalide.");
  return list.map((raw, i) => {
    const item: Record<string, unknown> = Object.fromEntries(FIELDS[section].map((k) => [k, text(raw?.[k])]));
    if (section !== "programs" && /^\/photos\/[\w-]+\.jpg$/.test(String(raw?.photo))) item.photo = raw.photo;
    if (section === "programs") {
      item.id ||= `programme-${Date.now()}-${i}`;
      item.items = (Array.isArray(raw?.items) ? raw.items : []).slice(0, 30).map(text).map((s: string) => s.trim()).filter(Boolean);
    } else {
      item.status = section === "events" ? "À venir" : "Passé";
    }
    return item;
  });
}

export default async (req: Request) => {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return reply({ error: "La variable GITHUB_TOKEN n'est pas configurée sur Netlify." }, 500);
  const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" };

  // Mot de passe facultatif : actif seulement si ADMIN_PASSWORD est défini sur Netlify.
  const password = process.env.ADMIN_PASSWORD;
  if (req.method === "POST" && password && req.headers.get("x-password") !== encodeURIComponent(password)) {
    return reply({ error: "Mot de passe incorrect." }, 401);
  }
  const body = req.method === "POST" ? await req.json().catch(() => null) : null;

  if (body?.upload) {
    const image = Buffer.from(String(body.upload), "base64");
    if (image.length > 1_500_000 || image.subarray(0, 3).toString("hex") !== "ffd8ff") {
      return reply({ error: "Image refusée (format ou taille)." }, 400);
    }
    const name = `photos/${Date.now()}.jpg`;
    const sent = await fetch(`https://api.github.com/repos/Sha-703/CSC/contents/public/${name}`, {
      method: "PUT",
      headers,
      body: JSON.stringify({ message: "Ajout d'une photo [skip netlify]", content: image.toString("base64"), branch: "main" }),
    });
    return sent.ok ? reply({ src: `/${name}` }) : reply({ error: `Envoi impossible (${sent.status}).` }, 502);
  }

  const current = await fetch(`${URL_FILE}?ref=main`, { headers });
  if (!current.ok) return reply({ error: `Lecture impossible (${current.status}).` }, 502);
  const file = await current.json();
  const data = JSON.parse(Buffer.from(file.content, "base64").toString("utf8"));

  if (req.method === "GET") {
    return reply({ sha: file.sha, events: data.events, pastEvents: data.pastEvents, programs: data.programs, gallery: data.gallery ?? [] });
  }
  if (req.method !== "POST") return reply({ error: "Méthode non autorisée." }, 405);

  try {
    if (body.sha !== file.sha) return reply({ error: "Le contenu a changé entre-temps. Recharge la page." }, 409);
    for (const section of Object.keys(FIELDS)) data[section] = clean(section, body[section]);
    if (!Array.isArray(body.gallery) || body.gallery.length > 5) throw new Error("Galerie invalide.");
    data.gallery = body.gallery
      .filter((g: { src?: unknown }) => /^\/photos\/[\w-]+\.jpg$/.test(String(g?.src)))
      .map((g: { src: string; caption?: unknown }) => ({ src: g.src, caption: text(g.caption) }));
  } catch {
    return reply({ error: "Données invalides." }, 400);
  }

  const saved = await fetch(URL_FILE, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: "Contenu modifié depuis l'administration",
      content: Buffer.from(JSON.stringify(data, null, 2) + "\n").toString("base64"),
      sha: file.sha,
      branch: "main",
    }),
  });
  if (!saved.ok) return reply({ error: `Publication impossible (${saved.status}).` }, 502);
  return reply({ sha: (await saved.json()).content.sha });
};

export const config = { path: "/api/content" };
