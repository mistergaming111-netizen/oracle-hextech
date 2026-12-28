# Oracle Hextech — Archives de Runeterra

Suite de 25 mini-jeux autour de *League of Legends*, en français et en anglais, avec une direction artistique **Hextech** (or, cyan arcanique, ornements art déco).

> Projet fan non officiel, non affilié à Riot Games.

## Les modes de jeu

**Devinettes**

| Mode | Principe |
| --- | --- |
| **Classique** | Devine le champion grâce à ses attributs (genre, postes, espèce, ressource, portée, régions, année). Tuiles vert / orange / rouge. Option **Hardcore** : 6 essais, sans indice, points ×2. |
| **Citation** | Une réplique, un extrait de son histoire ou un conseil de jeu : retrouve le champion. Indice région ou rôle après 3 échecs. |
| **Splash Art** | Huit défis qui tournent : zoom, tuiles mélangées, lampe torche, éclats, tourbillon, persiennes, négatif, deux skins. Option Noir & Blanc. |
| **Compétence** | L'effet d'un sort, son nom ou son icône : retrouve son lanceur. Bonus : trouver la touche. |
| **Émoji** | Cinq émojis révélés un à un, sur un thème : portrait, pouvoirs, histoire, style ou mélange. |
| **Silhouette** | Le champion en ombre chinoise, qui s'éclaire à chaque erreur. |
| **Pixel** | Une illustration en pixels, pointillés, ruche ou vitrail, qui gagne en netteté. |
| **Objets** | Retrouve un objet de la boutique à partir de son prix et de ses statistiques. |
| **La Grille** | Neuf cases au croisement de deux critères : un champion différent pour chacune. |
| **Runes** | Déchiffre un nom de champion ou un mot du jeu lettre par lettre, en six lignes. |
| **Recette** | Retrouve les composants d'un objet parmi huit. |

**Quiz**

| Mode | Principe |
| --- | --- |
| **Lore & Régions** | 10 questions sur l'histoire de Runeterra, en mode chrono ou détente. |
| **Skin** | Nommer un skin, retrouver son image, deviner sa gamme. Attention aux leurres. |
| **Qui ment ?** | Trois affirmations sur un champion : trouve la fausse. |
| **Chrono-tri** | Range cinq champions par année de sortie, par glisser-déposer. |
| **L'intrus** | Trois champions, ou trois skins, partagent un point commun : trouve le quatrième. |
| **Juste prix** | Estime le prix d'un objet au curseur. |
| **Mémoire** | Associe chaque portrait à son ultime, son passif, son titre ou l'un de ses skins. |

**Arcade**

| Mode | Principe |
| --- | --- |
| **Survie** | 60 secondes, un indice différent à chaque champion, combo jusqu'à ×4. |
| **Châtiment** | Frappe le dragon sous les 900 PV, avant le jungler adverse. |
| **Dernier coup** | 45 secondes pour achever la vague au bon moment. |
| **Arène** | Cinq cartes de champions contre cinq, combat automatique et adversaires de plus en plus forts. |
| **Course au fantôme** | Douze questions éclair contre ton propre record, rejoué à côté de toi. |
| **Duel canapé** | Deux joueurs sur le même écran, tour par tour. |
| **Défi entre amis** | Choisis un champion et envoie un lien secret (le nom est chiffré dans le lien). |

Les modes de devinette et de quiz ont un **Mode Jour** (même défi pour tous, renouvelé à minuit, partageable en grille d'émojis 🟩🟧🟥) et un **Mode Infini**. Les **Archives** permettent de rejouer les défis des 30 derniers jours.

## Et aussi

- **Profil d'invocateur** : pseudo, icône choisie parmi les champions trouvés, niveau, bordure et titre.
- **Conquête de Runeterra** : treize régions à libérer, trois épreuves puis un gardien, avec un bonus permanent à chaque victoire.
- **Ligue** : dix rangs de Fer à Challenger, placements, matchs de promotion et saisons d'un mois.
- **Cartes** : une carte par champion, paquets, trois raretés et fusion des doubles jusqu'à cinq étoiles.
- **Événements de saison**, **roue du jour** (un tour gratuit, chances affichées), série de victoires et flamme quotidienne.
- **La Fonderie** : cristaux à faire pousser, missions pour les champions trouvés, trois contrats par jour, cadeau quotidien, passe mensuel gratuit et maîtrise des champions.
- **Coffres Hextech** : un coffre gratuit par jour, d'autres en bonus (essence bleue ou cosmétiques).
- **Boutique** : coffres, surcharge, cristaux, 10 thèmes visuels, éclats de victoire, traînées, bordures, bannières et titres, achetés avec l'essence gagnée en jouant. Aucun paiement réel.
- **Défi de la semaine** : une région à l'honneur chaque semaine.
- **Album** de collection, **Codex** des 173 champions et **Carte de Runeterra** interactive.
- **Statistiques** avec graphiques, 92 succès (dont quelques secrets), historique, tutoriel interactif.
- Pupitre de sons : effets, quatre morceaux originaux et une ambiance de machinerie, entièrement synthétisés en Web Audio.
- **Sauvegarde** dans un fichier, à recharger sur un autre appareil.

Toute la progression reste dans le `localStorage` du navigateur : aucun compte, aucun serveur.

## Stack

React 18 · TypeScript (strict) · Vite 5 · Tailwind CSS 3 · Framer Motion · Lucide React

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5181
npm run build    # vérification TypeScript + build de production dans dist/
```

## Données

- `src/data/ddragon.ts`, `ddragon_en.ts` et `items.ts` sont **générés** depuis [Data Dragon](https://developer.riotgames.com/docs/lol#data-dragon) (FR et EN) : titres, sorts, icônes, skins, lore et objets officiels. Pour les régénérer :
  ```bash
  node scripts/fetch-ddragon.mjs
  ```
- `src/data/meta.ts` contient les attributs propres au jeu (genre, postes, espèce, régions, année, réplique, émojis), écrits à la main.
- `src/data/lore.ts` contient les questions du quiz ; `lore_en.ts` et `quotes_en.ts` leurs versions anglaises (chargées seulement en anglais).

Les images (portraits, splash arts, icônes) sont chargées directement depuis le CDN Data Dragon : aucune illustration n'est hébergée dans ce dépôt.

## Structure

```
src/
  components/   UI partagée (navbar, recherche, modales, particules…)
  modes/        un fichier par mode de jeu + Accueil et Codex
  hooks/        logique de partie, routes, stats, époque…
  lib/          aléatoire, stockage, sons, succès, profil, coffres, thèmes, langues
  data/         champions, métadonnées, quiz
```

## Mentions légales

Oracle Hextech n'est pas approuvé par Riot Games et ne reflète pas les opinions de Riot Games ni de quiconque impliqué officiellement dans la production ou la gestion de League of Legends. League of Legends et Riot Games sont des marques déposées de Riot Games, Inc.

Le code source est sous licence [MIT](LICENSE).
