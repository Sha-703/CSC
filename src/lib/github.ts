export const REPO = "Sha-703/CSC";
export const BRANCH = "main";
export const CONTENT_PATH = "src/content/data.json";
export const SESSION_KEY = "csc_admin_token";

const API = "https://api.github.com";

function headers(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

export async function checkToken(token: string): Promise<{ login: string }> {
  const res = await fetch(`${API}/user`, { headers: headers(token) });
  if (!res.ok) throw new Error(authMessage(res.status));
  const json = await res.json();
  return { login: json.login };
}

export async function readContent(token: string): Promise<{ sha: string | null; data: Record<string, unknown> | null }> {
  const url = `${API}/repos/${REPO}/contents/${CONTENT_PATH}?ref=${BRANCH}`;
  const res = await fetch(url, { headers: headers(token) });
  if (res.status === 404) return { sha: null, data: null };
  if (!res.ok) throw new Error(authMessage(res.status));
  const json = await res.json();
  const text = decodeBase64Utf8(json.content.replace(/\s/g, ""));
  return { sha: json.sha, data: JSON.parse(text) };
}

export async function writeContent(
  token: string,
  data: Record<string, unknown>,
  sha: string | null,
  message: string,
): Promise<string> {
  const url = `${API}/repos/${REPO}/contents/${CONTENT_PATH}`;
  const body: Record<string, string> = {
    message,
    content: encodeUtf8Base64(JSON.stringify(data, null, 2) + "\n"),
    branch: BRANCH,
  };
  if (sha) body.sha = sha;

  const res = await fetch(url, {
    method: "PUT",
    headers: { ...headers(token), "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (res.status === 409) throw new Error("Conflit : le fichier a changé sur GitHub. Recharge avant de publier.");
  if (!res.ok) throw new Error(authMessage(res.status));
  const json = await res.json();
  return json.content?.sha ?? "";
}

function authMessage(status: number) {
  if (status === 401) return "Jeton invalide ou expiré.";
  if (status === 403) return "Permissions insuffisantes : le jeton doit autoriser « Contents : lecture et écriture » sur Sha-703/CSC.";
  if (status === 404) return "Dépôt ou fichier introuvable sur GitHub.";
  return `Erreur GitHub (${status}).`;
}

function encodeUtf8Base64(text: string) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

function decodeBase64Utf8(base64: string) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder("utf-8").decode(bytes);
}
