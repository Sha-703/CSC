# Guide pour ajouter ou modifier du contenu

Le contenu du site est stocké dans **`src/content/data.json`**. Tu peux le modifier **directement depuis le site** (espace administrateur caché) ou à la main dans le fichier.

---

## 1. Méthode depuis le site (recommandée)

1. Ouvre le site (`http://localhost:3000` ou le site en ligne).
2. **Clique 5 fois de suite rapidement sur le logo CSC** en haut à gauche (moins de 2,5 s entre deux clics) → l'espace privé **`/admin`** s'ouvre.
3. Connecte-toi avec un **jeton d'accès personnel GitHub (PAT)** ayant la permission **`Contents : Read and write`** sur le dépôt `Sha-703/CSC`.
   - Le jeton reste uniquement dans la mémoire de cet onglet (`sessionStorage`) : il n'est jamais enregistré dans le code, ni sur un serveur.
   - Pour le créer : GitHub → ton avatar → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → dépôt `Sha-703/CSC` → **Contents: Read and write**.
4. Choisis une rubrique (Général, Événements à venir, Archives, Programmes, Projets, Équipe / pôles, Domaines IT, FAQ) :
   - **Ajouter** pour créer une entrée, **Supprimer** pour retirer, flèches pour réordonner.
   - Les champs « une par ligne » (points de programme, outils, activités) produisent automatiquement une liste.
   - L'onglet **JSON brut** permet de modifier n'importe quel autre champ (engagements, piliers, valeurs, menu, palette).
5. Clique sur **« Publier sur GitHub »** (avec un message de commit) → `src/content/data.json` est mis à jour sur `main` et **Netlify redéploie le site** en quelques secondes.
6. **Déconnexion** efface le jeton de l'onglet.

> En cas de jeton exposé ou partagé, révoque-le immédiatement dans GitHub et génère-en un nouveau.

---

## 2. Méthode manuelle (fichier JSON)

Ouvre `src/content/data.json` dans ton éditeur, modifie les blocs, enregistre, puis :

```bash
npm run lint
npm run build      # vérifie que le site compile (génère out/)
git add -A
git commit -m "Mise à jour du contenu"
git push
```

Le serveur local (`http://localhost:3000`) recharge automatiquement à chaque sauvegarde.

---

## 3. Modèles prêts à copier (dans `data.json`)

### Événement (dans `events` ou `pastEvents`)

```json
{
  "title": "Atelier : configurer un réseau Wi-Fi sécurisé",
  "date": "Samedi 12 décembre · 10h00",
  "status": "À venir",
  "type": "Atelier",
  "place": "Salle informatique, ISP Mbanza Ngungu",
  "description": "Une séance pratique : adressage IP, mot de passe WPA2 et diagnostic de connexion."
}
```

Pour archiver un événement : déplace-le dans `pastEvents` et mets `"status": "Passé"`.

### Programme (dans `programs`)

```json
{
  "id": "securite",
  "eyebrow": "Format 05",
  "title": "Atelier cybersécurité",
  "duration": "Mensuel · 2 h",
  "level": "Tous niveaux",
  "description": "Une session pratique pour protéger ses comptes, repérer le phishing et sécuriser un ordinateur.",
  "items": ["Mots de passe et double authentification", "Reconnaître un message frauduleux"],
  "accent": "yellow"
}
```

`accent` : `"yellow"` ou `"red"`. `id` doit être unique.

### Projet (dans `projects`)

```json
{
  "name": "Support informatique aux étudiants",
  "tag": "Maintenance",
  "status": "Idée ouverte",
  "description": "Un créneau hebdomadaire pour aider à réparer, configurer et entretenir les ordinateurs.",
  "stack": ["PC", "Windows", "Linux"]
}
```

`status` : `"En cours"` ou `"Idée ouverte"`.

### Équipe / pôle (dans `roles`)

```json
{
  "title": "Pôle réseaux",
  "tag": "Bureau",
  "text": "Anime les ateliers réseaux et entretient le matériel de démonstration."
}
```

Pour afficher les **vrais noms des membres** (avec photo ou initiales), transmets la liste et je crée une section dédiée sur `/equipe`.

### Domaine IT (dans `domains`)

```json
{
  "name": "Électronique & objets connectés",
  "icon": "cpu",
  "summary": "Découvrir les composants, les capteurs et les premiers montages avec une carte programmable.",
  "activities": ["Initiation aux circuits", "Capteurs et mesure"],
  "level": "Tous niveaux"
}
```

`icon` accepté : `code`, `network`, `shield`, `server`, `database`, `cpu`, `brain`, `cloud`, `monitor`.

### Question FAQ (dans `faq`)

```json
{ "q": "Peut-on venir à une seule séance ?", "a": "Oui, tu peux participer ponctuellement." }
```

---

## 4. Infos générales (bloc `site` dans `data.json`)

| Champ | Rôle |
| --- | --- |
| `whatsappGroup` | Lien de la communauté WhatsApp (accueil, `/rejoindre`, pied de page) |
| `contactEmail` | Email affiché et utilisé par le formulaire |
| `whatsappNumber` | Numéro international sans `+` : si rempli, le formulaire ouvre WhatsApp direct |
| `location` | Toujours `Mbanza Ngungu, RDC` |
| `baseline`, `description`, `tagline` | Textes de présentation |
| `socials` | Liste `label` / `href` |

---

## 5. Règles à respecter (voir `AGENTS.md`)

- Pas de **cotisation / tarif / « 0 FC » / gratuit / payant**.
- Pas d'emoji ni de dégradé ; titres alignés à gauche, couleurs officielles.
- Lieu = **Mbanza Ngungu** (jamais Kinshasa).
- **Tous les domaines informatiques** sont représentés, pas seulement la programmation.

---

## 6. Raccourcis du projet

| Je veux... | Fichier |
| --- | --- |
| Modifier le contenu depuis le navigateur | 5 clics sur le logo → `/admin` |
| Modifier le contenu à la main | `src/content/data.json` |
| Changer le style / les couleurs | `src/app/globals.css` + `AGENTS.md` |
| Changer le menu ou le pied de page | `src/components/SiteHeader.tsx`, `SiteFooter.tsx` |
| Modifier une page | `src/app/<page>/page.tsx` |
| Logo & charte | `public/brand/`, `BRAND.md` |
