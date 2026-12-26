# CSC — Charte d'identité visuelle (officielle)

> **CSC — Computer Science Club** · *Club des Sciences Informatiques* · **ISP Mbanza Ngungu**
> Identité basée sur le logo officiel fourni par le club. Version 2.0 — décembre 2026.

---

## 1. Positionnement

| Élément | Contenu |
| --- | --- |
| Nom court | **CSC** |
| Nom complet | **Computer Science Club** |
| Nom français | **Club des Sciences Informatiques** |
| Établissement | **ISP Mbanza Ngungu** (Mbanza-Ngungu, Kongo Central) |
| Accroche du site | *« Toutes les sciences informatiques, un seul club. »* |
| Périmètre | **Toute l'informatique** : développement, réseaux, cybersécurité, systèmes & administration, bases de données, matériel & maintenance PC, data & IA, cloud, bureautique & outils numériques |
| Valeurs | Toute l'informatique · Apprendre en faisant · Entraide & respect · Ouvert à tous |
| Ton | Français, tutoiement, clair, direct, encourageant, sans jargon inutile |

> ⚠️ Le CSC n'est **pas** un club de programmation uniquement. Tous les sujets informatiques ont leur place dans les contenus, ateliers, exemples et visuels.

---

## 2. Logo officiel

Le blason officiel est la référence unique. Il associe :
- un **mortier** (attache à l'ISP Mbanza Ngungu),
- un **ordinateur portant `</>`** (l'informatique),
- un **ruban jaune et rouge** et des **pixels colorés** (énergie et modernité),
- les mentions **CSC / COMPUTER SCIENCE CLUB / Club des Sciences Informatiques / ISP MBANZA NGUNGU**.

**Fichiers (`public/brand/`)** :

| Fichier | Usage |
| --- | --- |
| `logo-officiel.jpg` | Fichier source couleur, fond blanc |
| `logo-officiel.png` | Couleur, fond blanc rendu transparent (supports clairs ou colorés) |
| `logo-officiel-disc.png` | Couleur sur pastille circulaire blanche (**recommandé sur fond sombre**) |
| `logo-officiel-navy.svg` | Vectorisation monochrome bleu de nuit (fond clair, tampon, gravure) |
| `logo-officiel-white.svg` | Vectorisation monochrome blanche (fond sombre) |
| `logo-officiel-black.svg` | Vectorisation monochrome noire (impression 1 couleur) |
| `favicon.svg` | Onglet du navigateur |
| `og.png` | Aperçu de partage de lien (1200 × 630) |

**Règles** :
- Utiliser le blason officiel en priorité ; ne jamais le redessiner ni en changer les proportions.
- Sur fond sombre, poser la **pastille blanche** (`logo-officiel-disc.png`) ou la version vectorielle blanche.
- Conserver une zone de respiration au moins égale au quart du diamètre du blason.
- Taille minimale d'affichage du blason complet : **96 px** (en dessous, privilégier la pastille ou l'icône).
- **Interdit** : modifier les trois couleurs officielles, étirer, pencher, poser la version couleur directement sur bleu de nuit ou rouge.

---

## 3. Palette

| Nom | Hex | Rôle |
| --- | --- | --- |
| Bleu de nuit | `#011955` | Couleur officielle du logo ; texte sur jaune |
| Nuit profonde | `#071329` | Fond du site |
| Surface | `#0D224B` | Cartes & panneaux |
| Surface 2 | `#132E63` | Élévations & blocs mis en avant |
| Ligne | `#27467F` | Bordures |
| Jaune or | `#FEC202` | Accent principal & bouton d'action |
| Rouge | `#C80702` | Accent officiel du logo (graphique) |
| Rouge clair | `#FF6B61` | Accent rouge lisible sur fond sombre |
| Blanc | `#F7F9FF` | Texte principal & pastille du logo |
| Muette | `#A9B9D8` | Texte secondaire |

**Contrastes (WCAG)** : jaune sur nuit profonde ≈ **12:1** ; bleu de nuit sur jaune ≈ **9:1** ; blanc sur nuit profonde ≈ **17:1** ; rouge clair sur nuit profonde ≈ **5:1**. Le bouton principal est toujours **jaune `#FEC202` + texte bleu de nuit `#011955`**. Le rouge du logo (`#C80702`) ne porte jamais de texte sur fond sombre : utiliser `#FF6B61`.

---

## 4. Typographie

- **Space Grotesk** — titres, chiffres, accroches (Google Fonts, 500–700).
- **IBM Plex Sans** — textes courants, descriptions, formulaires.
- **IBM Plex Mono** — étiquettes `//`, dates, exemples de commandes, tags techniques.

Hiérarchie web : H1 30–44 px / H2 24–32 px / H3 18–22 px / corps 15–17 px / mono 11–13 px. **Titres toujours alignés à gauche.**

---

## 5. Style web — sobre, sans effets « template IA »

- Fond **bleu de nuit uni** `#071329`, avec grille technique discrète (traits 1 px, ~3,5 %, pas de 48 px) et bande d'accent jaune/rouge à gauche.
- **Interdits** : dégradés colorés, halos/glows, `backdrop-filter: blur`, ombres néon, animations décoratives (float, marquee), emojis comme icônes, titres géants centrés, rayons > 12 px sur les cartes.
- Cartes : fond uni `Surface` `#0D224B`, bordure 1 px `Ligne` `#27467F`, rayon ≤ 12 px. Au survol : fond `Surface 2` et bordure jaune (pas de décalage ni d'ombre).
- Badges : cadre à angle droit (`border-radius: 4 px`), texte mono majuscule.
- Jeu d'icônes unique : `lucide-react`, trait fin et régulier.
- Boutons et champs : états `hover`, `focus-visible`, `active`, `disabled` systématiques.
- Touche terminal (`$ csc ...`, `// rubrique`) utilisée avec parcimonie, comme clin d'œil parmi d'autres domaines IT.
- **Aucune image de banque imposée** : le blason, la grille et la typographie portent l'identité ; les photos de séances et de laboratoire pourront enrichir le site plus tard.

---

## 6. Voix & gabarits

**Règles** : tutoiement, phrases courtes, mention régulière de la diversité des domaines IT, pas de promesse non tenue, toujours une action concrète. **Aucune mention de cotisation ni de tarif.** Pas d'emoji dans les visuels ni les messages officiels.

### Post d'annonce (WhatsApp / réseaux)

```
CSC — Club des Sciences Informatiques · ISP Mbanza Ngungu

Développement, réseaux, cybersécurité, systèmes, maintenance PC,
bases de données, data ou bureautique : TOUTES les branches de
l'informatique ont leur place au club.

Aucun prérequis · tous niveaux
Prochain rendez-vous : [DATE + LIEU]
Pour rejoindre : [CONTACT]

CSC — Computer Science Club
```

### Affiche

- Fond bleu de nuit `#071329` + grille, liseré jaune/rouge en haut.
- Blason officiel sur pastille blanche.
- Accroche Space Grotesk jaune ou blanche, date/lieu en IBM Plex Mono.
- Pied de page : `CSC · Club des Sciences Informatiques · ISP Mbanza Ngungu`.

---

## 7. Avant diffusion — à personnaliser

- [ ] Vérifier `whatsappGroup` (lien de la communauté) et remplacer `contactEmail`, `whatsappNumber` et `socials` dans `src/content/data.json` (ou depuis `/admin`)
- [ ] Compléter les dates/lieux des événements et les noms du bureau
- [ ] Définir `NEXT_PUBLIC_SITE_URL` (URL Netlify finale) pour les aperçus de partage
- [ ] Vérifier que l'aperçu `public/brand/og.png` s'affiche bien lors d'un partage de lien

---

## 8. Kit complet

```text
public/brand/          → logo-officiel.{jpg,png}, logo-officiel-disc.png,
                         logo-officiel-{navy,white,black}.svg, favicon.svg, og.png
BRAND.md               → cette charte
/identite              → charte web + téléchargements
/src/content/data.json → tous les textes, domaines, programmes, événements, projets, équipe et FAQ
```
