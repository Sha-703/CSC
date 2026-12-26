<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

## Règles de design — CSC (à respecter dans toute modification)

Ce site est celui du **CSC — Computer Science Club**, *Club des Sciences Informatiques* de l'**ISP Mbanza Ngungu** (Mbanza Ngungu, RDC). Il couvre **toutes les branches de l'informatique**, pas uniquement la programmation.

### Identité & contenu
- **Lieu** : toujours **Mbanza Ngungu** (jamais Kinshasa).
- **Couleurs officielles** : bleu de nuit `#011955`, fond `#071329`, jaune `#FEC202`, rouge `#C80702` (accent lisible `#FF6B61`), blanc `#F7F9FF`.
- **Logo officiel** : `public/brand/logo-officiel-disc.png` sur fond sombre, `logo-officiel.png` sur fond clair. Ne jamais modifier ses couleurs ni ses proportions.
- **Aucune mention de cotisation, tarif, « 0 FC », « gratuit » ou « payant »** dans les textes, pages, métadonnées ou gabarits.
- **Tous les sujets informatiques** ont leur place : développement, réseaux, cybersécurité, systèmes, bases de données, matériel & maintenance PC, data & IA, cloud, bureautique. Ne pas réduire le club à « coder ».

### Anti-motifs « IA » (interdits)
- Interdiction des **dégradés colorés** (violet/bleu/rouge→jaune), des **halos / glows** et des **ombres néon**.
- Interdiction de `backdrop-filter: blur` : fond plein et bordures nettes uniquement.
- Interdiction des **titres géants centrés** : titres **alignés à gauche**, échelle modulaire 24–44 px max.
- Interdiction des **emojis** comme icônes : utiliser uniquement le jeu `lucide-react` cohérent.
- Interdiction des **animations décoratives** (float, marquee) et des **grands rayons** (`border-radius > 12 px` sur les cartes).
- Polices : **Space Grotesk** (titres), **IBM Plex Sans** (texte), **IBM Plex Mono** (étiquettes) — pas Inter / DM Sans / Roboto.
- Pas de vocabulaire générique de template (« Get Started », « Unlock your potential ») : textes concret et en français.

### États interactifs obligatoires
- Chaque bouton et lien : `hover`, `focus-visible`, `active`, `disabled` le cas échéant.
- Chaque champ de formulaire : `focus` visible + bordure jaune.
- Cartes cliquables : survol par changement de fond/bordure, sans décalage ni ombre.

### Vérification avant commit
```bash
npm run lint && npm run build
```
Ne pas réintroduire `cotisation`, `0 FC`, `Kinshasa`, `text-gradient`, `glow-`, `backdrop-blur` ou d'emoji.
