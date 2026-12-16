# Oracle Hextech — Archives de Runeterra

Suite de jeux de devinettes quotidiens autour de *League of Legends*, entièrement en français, avec une direction artistique **Hextech** (or, cyan arcanique, ornements art déco).

> Projet fan non officiel, non affilié à Riot Games.

## Les modes de jeu

| Mode | Principe |
| --- | --- |
| **Classique** | Devine le champion grâce à ses attributs (genre, postes, espèce, ressource, portée, régions, année). Les tuiles se retournent en vert / orange / rouge. Option **Hardcore** : 6 essais, sans indice, points ×2. |
| **Citation** | Retrouve le champion à partir d'une réplique. Indice région ou rôle après 3 échecs. |
| **Splash Art** | Zoom à 350 % sur un splash (tous les skins possibles), qui se dézoome à chaque erreur. Option Noir & Blanc. |
| **Compétence** | Description d'un sort au nom scellé, icône floutée qui se précise. Bonus : trouver la touche. |
| **Émoji** | Cinq émojis révélés un à un. |
| **Lore & Régions** | Quiz de 10 questions sur l'histoire de Runeterra, en mode chrono ou détente. |
| **Survie** | 60 secondes pour enchaîner les champions à partir d'indices flash, combo jusqu'à ×4. |
| **Codex** | Les 169 champions, filtrables par région et par rôle, avec fiches détaillées. |

Chaque mode propose un **Mode Jour** (même défi pour tous, renouvelé à minuit, partageable en grille d'émojis 🟩🟧🟥) et un **Mode Infini** (avec filtre par époque).

**Et aussi :** Score Hextech, séries de victoires, 22 succès à débloquer, historique des parties, sons et musique d'ambiance synthétisés en Web Audio. Toute la progression reste dans le `localStorage` du navigateur : aucun compte, aucun serveur.

## Stack

React 18 · TypeScript (strict) · Vite 5 · Tailwind CSS 3 · Framer Motion · Lucide React

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5181
npm run build    # vérification TypeScript + build de production dans dist/
```

## Données

- `src/data/ddragon.ts` est **généré** depuis [Data Dragon](https://developer.riotgames.com/docs/lol#data-dragon) (version FR) : titres, sorts, icônes, skins et lore officiels. Pour le régénérer :
  ```bash
  node scripts/fetch-ddragon.mjs
  ```
- `src/data/meta.ts` contient les attributs propres au jeu (genre, postes, espèce, régions, année, réplique, émojis), écrits à la main.
- `src/data/lore.ts` contient les questions du quiz.

Les images (portraits, splash arts, icônes) sont chargées directement depuis le CDN Data Dragon : aucune illustration n'est hébergée dans ce dépôt.

## Structure

```
src/
  components/   UI partagée (navbar, recherche, modales, particules…)
  modes/        un fichier par mode de jeu + Accueil et Codex
  hooks/        logique de partie, routes, stats, époque…
  lib/          aléatoire déterministe, stockage, sons, musique, succès
  data/         champions, métadonnées, quiz
```

## Mentions légales

Oracle Hextech n'est pas approuvé par Riot Games et ne reflète pas les opinions de Riot Games ni de quiconque impliqué officiellement dans la production ou la gestion de League of Legends. League of Legends et Riot Games sont des marques déposées de Riot Games, Inc.

Le code source est sous licence [MIT](LICENSE).
