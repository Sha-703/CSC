# CSC — Computer Science Club

Site vitrine + identité officielle du **Club des Sciences Informatiques** de l'**ISP Mbanza Ngungu**.
Construit avec **Next.js (App Router) + TypeScript + Tailwind CSS**, export **100 % statique** (`out/`) pour **Netlify**.

Le club couvre **toutes les branches de l'informatique** : développement, réseaux, cybersécurité, systèmes,
bases de données, matériel & maintenance PC, data & IA, cloud, bureautique.

## Démarrer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000

## Personnaliser le contenu

Tout le contenu éditable est dans **`src/content/data.json`** (textes, 9 domaines, programmes, événements, projets, équipe, FAQ). `src/content/site.ts` le charge et le type pour les pages.

**Espace administrateur caché** : **5 clics rapides sur le logo CSC** → `/admin`. On s'y connecte avec un jeton GitHub (PAT, permission `Contents: Read and write` sur `Sha-703/CSC`), stocké uniquement dans la session de l'onglet. Les modifications sont publiées directement dans `src/content/data.json` sur GitHub, ce qui déclenche le redéploiement Netlify. Guide détaillé : **`GUIDE-CONTENU.md`**.

À renseigner avant mise en ligne :
- `site.whatsappGroup` — lien de la communauté WhatsApp (déjà renseigné)
- `site.contactEmail` — adresse email du club
- `site.whatsappNumber` — numéro WhatsApp international **sans `+` ni espaces** (ex. `"2438..."`). Une fois rempli, le formulaire ouvre WhatsApp au lieu de l'email.
- `site.location`, `site.socials`
- Dates/lieux dans `events` et `pastEvents`, noms dans `roles`
- Variable d'environnement `NEXT_PUBLIC_SITE_URL` (URL Netlify finale, pour les aperçus de partage)

## Identité visuelle

Les fichiers officiels sont dans **`public/brand/`** (à partir du blason fourni) :
- `logo-officiel.jpg`, `logo-officiel.png` (fond transparent), `logo-officiel-disc.png` (pastille blanche pour fond sombre)
- `logo-officiel-navy.svg`, `logo-officiel-white.svg`, `logo-officiel-black.svg` (vectorisations)
- `favicon.svg`, `og.png`

Charte complète : **`BRAND.md`** et page `/identite`.

Couleurs : bleu de nuit `#011955`, nuit profonde `#071329`, jaune `#FEC202`, rouge `#C80702`, blanc.

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Accueil : blason, tous les domaines, piliers, programmes, agenda, projets |
| `/club` | Mission, manifeste, valeurs, fonctionnement |
| `/domaines` | Les 9 domaines de l'informatique avec activités et niveaux |
| `/programmes` | Ateliers, laboratoire, mentorat, défis & partage |
| `/evenements` | Agenda à venir et archives |
| `/projets` | Projets du club et idées ouvertes |
| `/equipe` | Pôles et rôles ouverts |
| `/rejoindre` | Formulaire (WhatsApp / email, sans backend) + FAQ |
| `/identite` | Charte officielle + téléchargements du logo |
| `/admin` | Espace privé caché (5 clics sur le logo) — édition & publication du contenu |

## Build statique & déploiement Netlify

```bash
npm run build
```

Le dossier `out/` contient le site complet.

Sur **Netlify** (connecté au dépôt GitHub) :
- **Build command** : `npm run build`
- **Publish directory** : `out`
- `netlify.toml` est déjà fourni (en-têtes de sécurité + cache des assets).

## Vérifications

```bash
npm run lint
npm run build
```
