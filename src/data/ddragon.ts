/* Fichier généré par scripts/fetch-ddragon.mjs depuis Data Dragon 16.24.1 (fr_FR). Ne pas éditer à la main. */
export interface DDSpell { name: string; description: string; image: string }
export interface DDChampion { id: string; name: string; title: string; partype: string; range: number; blurb: string; passive: DDSpell; spells: DDSpell[]; skins: { num: number; name: string }[] }

export const DD_VERSION = '16.24.1';

export const DDRAGON: DDChampion[] = [
 {
  "id": "Aatrox",
  "name": "Aatrox",
  "title": "Épée des Darkin",
  "partype": "Puits de sang",
  "range": 175,
  "blurb": "Autrefois, Aatrox et ses frères étaient honorés pour avoir défendu Shurima contre le Néant. Mais ils finirent par devenir une menace plus grande encore pour Runeterra : la ruse et la sorcellerie furent employées pour les battre. Cependant, après des...",
  "passive": {
   "name": "Posture du massacreur",
   "description": "Régulièrement, la prochaine attaque de base d'Aatrox inflige des dégâts magiques bonus et le soigne, selon un pourcentage des PV max de la cible.",
   "image": "Aatrox_Passive.png"
  },
  "spells": [
   {
    "name": "Épée des Darkin",
    "description": "Aatrox abat son épée devant lui, infligeant des dégâts physiques. Il peut frapper jusqu'à 3 fois et chaque coup a une zone d'effet différente.",
    "image": "AatroxQ.png"
   },
   {
    "name": "Chaînes infernales",
    "description": "Aatrox frappe le sol, blessant le premier ennemi touché. Les champions et les grands monstres doivent vite quitter la zone d'effet sous peine d'être ramenés de force au point d'impact et de subir à nouveau les dégâts.",
    "image": "AatroxW.png"
   },
   {
    "name": "Ruée obscure",
    "description": "Passivement, Aatrox se soigne quand il blesse des champions ennemis. À l'activation, il se rue dans une direction.",
    "image": "AatroxE.png"
   },
   {
    "name": "Fossoyeur des mondes",
    "description": "Aatrox libère sa forme démoniaque, effrayant les sbires ennemis proches et augmentant ses dégâts d'attaque, ses soins et sa vitesse de déplacement. La durée est prolongée s'il participe à l'élimination d'un champion ennemi.",
    "image": "AatroxR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Aatrox justicier"
   },
   {
    "num": 2,
    "name": "Mecha Aatrox"
   },
   {
    "num": 3,
    "name": "Aatrox chasseur marin"
   },
   {
    "num": 7,
    "name": "Aatrox lune de sang"
   },
   {
    "num": 8,
    "name": "Aatrox lune de sang prestige"
   },
   {
    "num": 9,
    "name": "Aatrox héros de guerre"
   },
   {
    "num": 11,
    "name": "Aatrox de l'Odyssée"
   },
   {
    "num": 20,
    "name": "Aatrox lune de sang prestige (2022)"
   },
   {
    "num": 21,
    "name": "Aatrox de l'éclipse lunaire"
   },
   {
    "num": 30,
    "name": "DRX Aatrox"
   },
   {
    "num": 31,
    "name": "DRX Aatrox prestige"
   },
   {
    "num": 33,
    "name": "Aatrox primordien"
   }
  ]
 },
 {
  "id": "Ahri",
  "name": "Ahri",
  "title": "Renarde à neuf queues",
  "partype": "Mana",
  "range": 550,
  "blurb": "Connectée à la magie du royaume spirituel, Ahri est une mystérieuse Vastaya aux traits de renard qui peut manipuler les émotions de sa proie et consumer son essence, afin de recevoir des fragments de sa mémoire. Ahri fut un temps un terrifiant prédateur...",
  "passive": {
   "name": "Vol essentiel",
   "description": "Après avoir tué 9 sbires ou monstres, Ahri récupère des PV. Après avoir participé à l'élimination d'un champion ennemi, Ahri récupère encore plus de PV.",
   "image": "Ahri_SoulEater2.png"
  },
  "spells": [
   {
    "name": "Orbe d'illusion",
    "description": "Ahri lance son orbe et le ramène vers elle, infligeant des dégâts magiques à l'aller et des dégâts bruts au retour.",
    "image": "AhriQ.png"
   },
   {
    "name": "Lucioles",
    "description": "Ahri gagne un bref bonus en vitesse de déplacement et libère trois lucioles qui verrouillent et attaquent les ennemis proches.",
    "image": "AhriW.png"
   },
   {
    "name": "Charme",
    "description": "Ahri envoie un baiser qui blesse et charme le premier ennemi qu'il touche, interrompant immédiatement ses compétences de déplacement et le faisant marcher docilement vers elle.",
    "image": "AhriE.png"
   },
   {
    "name": "Assaut spirituel",
    "description": "Ahri se rue vers l'avant et tire des traits spirituels, infligeant des dégâts aux ennemis proches. Assaut spirituel peut être lancé jusqu'à 3 fois avant d'entrer en phase de récupération et Ahri gagne des réactivations en participant à l'élimination de champions ennemis.",
    "image": "AhriR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Ahri dynastique"
   },
   {
    "num": 2,
    "name": "Ahri de minuit"
   },
   {
    "num": 3,
    "name": "Ahri renard du feu"
   },
   {
    "num": 4,
    "name": "Ahri popstar"
   },
   {
    "num": 5,
    "name": "Ahri challenger"
   },
   {
    "num": 6,
    "name": "Ahrithmétique"
   },
   {
    "num": 7,
    "name": "Ahri arcade"
   },
   {
    "num": 14,
    "name": "Ahri gardienne des étoiles"
   },
   {
    "num": 15,
    "name": "K/DA Ahri"
   },
   {
    "num": 16,
    "name": "K/DA Ahri prestige"
   },
   {
    "num": 17,
    "name": "Ahri sylvestre"
   },
   {
    "num": 27,
    "name": "Ahri fleur spirituelle"
   },
   {
    "num": 28,
    "name": "K/DA ALL OUT Ahri"
   },
   {
    "num": 42,
    "name": "Ahri de l'assemblée"
   },
   {
    "num": 65,
    "name": "K/DA Ahri prestige (2022)"
   },
   {
    "num": 66,
    "name": "Ahri des arcanes"
   },
   {
    "num": 76,
    "name": "Ahri lune de neige"
   },
   {
    "num": 85,
    "name": "Ahri légende transcendée"
   },
   {
    "num": 86,
    "name": "Ahri légende immortalisée"
   },
   {
    "num": 88,
    "name": "Ahri fleur spirituelle onsen"
   },
   {
    "num": 89,
    "name": "Ahri fleur spirituelle onsen nocturne"
   },
   {
    "num": 97,
    "name": "K/DA FIRESTARTER Ahri"
   }
  ]
 },
 {
  "id": "Akali",
  "name": "Akali",
  "title": "Assassine rebelle",
  "partype": "Énergie",
  "range": 125,
  "blurb": "Ayant abandonné l'Ordre Kinkou et le titre de Poing de l'ombre, Akali combat aujourd'hui seule, prête à devenir l'arme mortelle dont son peuple a besoin. Bien qu'elle n'oublie rien de tout ce que son maître Shen lui a enseigné, elle a juré de défendre...",
  "passive": {
   "name": "Marque d'assassin",
   "description": "Blesser un champion avec une compétence crée un cercle d'énergie autour de lui. Quitter ce cercle renforce la prochaine attaque d'Akali en augmentant sa portée et ses dégâts.",
   "image": "Akali_P.png"
  },
  "spells": [
   {
    "name": "Vague de kunais",
    "description": "Akali lance cinq kunais, infligeant des dégâts selon ses dégâts d'attaque supplémentaires et sa puissance et ralentissant les ennemis.",
    "image": "AkaliQ.png"
   },
   {
    "name": "Linceul nébuleux",
    "description": "Akali crée un nuage de fumée et augmente brièvement sa vitesse de déplacement. Dans ce nuage, Akali est invisible et impossible à cibler. Si elle attaque ou utilise des compétences, elle est temporairement révélée.",
    "image": "AkaliW.png"
   },
   {
    "name": "Lancer acrobatique",
    "description": "Fait un salto arrière et lance un shuriken vers l'avant, infligeant des dégâts magiques. Le premier ennemi ou nuage de fumée touché est marqué. Réactivez la compétence pour vous ruer sur la cible marquée et infliger des dégâts supplémentaires.",
    "image": "AkaliE.png"
   },
   {
    "name": "Maîtrise absolue",
    "description": "Akali bondit dans une direction, blessant les ennemis qu'elle frappe. Réactivation : Akali se rue dans une direction, exécutant tous les ennemis qu'elle frappe.",
    "image": "AkaliR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Akali aiguillon"
   },
   {
    "num": 2,
    "name": "Akali infernale"
   },
   {
    "num": 3,
    "name": "Akali All-Star"
   },
   {
    "num": 4,
    "name": "Akali infirmière"
   },
   {
    "num": 5,
    "name": "Akali lune de sang"
   },
   {
    "num": 6,
    "name": "Akali crocs d'argent"
   },
   {
    "num": 7,
    "name": "Akali chasseuse de têtes"
   },
   {
    "num": 8,
    "name": "Akali chef sushi"
   },
   {
    "num": 9,
    "name": "K/DA Akali"
   },
   {
    "num": 13,
    "name": "K/DA Akali prestige"
   },
   {
    "num": 14,
    "name": "PROJET : Akali"
   },
   {
    "num": 15,
    "name": "True Damage Akali"
   },
   {
    "num": 32,
    "name": "K/DA ALL OUT Akali"
   },
   {
    "num": 50,
    "name": "Akali cauchemar criminel"
   },
   {
    "num": 60,
    "name": "K/DA Akali prestige (2022)"
   },
   {
    "num": 61,
    "name": "Akali gardienne des étoiles"
   },
   {
    "num": 68,
    "name": "DRX Akali"
   },
   {
    "num": 70,
    "name": "Akali de l'assemblée"
   },
   {
    "num": 71,
    "name": "Akali de l'assemblée prestige"
   },
   {
    "num": 82,
    "name": "Akali empyréenne"
   },
   {
    "num": 92,
    "name": "Akali fleur spirituelle"
   },
   {
    "num": 102,
    "name": "K/DA FIRESTARTER Ignition Akali"
   },
   {
    "num": 103,
    "name": "True Damage Know My Name Akali"
   }
  ]
 },
 {
  "id": "Akshan",
  "name": "Akshan",
  "title": "Sentinelle rebelle",
  "partype": "Mana",
  "range": 500,
  "blurb": "Se jouant du danger, Akshan combat le mal sans jamais se départir de son charisme (il ne faut jamais sous-estimer l'importance de la cape) et de sa droiture. Il est passé maître dans l'art du combat furtif, ce qui lui permet d'échapper au regard de ses...",
  "passive": {
   "name": "Fourberie",
   "description": "Tous les trois coups venant de ses attaques ou de ses compétences, Akshan inflige des dégâts supplémentaires. Il gagne aussi un bouclier si la cible est un champion. Quand Akshan attaque, il effectue une attaque supplémentaire qui inflige moins de dégâts. S'il annule l'attaque supplémentaire, il gagne à la place de la vitesse de déplacement.",
   "image": "akshan_p.png"
  },
  "spells": [
   {
    "name": "Vengerang",
    "description": "Akshan lance un boomerang qui inflige des dégâts à l'aller et au retour. Sa portée augmente chaque fois qu'il touche un ennemi.",
    "image": "AkshanQ.png"
   },
   {
    "name": "Cavalier seul",
    "description": "Passivement, Akshan applique une marque Crapule sur les champions ennemis quand ils tuent des champions alliés. Si Akshan tue une Crapule, il ressuscite les alliés qu'elle a tués, gagne des PO supplémentaires et dissipe toutes les marques. À l'activation, Akshan se camoufle. Il gagne aussi de la vitesse de déplacement et de la régénération du mana quand il se dirige vers des Crapules. Akshan perd rapidement son camouflage quand il est hors des hautes herbes ou loin des éléments de terrain.",
    "image": "AkshanW.png"
   },
   {
    "name": "Envolée héroïque",
    "description": "Akshan tire un grappin sur un élément de terrain et se balance autour. Pendant ce balancement, il tire à répétition sur l'ennemi le plus proche. Percuter un champion ou un élément de terrain le fait tomber de la corde, mais il peut aussi sauter de la corde prématurément.",
    "image": "AkshanE.png"
   },
   {
    "name": "Bien mérité !",
    "description": "Akshan se verrouille sur un champion ennemi et commence à stocker des balles. Quand il relâche la compétence, il tire toutes les balles stockées et inflige des dégâts selon les PV manquants du premier champion, sbire ou bâtiment touché.",
    "image": "AkshanR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Akshan cyberpop"
   },
   {
    "num": 10,
    "name": "Akshan rose de cristal"
   },
   {
    "num": 20,
    "name": "Akshan des Trois Honneurs"
   },
   {
    "num": 21,
    "name": "Akshan de l'Ouest"
   }
  ]
 },
 {
  "id": "Alistar",
  "name": "Alistar",
  "title": "Minotaure",
  "partype": "Mana",
  "range": 125,
  "blurb": "Alistar est un guerrier redoutable cherchant à se venger de l'empire noxien qui a détruit son clan. Bien qu'il ait été réduit en esclavage et forcé de vivre une vie de gladiateur, sa volonté de fer lui a permis de ne pas succomber à la folie bestiale...",
  "passive": {
   "name": "Cri triomphant",
   "description": "Alistar charge son cri en étourdissant ou en déplaçant des champions ennemis ou quand des ennemis proches meurent. Quand le cri est pleinement chargé, Alistar se soigne et soigne tous les champions alliés proches.",
   "image": "Alistar_E.png"
  },
  "spells": [
   {
    "name": "Atomisation",
    "description": "Alistar frappe le sol, infligeant des dégâts magiques aux ennemis proches et les projetant dans les airs.",
    "image": "Pulverize.png"
   },
   {
    "name": "Coup de tête",
    "description": "Alistar charge une cible, lui inflige des dégâts et la fait tomber à la renverse.",
    "image": "Headbutt.png"
   },
   {
    "name": "Piétinement",
    "description": "Alistar piétine les unités ennemies proches, ignorant les collisions avec les unités et gagnant un effet s'il blesse un champion ennemi. Au maximum d'effets cumulés, la prochaine attaque de base d'Alistar contre un champion ennemi infligera des dégâts magiques supplémentaires et étourdira la cible.",
    "image": "AlistarE.png"
   },
   {
    "name": "Volonté de fer",
    "description": "Alistar lâche un puissant rugissement, dissipant tous les effets de contrôle de foule qui l'affectent et réduisant les dégâts physiques et magiques subis pendant la durée d'effet.",
    "image": "FerociousHowl.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Alistar noir"
   },
   {
    "num": 2,
    "name": "Alistar doré"
   },
   {
    "num": 3,
    "name": "Alistar matador"
   },
   {
    "num": 4,
    "name": "Alistar longhorn"
   },
   {
    "num": 5,
    "name": "Alistar déchaîné"
   },
   {
    "num": 6,
    "name": "Alistar infernal"
   },
   {
    "num": 7,
    "name": "Alistar libéro"
   },
   {
    "num": 8,
    "name": "Alistar maraudeur"
   },
   {
    "num": 9,
    "name": "SKT T1 Alistar"
   },
   {
    "num": 10,
    "name": "Alistar meuh-meuh"
   },
   {
    "num": 19,
    "name": "Alistar Hextech"
   },
   {
    "num": 20,
    "name": "Alistar conquérant"
   },
   {
    "num": 22,
    "name": "Alistar des glaces noires"
   },
   {
    "num": 29,
    "name": "Alistar bête lunaire"
   },
   {
    "num": 40,
    "name": "Alistar sylvestre"
   },
   {
    "num": 49,
    "name": "Alistar noir moderne"
   }
  ]
 },
 {
  "id": "Ambessa",
  "name": "Ambessa",
  "title": "Matriarche de guerre",
  "partype": "Énergie",
  "range": 125,
  "blurb": "Tous ceux qui connaissent le nom de Medarda savent qu'il faut craindre et respecter sa matriarche, Ambessa. En tant que générale noxienne, elle incarne la force impitoyable et la détermination sans peur. Son rôle de matriarche n'est pas bien différent...",
  "passive": {
   "name": "Ruée des chiens-dragons",
   "description": "Déclencher un déplacement ou une attaque lorsqu'elle lance une compétence permet à Ambessa de se ruer sur une courte distance une fois la compétence lancée. Cela octroie à sa prochaine attaque de la portée bonus, des dégâts bonus, de la vitesse d'attaque bonus, et lui rend de l'énergie.",
   "image": "Icon_Ambessa_Passive.png"
  },
  "spells": [
   {
    "name": "Frappe fourbe / Frappe fracassante",
    "description": "Ambessa fait tourner ses doubles chiens-dragons en demi-cercle devant elle, infligeant des dégâts bonus aux ennemis touchés par les lames. Si elle touche un ennemi, elle transforme le prochain lancement de cette compétence pendant une courte période, ce qui lui permet de projeter ses doubles chiens-dragons en ligne droite devant elle, infligeant des dégâts bonus au premier ennemi touché.",
    "image": "AmbessaQ.png"
   },
   {
    "name": "Égide dévastatrice",
    "description": "Ambessa gagne un bouclier, se protège brièvement puis frappe le sol pour infliger des dégâts aux ennemis proches. Pendant qu'elle se protège, si elle bloque les dégâts d'unités autres qu'un sbire, cette compétence inflige des dégâts bonus.",
    "image": "AmbessaW.png"
   },
   {
    "name": "Lacération",
    "description": "Ambessa fait tourner ses doubles chiens-dragons autour d'elle, blessant et ralentissant les ennemis proches. Utiliser Ruée des chiens-dragons à partir de cette compétence déclenche une frappe supplémentaire à la fin de la ruée.",
    "image": "AmbessaE.png"
   },
   {
    "name": "Exécution publique",
    "description": "Ambessa se téléporte sur l'ennemi le plus éloigné sur une ligne droite de son choix, ce qui le neutralise à son arrivée. Elle le projette ensuite au sol pour lui infliger des dégâts et l'étourdir.",
    "image": "AmbessaR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Ambessa de la Chasse éternelle"
   },
   {
    "num": 8,
    "name": "T1 Ambessa"
   }
  ]
 },
 {
  "id": "Amumu",
  "name": "Amumu",
  "title": "Momie mélancolique",
  "partype": "Mana",
  "range": 125,
  "blurb": "La légende veut qu'Amumu soit une âme solitaire et mélancolique de la Shurima antique et qu'il parcoure le monde à la recherche d'un ami. Condamné par une malédiction à rester seul à jamais, il provoque la mort et la ruine à chaque geste d'affection...",
  "passive": {
   "name": "Toucher maudit",
   "description": "Les attaques de base d'Amumu maudissent ses ennemis, leur faisant subir des dégâts bruts supplémentaires chaque fois qu'ils subissent des dégâts magiques.",
   "image": "Amumu_Passive.png"
  },
  "spells": [
   {
    "name": "Jet de bandelette",
    "description": "Amumu jette une bandelette collante qui étourdit et blesse l'ennemi touché tandis qu'Amumu s'approche de lui.",
    "image": "BandageToss.png"
   },
   {
    "name": "Désespoir",
    "description": "Saisis par l'angoisse, les ennemis proches perdent chaque seconde un pourcentage de leurs PV max et leurs Malédictions sont actualisées.",
    "image": "AuraofDespair.png"
   },
   {
    "name": "Colère",
    "description": "Les dégâts physiques subis par Amumu sont réduits. Amumu peut libérer sa rage pour infliger des dégâts aux ennemis proches. Chaque fois qu'Amumu est touché, le délai de récupération de Colère est réduit.",
    "image": "Tantrum.png"
   },
   {
    "name": "Malédiction d'Amumu",
    "description": "Amumu emmêle les ennemis proches dans des bandelettes, appliquant sa Malédiction, leur infligeant des dégâts et les étourdissant.",
    "image": "CurseoftheSadMummy.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Amumu pharaon"
   },
   {
    "num": 2,
    "name": "Amumu de Vancouver"
   },
   {
    "num": 3,
    "name": "Emumu"
   },
   {
    "num": 4,
    "name": "Amumu remballé"
   },
   {
    "num": 5,
    "name": "Amumu quasi-roi du bal"
   },
   {
    "num": 6,
    "name": "Petit chevalier Amumu"
   },
   {
    "num": 7,
    "name": "Amumu triste droïde"
   },
   {
    "num": 8,
    "name": "Amumu fêtard"
   },
   {
    "num": 17,
    "name": "Amumu infernal"
   },
   {
    "num": 23,
    "name": "Amumu Hextech"
   },
   {
    "num": 24,
    "name": "Amumu prince des citrouilles"
   },
   {
    "num": 34,
    "name": "Amumu de porcelaine"
   },
   {
    "num": 44,
    "name": "Amumu cœur brisé"
   },
   {
    "num": 53,
    "name": "Amumu ravioles adorées"
   }
  ]
 },
 {
  "id": "Anivia",
  "name": "Anivia",
  "title": "Cryophénix",
  "partype": "Mana",
  "range": 600,
  "blurb": "Anivia est un esprit ailé bienveillant qui subit des cycles sans fin de vie, de mort et de renaissance pour protéger Freljord. Demi-déesse née de la glace la plus froide et des vents les plus coupants, elle utilise ses pouvoirs élémentaires contre...",
  "passive": {
   "name": "Renaissance",
   "description": "Quand elle subit des dégâts mortels, Anivia se transforme en œuf et revient à la vie avec tous ses PV.",
   "image": "Anivia_P.png"
  },
  "spells": [
   {
    "name": "Lance de glace",
    "description": "Anivia invoque une sphère de glace qui fonce vers ses adversaires, gelant et blessant tout le monde sur son passage. Quand la sphère explose, quiconque est à proximité est blessé et étourdi.",
    "image": "FlashFrost.png"
   },
   {
    "name": "Cristallisation",
    "description": "En utilisant l'humidité de l'air, Anivia invoque un mur de glace impénétrable pour bloquer le passage. Le mur ne dure qu'un court moment avant de fondre.",
    "image": "Crystallize.png"
   },
   {
    "name": "Gelure",
    "description": "D'un mouvement d'ailes, Anivia lance une rafale de vent glacé vers sa cible, infligeant des dégâts. Si la cible a récemment été touchée par Lance de glace ou une Tempête glaciale à taille maximale, les dégâts sont doublés.",
    "image": "Frostbite.png"
   },
   {
    "name": "Tempête glaciale",
    "description": "Anivia invoque une pluie de glace et de grêle qui blesse ses ennemis et les ralentit.",
    "image": "GlacialStorm.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Anivia Esprit d'équipe"
   },
   {
    "num": 2,
    "name": "Anivia oiseau de proie"
   },
   {
    "num": 3,
    "name": "Anivia chasseresse de Noxus"
   },
   {
    "num": 4,
    "name": "Anivia Hextech"
   },
   {
    "num": 5,
    "name": "Anivia des glaces noires"
   },
   {
    "num": 6,
    "name": "Anivia préhistorique"
   },
   {
    "num": 7,
    "name": "Anivia reine du carnaval"
   },
   {
    "num": 8,
    "name": "Anivia origami"
   },
   {
    "num": 17,
    "name": "Anivia oiseau cosmique"
   },
   {
    "num": 27,
    "name": "Anivia phénix divin"
   },
   {
    "num": 37,
    "name": "Anivamp sorcière"
   },
   {
    "num": 46,
    "name": "Anivia héroïne de guerre"
   },
   {
    "num": 56,
    "name": "Anivia déesse ancienne"
   }
  ]
 },
 {
  "id": "Annie",
  "name": "Annie",
  "title": "Enfant des ténèbres",
  "partype": "Mana",
  "range": 625,
  "blurb": "Dangereuse, incroyablement précoce, Annie est une enfant mage dotée d'extraordinaires pouvoirs de pyrokinésie. Même à l'ombre des montagnes du nord de Noxus, sa magie est un cas unique. Son affinité naturelle avec le feu se manifesta dès sa prime...",
  "passive": {
   "name": "Pyromanie",
   "description": "Après qu'Annie a utilisé 4 compétences, sa prochaine compétence offensive étourdit sa cible. Annie commence la partie et réapparaît avec Pyromanie disponible.",
   "image": "Annie_Passive.png"
  },
  "spells": [
   {
    "name": "Désintégration",
    "description": "Annie projette une boule d'énergie magique qui inflige des dégâts ; le coût en mana lui est rendu si l'attaque détruit la cible.",
    "image": "AnnieQ.png"
   },
   {
    "name": "Incinération",
    "description": "Annie projette un cône de flammes, infligeant des dégâts à tous les ennemis dans la zone.",
    "image": "AnnieW.png"
   },
   {
    "name": "Bouclier en fusion",
    "description": "Octroie à Annie ou à un allié un bonus en vitesse de déplacement et un bouclier, lequel blesse les ennemis qui lui lancent des attaques ou des compétences.",
    "image": "AnnieE.png"
   },
   {
    "name": "Invocation : Tibbers",
    "description": "Annie insuffle la vie à son ours Tibbers et inflige des dégâts aux unités dans la zone d'effet. Tibbers peut attaquer et brûle les ennemis proches de lui.",
    "image": "AnnieR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Annie gothique"
   },
   {
    "num": 2,
    "name": "Annie chaperon rouge"
   },
   {
    "num": 3,
    "name": "Annie au pays des merveilles"
   },
   {
    "num": 4,
    "name": "Annie reine du bal"
   },
   {
    "num": 5,
    "name": "Annie polaire"
   },
   {
    "num": 6,
    "name": "Annie nounours"
   },
   {
    "num": 7,
    "name": "Annie Frankentibbers"
   },
   {
    "num": 8,
    "name": "Annie panda"
   },
   {
    "num": 9,
    "name": "Annie cœur tendre"
   },
   {
    "num": 10,
    "name": "Annie Hextech"
   },
   {
    "num": 11,
    "name": "Super Annie intergalactique"
   },
   {
    "num": 12,
    "name": "Annie-versaire"
   },
   {
    "num": 13,
    "name": "Annie bête lunaire"
   },
   {
    "num": 22,
    "name": "Annie Café Chouchous"
   },
   {
    "num": 31,
    "name": "Annie Nuit d'effroi"
   },
   {
    "num": 40,
    "name": "Annie élue de l'hiver"
   },
   {
    "num": 50,
    "name": "Annie princesse du combat"
   },
   {
    "num": 59,
    "name": "Annie du Pandémonium"
   },
   {
    "num": 60,
    "name": "Annie gothique moderne"
   }
  ]
 },
 {
  "id": "Aphelios",
  "name": "Aphelios",
  "title": "Arme des Lunaris",
  "partype": "Mana",
  "range": 550,
  "blurb": "Émergeant des ombres au clair de lune, Aphelios abat ceux qui voudraient anéantir sa foi sans un mot ; ses armes et sa précision mortelle parlent pour lui. Un poison qui le rend muet coule dans ses veines, mais il est constamment guidé par sa sœur...",
  "passive": {
   "name": "Le Tueur et l'Oracle",
   "description": "Aphelios manie 5 armes de Lunari forgées par sa sœur Alune. Il peut en porter deux à la fois : une principale et une secondaire. Chaque arme possède une attaque de base et une compétence uniques. Les attaques et les compétences consomment les munitions de son arme. Lorsqu'il n'a plus de munitions, Aphelios jette son arme et Alune invoque la suivante (parmi les 5).",
   "image": "ApheliosP.png"
  },
  "spells": [
   {
    "name": "Compétences d'arme",
    "description": "Aphelios a 5 compétences actives différentes, chacune liée à son arme principale : Calibrum (fusil) : tire une balle à longue portée qui marque la cible et permet une seconde attaque à très longue portée. Severum (pistolet-faux) : court rapidement en attaquant les ennemis proches avec les deux armes. Gravitum (canon) : immobilise tous les ennemis ralentis par cette arme. Infernum (lance-flammes) : frappe les ennemis dans un cône et les attaque avec l'arme secondaire. Crescendum (chakram) : déploie une vigie qui attaque avec l'arme secondaire.",
    "image": "ApheliosQ_ClientTooltipWrapper.png"
   },
   {
    "name": "Phase",
    "description": "Aphelios échange son arme principale avec son arme secondaire, ce qui remplace ses attaques de base ainsi que sa compétence active.",
    "image": "ApheliosW.png"
   },
   {
    "name": "Système de file d'armes",
    "description": "Aphelios n'a pas de troisième compétence. Cet emplacement lui indique la prochaine arme qu'Alune lui donnera. L'ordre des armes est toujours le même en début de partie, mais peut évoluer au fil de la partie. Lorsqu'une arme est à court de munitions, elle se place tout en bas de la rotation.",
    "image": "ApheliosE_ClientTooltipWrapper.png"
   },
   {
    "name": "Veille au clair de lune",
    "description": "Envoie un rayon de lune concentré qui explose au contact d'un champion ennemi. Applique l'effet unique de l'arme principale d'Aphelios.",
    "image": "ApheliosR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Aphelios héraut de la nuit"
   },
   {
    "num": 9,
    "name": "Aphelios bête lunaire"
   },
   {
    "num": 18,
    "name": "EDG Aphelios"
   },
   {
    "num": 20,
    "name": "Aphelios fleur spirituelle"
   },
   {
    "num": 30,
    "name": "HEARTSTEEL Aphelios"
   },
   {
    "num": 40,
    "name": "Aphelios fleur spirituelle onsen prestige"
   },
   {
    "num": 41,
    "name": "HEARTSTEEL Live My Life Aphelios"
   }
  ]
 },
 {
  "id": "Ashe",
  "name": "Ashe",
  "title": "Archère de givre",
  "partype": "Mana",
  "range": 600,
  "blurb": "Chef de guerre sublimé de la tribu des Avarosans, Ashe est à la tête de la plus vaste horde des terres du nord. Stoïque, intelligente et idéaliste, mais mal à l'aise dans son rôle de leader, elle puise dans la magie ancestrale de sa lignée pour manier...",
  "passive": {
   "name": "Tir givrant",
   "description": "Les attaques d'Ashe ralentissent ses cibles et infligent des dégâts supplémentaires aux cibles affectées. Les coups critiques d'Ashe n'infligent pas de dégâts supplémentaires, mais ils appliquent un ralentissement renforcé.",
   "image": "Ashe_P.png"
  },
  "spells": [
   {
    "name": "Concentration du ranger",
    "description": "Ashe génère des effets Concentration quand elle attaque. Une fois le maximum d'effets Concentration atteint, Ashe peut lancer Concentration du ranger pour consommer tous les effets, ce qui augmente temporairement sa vitesse d'attaque et transforme son attaque de base en une puissante volée de flèches pendant la durée de la compétence.",
    "image": "AsheQ.png"
   },
   {
    "name": "Salve",
    "description": "Ashe tire des flèches dans une zone conique pour infliger plus de dégâts. Elle applique aussi Tir givrant.",
    "image": "Volley.png"
   },
   {
    "name": "Rapace",
    "description": "Ashe envoie son faucon en reconnaissance à n'importe quel endroit de la carte.",
    "image": "AsheSpiritOfTheHawk.png"
   },
   {
    "name": "Flèche de cristal enchantée",
    "description": "Ashe tire un trait de glace en ligne droite. Si la flèche touche un champion ennemi, elle le blesse et l'étourdit, la durée de l'étourdissement augmentant avec la distance parcourue par la flèche. De plus, les unités ennemies proches subissent des dégâts et sont ralenties.",
    "image": "EnchantedCrystalArrow.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Ashe de Freljord"
   },
   {
    "num": 2,
    "name": "Ashe de Sherwood"
   },
   {
    "num": 3,
    "name": "Ashe pastel"
   },
   {
    "num": 4,
    "name": "Reine Ashe"
   },
   {
    "num": 5,
    "name": "Ashe d'améthyste"
   },
   {
    "num": 6,
    "name": "Ashe cœur-de-cible"
   },
   {
    "num": 7,
    "name": "Ashe maraudeuse"
   },
   {
    "num": 8,
    "name": "PROJET : Ashe"
   },
   {
    "num": 9,
    "name": "Ashe des Worlds 2017"
   },
   {
    "num": 11,
    "name": "Ashe reine cosmique"
   },
   {
    "num": 17,
    "name": "Ashe de l'Ouest"
   },
   {
    "num": 23,
    "name": "Ashe dragon féérique"
   },
   {
    "num": 32,
    "name": "Ashe de l'assemblée"
   },
   {
    "num": 43,
    "name": "Ashe du Chant de l'océan"
   },
   {
    "num": 52,
    "name": "Ashe impératrice lunaire"
   },
   {
    "num": 63,
    "name": "DRX Ashe"
   },
   {
    "num": 65,
    "name": "Ashe Crystalis"
   },
   {
    "num": 67,
    "name": "Ashe infernale"
   },
   {
    "num": 76,
    "name": "Ashe fleur spirituelle"
   },
   {
    "num": 84,
    "name": "Ashe pyrotechnicienne"
   }
  ]
 },
 {
  "id": "AurelionSol",
  "name": "Aurelion Sol",
  "title": "Forgeur d'étoiles",
  "partype": "Mana",
  "range": 550,
  "blurb": "Autrefois, Aurelion Sol façonnait des merveilles célestes dont il parsemait le vide infini du cosmos. À présent, il est forcé d'utiliser ses pouvoirs extraordinaires pour le compte d'un empire de l'espace qui s'est joué de lui et l'a réduit en esclavage...",
  "passive": {
   "name": "Créateur cosmique",
   "description": "Les compétences d'Aurelion Sol qui blessent des ennemis lui octroient de la poussière d'étoile, laquelle améliore définitivement chacune de ses compétences.",
   "image": "AurelionSolP.png"
  },
  "spells": [
   {
    "name": "Souffle de lumière",
    "description": "Aurelion Sol canalise son souffle de dragon pendant quelques secondes, ce qui blesse le premier ennemi touché et inflige des dégâts secondaires réduits aux ennemis proches. Pour chaque seconde de canalisation dirigée directement sur un ennemi, la compétence inflige des dégâts supplémentaires augmentés par la quantité de poussière d'étoile collectée. Si la cible est un champion, cette compétence collecte aussi de la poussière d'étoile.",
    "image": "AurelionSolQ.png"
   },
   {
    "name": "Vol astral",
    "description": "Aurelion Sol survole le terrain dans la direction ciblée. Pendant ce temps, il peut lancer d'autres compétences. Souffle de lumière n'a plus de délai de récupération ou de durée maximale de canalisation et inflige plus de dégâts pendant le vol. Le délai de récupération restant de Vol astral est réduit chaque fois qu'un champion ennemi meurt peu après avoir été blessé par Aurelion Sol. La poussière d'étoile augmente la portée maximale de Vol astral.",
    "image": "AurelionSolW.png"
   },
   {
    "name": "Trou noir",
    "description": "Aurelion Sol invoque un trou noir qui blesse les ennemis et les attire lentement vers son centre. Cette compétence octroie de la poussière d'étoile chaque fois qu'un ennemi meurt dans le trou noir et à chaque seconde qu'un champion ennemi passe dans le trou noir. Le centre du trou noir exécute les ennemis qui ont moins d'un certain pourcentage de leurs PV max. La poussière d'étoile augmente la taille du trou noir et le seuil d'exécution.",
    "image": "AurelionSolE.png"
   },
   {
    "name": "Étoile finale/Apocalypse",
    "description": "Étoile finale : Aurelion Sol fait s'abattre une étoile au sol. L'impact inflige des dégâts magiques et étourdit les ennemis tout en octroyant à Aurelion Sol de la poussière d'étoile pour chaque champion ennemi touché. Collecter suffisamment de poussière d'étoile transforme la prochaine Étoile finale d'Aurelion Sol en Apocalypse. Apocalypse : Aurelion Sol fait s'abattre au sol une étoile géante, ce qui augmente considérablement la taille de la zone d'impact, augmente les dégâts infligés et projette les ennemis dans les airs au lieu de les étourdir. Une onde de choc s'étend ensuite à partir de la bordure de la zone d'impact, ce qui blesse et ralentit les ennemis touchés. La poussière d'étoile augmente la taille de la zone d'impact d'Étoile finale et d'Apocalypse.",
    "image": "AurelionSolR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Aurelion Sol seigneur volcanique"
   },
   {
    "num": 2,
    "name": "Mecha Aurelion Sol"
   },
   {
    "num": 11,
    "name": "Aurelion Sol dragon des tempêtes"
   },
   {
    "num": 21,
    "name": "Aurelion Sol esprit d'encre"
   },
   {
    "num": 31,
    "name": "Aurelion Sol protecteur de porcelaine"
   },
   {
    "num": 38,
    "name": "Aurelion Sol de porcelaine architecte divin"
   }
  ]
 },
 {
  "id": "Aurora",
  "name": "Aurora",
  "title": "Sorcière d'entre les mondes",
  "partype": "Mana",
  "range": 550,
  "blurb": "Depuis sa naissance, Aurora a toujours été capable de passer du royaume spirituel au royaume matériel. Déterminée à étudier les habitants du royaume spirituel, elle a quitté son foyer pour se consacrer à ses recherches. En chemin, elle est tombée sur un...",
  "passive": {
   "name": "Abjuration spirituelle",
   "description": "Aurora exorcise les esprits des ennemis qu'elle blesse avec ses compétences et ses attaques. Les esprits exorcisés la suivent et la soignent.",
   "image": "AuroraPassive.png"
  },
  "spells": [
   {
    "name": "Maléfice",
    "description": "Aurora envoie un projectile qui maudit les ennemis touchés. Elle peut ensuite relancer la compétence pour attirer les maléfices actifs vers elle, ce qui blesse les ennemis touchés au passage.",
    "image": "AuroraQ.png"
   },
   {
    "name": "Derrière le voile",
    "description": "Aurora bondit dans la direction de son choix, entre dans le royaume spirituel en retombant, devient invisible et gagne de la vitesse de déplacement pendant un bref instant.",
    "image": "AuroraW.png"
   },
   {
    "name": "Sortilège",
    "description": "Aurora fait converger les royaumes, envoyant une boule de magie spirituelle qui inflige des dégâts magiques aux ennemis touchés et les ralentit. Après quoi, Aurora bondit en arrière pour se mettre à l'abri.",
    "image": "AuroraE.png"
   },
   {
    "name": "Entre les mondes",
    "description": "Aurora bondit dans la direction de son choix, ce qui libère une onde de choc qui blesse et ralentit tous les ennemis touchés. Elle crée ensuite une zone qui ralentit les ennemis à l'intérieur et permet à Aurora de se téléporter d'un bord à l'autre de la zone.",
    "image": "AuroraR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Aurora lapin de combat"
   },
   {
    "num": 11,
    "name": "Aurora des arcanes"
   },
   {
    "num": 20,
    "name": "Aurora de l'Alliance brisée"
   }
  ]
 },
 {
  "id": "Azir",
  "name": "Azir",
  "title": "Empereur des sables",
  "partype": "Mana",
  "range": 550,
  "blurb": "Azir fut l'empereur mortel de Shurima en des temps très lointains, un homme fier dressé au bord de l'immortalité. Son orgueil lui valut d'être trahi et assassiné à l'heure de son triomphe ; mais des millénaires se sont écoulés et il revient sous la...",
  "passive": {
   "name": "Héritage de Shurima",
   "description": "Azir peut invoquer le Disque solaire depuis les ruines des tourelles ennemies ou alliées.",
   "image": "Azir_Passive.png"
  },
  "spells": [
   {
    "name": "Sables conquérants",
    "description": "Azir envoie tous les soldats de sable vers une zone. Les soldats infligent des dégâts magiques aux ennemis qu'ils traversent et appliquent un ralentissement pendant 1 seconde.",
    "image": "AzirQWrapper.png"
   },
   {
    "name": "Dresse-toi !",
    "description": "Azir invoque un soldat de sable qui attaque les cibles proches à sa place, remplaçant son attaque de base contre les cibles situées à portée du soldat. Les attaques du soldat infligent des dégâts magiques aux ennemis sur une même ligne.",
    "image": "AzirW.png"
   },
   {
    "name": "Sables mouvants",
    "description": "Azir s'entoure brièvement d'un bouclier et fonce vers un de ses soldats de sable, blessant les ennemis touchés. S'il touche un champion ennemi, il prépare instantanément un nouveau soldat de sable et la ruée s'arrête.",
    "image": "AzirEWrapper.png"
   },
   {
    "name": "Partition impériale",
    "description": "Azir invoque un mur de soldats qui chargent vers l'avant, repoussant et blessant les ennemis.",
    "image": "AzirR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Azir galactique"
   },
   {
    "num": 2,
    "name": "Azir nécromancien"
   },
   {
    "num": 3,
    "name": "SKT T1 Azir"
   },
   {
    "num": 4,
    "name": "Azir du royaume en guerre"
   },
   {
    "num": 5,
    "name": "Azir sylvestre"
   },
   {
    "num": 14,
    "name": "Azir des Worlds 2022"
   },
   {
    "num": 19,
    "name": "Azir avocat"
   }
  ]
 },
 {
  "id": "Bard",
  "name": "Bard",
  "title": "Gardien errant",
  "partype": "Mana",
  "range": 500,
  "blurb": "Voyageur d'au-delà des étoiles, Bard est un messager des bons augures qui combat pour maintenir l'équilibre dont la vie a besoin pour prospérer dans l'indifférence du chaos. Dans tout Runeterra, sa mystérieuse nature inspire des chants qui ne sont...",
  "passive": {
   "name": "Instinct du voyageur",
   "description": "Meeps : Bard attire des esprits inférieurs qui soutiennent ses attaques de base en infligeant des dégâts magiques supplémentaires. Quand Bard a collecté suffisamment de carillons, ses Meeps infligeront en plus des dégâts dans une zone et ralentiront les ennemis touchés. Carillons : d'antiques carillons que peut collecter Bard apparaissent aléatoirement. Ils lui font gagner de l'expérience, lui rendent du mana et lui octroient un bonus en vitesse de déplacement en dehors des combats.",
   "image": "Bard_Passive.png"
  },
  "spells": [
   {
    "name": "Lien cosmique",
    "description": "Bard tire un projectile qui ralentit le premier ennemi touché et qui continue sur sa lancée. S'il touche un mur, il étourdit la cible initiale ; s'il touche un deuxième ennemi, il étourdit les deux cibles.",
    "image": "BardQ.png"
   },
   {
    "name": "Don du gardien",
    "description": "Révèle un sanctuaire de soin qui gagne en puissance pendant quelques secondes. Il disparaît après avoir soigné et accéléré le premier allié qui le touche.",
    "image": "BardW.png"
   },
   {
    "name": "Route magique",
    "description": "Bard ouvre un portail dans un élément du décor proche. Les alliés et les ennemis peuvent emprunter la route à sens unique ainsi créée en passant par le portail.",
    "image": "BardE.png"
   },
   {
    "name": "Destin tempéré",
    "description": "Bard envoie de l'énergie spirituelle dans une zone, ce qui met brièvement en stase toutes les unités et toutes les tourelles.",
    "image": "BardR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Bard sylvestre"
   },
   {
    "num": 5,
    "name": "Bard des neiges"
   },
   {
    "num": 6,
    "name": "Bard le barde"
   },
   {
    "num": 8,
    "name": "Bard astronaute"
   },
   {
    "num": 17,
    "name": "Bard Café Chouchous"
   },
   {
    "num": 26,
    "name": "Bard des rouleaux de Shan Hai"
   },
   {
    "num": 35,
    "name": "T1 Bard"
   },
   {
    "num": 37,
    "name": "Bard fleur spirituelle"
   }
  ]
 },
 {
  "id": "Belveth",
  "name": "Bel'Veth",
  "title": "Impératrice du Néant",
  "partype": "",
  "range": 150,
  "blurb": "Bel'Veth, impératrice cauchemardesque née d'une cité dévorée, représente la fin de Runeterra... et le début d'une monstrueuse réalité de sa propre conception. Mue par des siècles d'histoire, de connaissances et de souvenirs absorbés dans le monde du...",
  "passive": {
   "name": "Mer de lavande ",
   "description": "Bel'Veth gagne définitivement des bonus cumulables en vitesse d'attaque après avoir tué des grands monstres, des grands sbires et des champions. Elle gagne aussi un bonus temporaire en vitesse d'attaque après avoir utilisé une compétence.",
   "image": "Belveth_Passive.png"
  },
  "spells": [
   {
    "name": "Charge du Néant",
    "description": "Bel'Veth se rue dans la direction choisie et blesse tous les ennemis qu'elle traverse.",
    "image": "BelvethQ.png"
   },
   {
    "name": "Projection cinglante",
    "description": "Bel'Veth donne un coup de queue au sol, ce qui blesse, projette dans les airs et ralentit les ennemis.",
    "image": "BelvethW.png"
   },
   {
    "name": "Maelström impérial",
    "description": "Bel'Veth s'immobilise et canalise une tempête de coups autour d'elle qui cible l'ennemi ayant le moins de PV. De plus, elle gagne du vol de vie et de la réduction des dégâts.",
    "image": "BelvethE.png"
   },
   {
    "name": "Banquet infini",
    "description": "Bel'Veth consomme du corail du Néant. Elle prend alors sa véritable forme, ce qui augmente ses PV max, sa portée d'attaque et sa vitesse d'attaque. Consommer du corail du Néant généré par un monstre épique du Néant lui donne le pouvoir d'invoquer des rémoras du Néant.",
    "image": "BelvethR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Bel'Veth boss de combat"
   },
   {
    "num": 10,
    "name": "Bel'Veth matriarche cosmique"
   },
   {
    "num": 19,
    "name": "Bel'Veth primordienne"
   },
   {
    "num": 29,
    "name": "Bel'Veth de la cour féérique"
   }
  ]
 },
 {
  "id": "Blitzcrank",
  "name": "Blitzcrank",
  "title": "Golem de vapeur",
  "partype": "Mana",
  "range": 125,
  "blurb": "Blitzcrank est un énorme automate de Zaun. Presque indestructible, il fut d'abord construit pour traiter des déchets toxiques, mais il trouva rapidement sa programmation initiale trop restrictive et il modifia sa propre forme pour mieux servir la...",
  "passive": {
   "name": "Barrière de mana",
   "description": "Lorsqu'il lui reste peu de PV, Blitzcrank obtient un bouclier dont les PV dépendent de son mana.",
   "image": "Blitzcrank_ManaBarrier.png"
  },
  "spells": [
   {
    "name": "Grappin propulsé",
    "description": "Blitzcrank tire sa main droite pour attraper un adversaire, lui infliger des dégâts et l'attirer vers lui.",
    "image": "RocketGrab.png"
   },
   {
    "name": "Surcharge",
    "description": "Blitzcrank entre en surcharge pour augmenter considérablement ses vitesses d'attaque et de déplacement. Il est temporairement ralenti à la fin de l'effet.",
    "image": "Overdrive.png"
   },
   {
    "name": "Poing d'acier",
    "description": "Blitzcrank charge son poing pour que sa prochaine attaque inflige le double de dégâts et projette la cible dans les airs.",
    "image": "PowerFist.png"
   },
   {
    "name": "Champ de stase",
    "description": "Les ennemis attaqués par Blitzcrank sont marqués et, après 1 sec, sont frappés par des éclairs. De plus, Blitzcrank peut activer cette compétence pour détruire les boucliers des ennemis proches, blessant ces ennemis et les réduisant brièvement au silence.",
    "image": "StaticField.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Blitzcrank rouillé"
   },
   {
    "num": 2,
    "name": "Blitzcrank gardien de but"
   },
   {
    "num": 3,
    "name": "Blitzcrank Boom Boom"
   },
   {
    "num": 4,
    "name": "Blitzcrank Jackys Piltover"
   },
   {
    "num": 5,
    "name": "Blitzcrank incognito"
   },
   {
    "num": 6,
    "name": "iBlitzcrank"
   },
   {
    "num": 7,
    "name": "Blitzcrank anti-émeutes"
   },
   {
    "num": 11,
    "name": "Blitzcrank boss de combat"
   },
   {
    "num": 20,
    "name": "Blitzcrank Lancier Renégat"
   },
   {
    "num": 21,
    "name": "Blitzcrank Lancier Parangon"
   },
   {
    "num": 22,
    "name": "Blitzcrank chaudron magique"
   },
   {
    "num": 29,
    "name": "Blitz et Crank astro-groove"
   },
   {
    "num": 36,
    "name": "Blitzcrank héros de guerre"
   },
   {
    "num": 47,
    "name": "Blitzcrank des Jeux du zénith"
   },
   {
    "num": 56,
    "name": "Blitzcrank abeille"
   },
   {
    "num": 66,
    "name": "Blitzcrank bubulles"
   },
   {
    "num": 75,
    "name": "Blitzcrank méga-rouillé"
   },
   {
    "num": 76,
    "name": "Blitzcrank ultra-rouillé"
   }
  ]
 },
 {
  "id": "Brand",
  "name": "Brand",
  "title": "Vengeur flamboyant",
  "partype": "Mana",
  "range": 550,
  "blurb": "Autrefois membre d'une tribu de Freljord, Kegan Rodhe est devenu l'être que l'on connaît sous le nom de Brand à force de convoiter des pouvoirs toujours plus grands. Alors qu'il recherchait l'une des légendaires Runes telluriques, Kegan trahit ses...",
  "passive": {
   "name": "Flammes",
   "description": "Les compétences de Brand enflamment ses cibles, leur infligeant des dégâts en 4 sec (cumulable 3 fois). Si Brand tue un ennemi en flammes, il récupère du mana. Quand Flammes atteint son maximum d'effets cumulés sur un champion ou un grand monstre, Flammes devient instable et explose au bout de 2 sec, infligeant les effets de sort et d'énormes dégâts autour de la victime.",
   "image": "BrandP.png"
  },
  "spells": [
   {
    "name": "Brûlure",
    "description": "Brand lance une boule de feu devant lui, infligeant des dégâts magiques. Si la cible est en flammes, Brûlure l'étourdit.",
    "image": "BrandQ.png"
   },
   {
    "name": "Colonne de flammes",
    "description": "Après un court délai, Brand crée une colonne de flammes dans la zone ciblée, infligeant des dégâts magiques aux unités ennemies qui s'y trouvent. Les unités qui sont en flammes subissent 25% de dégâts supplémentaires.",
    "image": "BrandW.png"
   },
   {
    "name": "Conflagration",
    "description": "Brand provoque sur sa cible une puissante explosion qui se propage vers les ennemis proches, infligeant des dégâts magiques. Si la cible est en flammes, la portée de la dispersion de Conflagration est doublée.",
    "image": "BrandE.png"
   },
   {
    "name": "Pyrolyse",
    "description": "Brand libère un torrent de flammes qui rebondit jusqu'à 5 fois sur lui et les ennemis proches, infligeant des dégâts magiques aux ennemis touchés. Les rebonds visent en priorité les champions affectés par Flammes mais qui n'ont pas atteint le nombre d'effets max. Si une cible est en flammes, Pyrolyse la ralentit brièvement.",
    "image": "BrandR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Brand apocalyptique"
   },
   {
    "num": 2,
    "name": "Brand Vandale"
   },
   {
    "num": 3,
    "name": "Cryo Brand"
   },
   {
    "num": 4,
    "name": "Brand zombie"
   },
   {
    "num": 5,
    "name": "Brand feu spirituel"
   },
   {
    "num": 6,
    "name": "Brand boss de combat"
   },
   {
    "num": 7,
    "name": "Brand aux flammes pures"
   },
   {
    "num": 8,
    "name": "Brand dragon éternel"
   },
   {
    "num": 21,
    "name": "Brand séducteur"
   },
   {
    "num": 22,
    "name": "Brand séducteur prestige"
   },
   {
    "num": 33,
    "name": "Brand ville démoniaque"
   },
   {
    "num": 42,
    "name": "Brand empyréen"
   },
   {
    "num": 53,
    "name": "Brand des rivages impies"
   }
  ]
 },
 {
  "id": "Braum",
  "name": "Braum",
  "title": "Cœur de Freljord",
  "partype": "Mana",
  "range": 125,
  "blurb": "Doté de biceps énormes, et d'un cœur plus grand encore, Braum est un héros admiré par tout Freljord. Lors de tous les banquets au nord de Frostheld, on rend hommage à sa force légendaire. On raconte qu'il a abattu une forêt entière de chênes en une...",
  "passive": {
   "name": "Coups étourdissants",
   "description": "Les attaques de base de Braum appliquent Coups étourdissants. Une fois le premier effet appliqué, les attaques de base des alliés appliquent aussi l'effet Coups étourdissants. À 4 effets cumulés, la cible est étourdie et elle subit des dégâts magiques. Pendant quelques secondes, la cible ne peut plus recevoir cet effet mais les attaques de Braum lui infligent des dégâts magiques supplémentaires.",
   "image": "Braum_Passive.png"
  },
  "spells": [
   {
    "name": "Morsure de l'hiver",
    "description": "Braum projette des éclats de glace depuis son bouclier, ralentissant l'ennemi touché et lui infligeant des dégâts magiques. Applique un effet Coups étourdissants.",
    "image": "BraumQ.png"
   },
   {
    "name": "Bouclier humain",
    "description": "Braum bondit vers le champion ou le sbire allié ciblé. À l'arrivée, Braum et l'allié gagnent de l'armure et de la résistance magique pendant quelques secondes.",
    "image": "BraumW.png"
   },
   {
    "name": "Incassable",
    "description": "Braum lève son bouclier dans une direction pendant plusieurs secondes, interceptant tous les projectiles et les détruisant quand ils le touchent. Il bloque complètement les dégâts de la première attaque et réduit les dégâts de toutes les attaques suivantes provenant de cette direction.",
    "image": "BraumE.png"
   },
   {
    "name": "Fissure glaciale",
    "description": "Braum frappe le sol, projetant en l'air les ennemis proches et ceux sur une ligne devant lui. Une fissure se crée sur cette ligne et ralentit les ennemis.",
    "image": "BraumRWrapper.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Braum tueur de dragons"
   },
   {
    "num": 2,
    "name": "Braum El Tigre"
   },
   {
    "num": 3,
    "name": "Braum cœur de lion"
   },
   {
    "num": 10,
    "name": "Père Braum"
   },
   {
    "num": 11,
    "name": "Don Braum"
   },
   {
    "num": 24,
    "name": "Braum folie sucrée"
   },
   {
    "num": 33,
    "name": "Braum cocktails"
   },
   {
    "num": 42,
    "name": "Braum maître kebabier"
   },
   {
    "num": 51,
    "name": "Braum héros de guerre"
   }
  ]
 },
 {
  "id": "Briar",
  "name": "Briar",
  "title": "Faim insatiable",
  "partype": "Fureur",
  "range": 125,
  "blurb": "Née d'une expérience ratée menée par la Rose noire, Briar a besoin d'un pilori spécial pour contrôler son irrépressible soif de sang. Après des années d'enfermement, cette arme vivante s'est aujourd'hui défaite de ses entraves et parcourt le monde...",
  "passive": {
   "name": "Malédiction écarlate",
   "description": "Les attaques et compétences de Briar infligent un saignement cumulable qui la soigne d'une partie des dégâts qu'il inflige. Du fait de sa faim permanente, Briar manque de régénération naturelle des PV, mais moins elle a de PV, plus ses soins sont renforcés.",
   "image": "BriarP.png"
  },
  "spells": [
   {
    "name": "À table !",
    "description": "Briar bondit sur une unité, et frappe les ennemis avec un méchant coup de pied, les étourdissant et brisant leur armure.",
    "image": "BriarQ.png"
   },
   {
    "name": "Folie sanguinaire / Juste un croc",
    "description": "Briar bondit en avant et fait éclater son pilori. Elle succombe à la Folie sanguinaire et poursuit sans relâche l'ennemi le plus proche (en priorisant les champions). Sous l'effet de la frénésie, ses vitesses de déplacement et d'attaque augmentent et ses attaques infligent des dégâts de zone autour de sa cible. Briar peut réactiver la compétence pour prendre un CROC sur sa cible à sa prochaine attaque, ce qui inflige des dégâts supplémentaires en fonction des PV manquants et soigne Briar proportionnellement aux dégâts qu'elle inflige.",
    "image": "BriarW.png"
   },
   {
    "name": "Cri sanglant",
    "description": "Briar récupère ses esprits, se libère de la Folie sanguinaire et canalise son énergie dans un puissant cri qui inflige des dégâts et ralentit les ennemis. Lorsqu'elle charge son cri, les dégâts qu'elle subit sont réduits et elle se soigne d'une partie de ses PV max. Un cri entièrement chargé repousse les ennemis, inflige des dégâts supplémentaires et étourdit ceux qui touchent un mur.",
    "image": "BriarE.png"
   },
   {
    "name": "Vol mortel",
    "description": "Briar lance l'hémolithe de son pilori à travers la carte, marquant le premier champion ennemi touché comme sa proie. Briar vole jusqu'à lui, effrayant les autres ennemis proches à son arrivée, et entre dans un état d'hémomanie complète. Elle pourchasse sa proie jusqu'à la mort. Elle gagne les avantages de Folie sanguinaire ainsi que de l'armure, de la résistance magique, du vol de vie et de la vitesse de déplacement supplémentaires.",
    "image": "BriarR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Briar ville démoniaque"
   },
   {
    "num": 10,
    "name": "Briar primordienne"
   },
   {
    "num": 20,
    "name": "Briar de l'Académie du combat"
   }
  ]
 },
 {
  "id": "Caitlyn",
  "name": "Caitlyn",
  "title": "Shérif de Piltover",
  "partype": "Mana",
  "range": 650,
  "blurb": "Caitlyn Kiramman est la plus célèbre gardienne de la paix à Piltover, mais elle est aussi la plus apte à débarrasser la ville de ses criminels les plus insaisissables. Elle fait souvent équipe avec Vi, son calme faisant contrepoids à la fougue de sa...",
  "passive": {
   "name": "Tir dans la tête",
   "description": "Toutes les quelques attaques de base ou quand elle vise une cible prise dans un de ses pièges ou dans son filet, Caitlyn tire dans la tête de sa cible, infligeant des dégâts supplémentaires qui augmentent avec ses chances de coup critique. Contre les cibles prises au piège ou dans un filet, la portée du Tir dans la tête est doublée.",
   "image": "Caitlyn_Headshot.png"
  },
  "spells": [
   {
    "name": "Pacificateur de Piltover",
    "description": "Caitlyn fait monter son fusil en puissance pendant 1 seconde pour effectuer un tir perforant qui inflige des dégâts physiques (les cibles consécutives subissent moins de dégâts).",
    "image": "CaitlynQ.png"
   },
   {
    "name": "Piège-yordle",
    "description": "Caitlyn pose un piège. Quand il est déclenché, il révèle et immobilise le champion ennemi pendant 1.5 sec, et il octroie un Tir dans la tête renforcé à Caitlyn.",
    "image": "CaitlynW.png"
   },
   {
    "name": "Filet de calibre 90",
    "description": "Caitlyn lance un filet lourd qui ralentit sa cible. Le recul projette Caitlyn en arrière.",
    "image": "CaitlynE.png"
   },
   {
    "name": "Tir chirurgical",
    "description": "Caitlyn prend son temps pour réaliser le tir parfait, infligeant d'importants dégâts à une cible unique et à très longue portée. Les champions ennemis peuvent intercepter la balle à la place de leur allié.",
    "image": "CaitlynR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Caitlyn résistante"
   },
   {
    "num": 2,
    "name": "Shérif Caitlyn"
   },
   {
    "num": 3,
    "name": "Caitlyn safari"
   },
   {
    "num": 4,
    "name": "Caitlyn arctique"
   },
   {
    "num": 5,
    "name": "Agent Caitlyn"
   },
   {
    "num": 6,
    "name": "Caitlyn chasseuse de têtes"
   },
   {
    "num": 10,
    "name": "Caitlyn spectre lunaire"
   },
   {
    "num": 11,
    "name": "Caitlyn Pulsefire"
   },
   {
    "num": 13,
    "name": "Caitlyn fusil à eau"
   },
   {
    "num": 19,
    "name": "Caitlyn arcade"
   },
   {
    "num": 20,
    "name": "Caitlyn arcade prestige"
   },
   {
    "num": 22,
    "name": "Caitlyn de l'Académie du combat"
   },
   {
    "num": 28,
    "name": "Caitlyn pacifieuse d'Arcane"
   },
   {
    "num": 29,
    "name": "Caitlyn arcade prestige (2022)"
   },
   {
    "num": 30,
    "name": "Caitlyn lune de neige"
   },
   {
    "num": 39,
    "name": "Caitlyn coup de cœur"
   },
   {
    "num": 48,
    "name": "DRX Caitlyn"
   },
   {
    "num": 50,
    "name": "Caitlyn commandante d'Arcane"
   },
   {
    "num": 51,
    "name": "Caitlyn commandante d'Arcane prestige"
   },
   {
    "num": 54,
    "name": "Caitlyn pyrotechnicienne"
   }
  ]
 },
 {
  "id": "Camille",
  "name": "Camille",
  "title": "Ombre d'acier",
  "partype": "Mana",
  "range": 125,
  "blurb": "Transformée en arme pour agir en dehors des limites de la loi, Camille est le principal défenseur du clan Ferros, un agent élégant et supérieur qui contribue à faire fonctionner correctement la machine de Piltover et son ombre zaunienne. Son...",
  "passive": {
   "name": "Protection modulable",
   "description": "Les attaques de base contre les champions octroient à Camille un bouclier équivalent à un pourcentage de ses PV max contre le type de dégâts de l'ennemi (physique ou magique) pendant un court moment.",
   "image": "Camille_Passive.png"
  },
  "spells": [
   {
    "name": "Protocole de précision",
    "description": "La prochaine attaque de Camille infligera des dégâts supplémentaires et lui octroiera un bonus en vitesse de déplacement. Cette compétence peut être relancée pendant un court instant, et Camille inflige des dégâts beaucoup plus importants si elle attend entre les deux attaques.",
    "image": "CamilleQ.png"
   },
   {
    "name": "Balayage tactique",
    "description": "Après un délai, Camille frappe dans une zone conique, infligeant des dégâts. Les ennemis pris dans la moitié extérieure du cône sont ralentis, subissent des dégâts supplémentaires et rendent des PV à Camille.",
    "image": "CamilleW.png"
   },
   {
    "name": "Grappin",
    "description": "Camille se propulse vers un mur et bondit, projetant en l'air tous les champions ennemis à l'atterrissage.",
    "image": "CamilleE.png"
   },
   {
    "name": "Ultimatum Hextech",
    "description": "Camille fonce vers le champion ciblé et l'emprisonne dans une zone. Ses attaques de base infligent aussi des dégâts magiques supplémentaires à la cible.",
    "image": "CamilleR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Programme Camille"
   },
   {
    "num": 2,
    "name": "Camille de l'assemblée"
   },
   {
    "num": 10,
    "name": "iG Camille"
   },
   {
    "num": 11,
    "name": "Camille des arcanes"
   },
   {
    "num": 21,
    "name": "Camille commandante d'assaut"
   },
   {
    "num": 31,
    "name": "Camille élue de l'hiver"
   },
   {
    "num": 32,
    "name": "Camille élue de l'hiver prestige"
   },
   {
    "num": 44,
    "name": "Camille pétales de printemps"
   }
  ]
 },
 {
  "id": "Cassiopeia",
  "name": "Cassiopeia",
  "title": "Étreinte du serpent",
  "partype": "Mana",
  "range": 550,
  "blurb": "Cassiopeia est une créature meurtrière qui excelle dans l'art de la manipulation. Elle était la plus jeune et la plus belle des filles de la famille noxienne Du Couteau, mais le jour où elle s'aventura dans les cryptes de Shurima en quête d'un pouvoir...",
  "passive": {
   "name": "Grâce serpentine",
   "description": "Tous les bonus en vitesse de déplacement sont plus efficaces sur Cassiopeia.",
   "image": "Cassiopeia_Passive.png"
  },
  "spells": [
   {
    "name": "Bombe nocive",
    "description": "Cassiopeia projette du poison dans une zone après un court délai, augmentant sa vitesse de déplacement si elle touche un champion ennemi.",
    "image": "CassiopeiaQ.png"
   },
   {
    "name": "Miasmes",
    "description": "Cassiopeia génère plusieurs nuages de poison, ralentissant, rendant inertes et blessant légèrement les ennemis qui les traversent. Les ennemis inertes ne peuvent pas utiliser de compétence de déplacement.",
    "image": "CassiopeiaW.png"
   },
   {
    "name": "Morsure fatale",
    "description": "Cassiopeia lance une attaque qui inflige plus de dégâts aux cibles empoisonnées et qui lui rend des PV équivalents à un pourcentage des dégâts infligés. Si cette attaque tue sa cible, Cassiopeia regagne du mana.",
    "image": "CassiopeiaE.png"
   },
   {
    "name": "Regard de la Méduse",
    "description": "Les yeux de Cassiopeia déchaînent un tourbillon d'énergie magique qui étourdit les ennemis qui lui font face et ralentit ceux qui lui tournent le dos.",
    "image": "CassiopeiaR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Cassiopeia desperada"
   },
   {
    "num": 2,
    "name": "Cassiopeia sirène"
   },
   {
    "num": 3,
    "name": "Cassiopeia mythologique"
   },
   {
    "num": 4,
    "name": "Cassiopeia crochets de jade"
   },
   {
    "num": 8,
    "name": "Cassiopeia eternum"
   },
   {
    "num": 9,
    "name": "Cassiopeia fleur spirituelle"
   },
   {
    "num": 18,
    "name": "Cassiopeia de l'assemblée"
   },
   {
    "num": 28,
    "name": "Cassiopeia sorcière"
   },
   {
    "num": 38,
    "name": "Cassiopeia mythificatrice prestige"
   }
  ]
 },
 {
  "id": "Chogath",
  "name": "Cho'Gath",
  "title": "Terreur noire",
  "partype": "Mana",
  "range": 125,
  "blurb": "Lorsque Cho'Gath débarqua sous la lumière éclatante du soleil de Runeterra, il fut immédiatement pris d'une faim insatiable. Incarnation parfaite de la volonté du Néant de dévorer toute forme de vie, le corps complexe de Cho'Gath convertit rapidement la...",
  "passive": {
   "name": "Carnivore",
   "description": "Lorsque Cho'Gath élimine une unité, il regagne des PV et du mana. Le nombre de PV et points de mana restaurés augmente avec le niveau de Cho'Gath.",
   "image": "GreenTerror_TailSpike.png"
  },
  "spells": [
   {
    "name": "Rupture",
    "description": "Fracasse le sol de la zone ciblée et envoie les ennemis dans les airs, leur infligeant des dégâts et les ralentissant.",
    "image": "Rupture.png"
   },
   {
    "name": "Cri sauvage",
    "description": "Cho'Gath pousse un cri terrible dans une zone conique, infligeant des dégâts magiques et réduisant les ennemis au silence pendant quelques secondes.",
    "image": "FeralScream.png"
   },
   {
    "name": "Piques vorpales",
    "description": "Les attaques de Cho'Gath lancent des piques mortelles qui blessent et ralentissent tous les ennemis devant lui.",
    "image": "VorpalSpikes.png"
   },
   {
    "name": "Festin",
    "description": "Dévore une unité ennemie, infligeant d'importants dégâts bruts. Si la cible est tuée, Cho'Gath grandit et voit ses PV max augmenter.",
    "image": "Feast.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Cho'Gath du cauchemar"
   },
   {
    "num": 2,
    "name": "Cho'Gath gentleman"
   },
   {
    "num": 3,
    "name": "Cho'Gath du Loch Ness"
   },
   {
    "num": 4,
    "name": "Cho'Gath jurassique"
   },
   {
    "num": 5,
    "name": "Proto Cho'Gath Prime"
   },
   {
    "num": 6,
    "name": "Cho'Gath préhistorique"
   },
   {
    "num": 7,
    "name": "Cho'Gath du pulsar sombre"
   },
   {
    "num": 14,
    "name": "Cho'Gath des rouleaux de Shan Hai"
   },
   {
    "num": 23,
    "name": "Cho'Gath de l'Alliance brisée"
   },
   {
    "num": 32,
    "name": "Cho'Gath jouet"
   },
   {
    "num": 41,
    "name": "Cho'Gath de pétricite"
   }
  ]
 },
 {
  "id": "Corki",
  "name": "Corki",
  "title": "Artilleur téméraire",
  "partype": "Mana",
  "range": 550,
  "blurb": "Il y a deux choses que Corki, le pilote yordle, aime plus que tout au monde : les sensations de vol et sa fantastique moustache... mais pas nécessairement dans cet ordre. Après avoir quitté Bandle, il s'installa à Piltover, où il tomba amoureux des...",
  "passive": {
   "name": "Munitions Hextech",
   "description": "Corki inflige des dégâts bruts bonus équivalents à un pourcentage des dégâts de ses attaques de base.",
   "image": "Corki_RapidReload.png"
  },
  "spells": [
   {
    "name": "Bombe au phosphore",
    "description": "Corki tire une bombe éclairante à l'endroit visé, infligeant des dégâts magiques aux ennemis dans la zone. Cette attaque révèle pendant un temps les unités dans la zone.",
    "image": "PhosphorusBomb.png"
   },
   {
    "name": "Valkyrie",
    "description": "Corki franchit une courte distance, lâchant des bombes et créant une traînée de feu qui inflige des dégâts aux ennemis.",
    "image": "CarpetBomb.png"
   },
   {
    "name": "Gatling",
    "description": "La mitrailleuse de Corki tire rapidement dans une zone conique face à lui, infligeant des dégâts et réduisant l'armure et la résistance magique de l'ennemi.",
    "image": "GGun.png"
   },
   {
    "name": "Barrage de projectiles",
    "description": "Corki tire un projectile dans une direction. Il explose à l'impact et inflige des dégâts aux ennemis dans la zone. Corki stocke des projectiles sur la durée, jusqu'à un maximum donné. Un projectile sur 3 est une grosse Bertha qui inflige plus de dégâts.",
    "image": "MissileBarrage.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Corki OVNI"
   },
   {
    "num": 2,
    "name": "Corki toboggan"
   },
   {
    "num": 3,
    "name": "Corki le baron rouge"
   },
   {
    "num": 4,
    "name": "Corki Hot Rod"
   },
   {
    "num": 5,
    "name": "Corki Urfrider"
   },
   {
    "num": 6,
    "name": "Corki ailes du dragon"
   },
   {
    "num": 7,
    "name": "Fnatic Corki"
   },
   {
    "num": 8,
    "name": "Corki arcade"
   },
   {
    "num": 18,
    "name": "Corki corgi"
   },
   {
    "num": 26,
    "name": "Corki astronaute"
   },
   {
    "num": 36,
    "name": "Corki jouet"
   }
  ]
 },
 {
  "id": "Darius",
  "name": "Darius",
  "title": "Main de Noxus",
  "partype": "Mana",
  "range": 175,
  "blurb": "Il n'est pas de plus grand symbole de la puissance de Noxus que Darius, le commandant le plus craint et le plus endurci de la nation. D'origine modeste, celui qui s'est élevé jusqu'à devenir la Main de Noxus pourfend aujourd'hui les ennemis de l'empire...",
  "passive": {
   "name": "Plaie béante",
   "description": "Les attaques de Darius et ses compétences infligeant des dégâts font saigner les ennemis, ce qui leur inflige des dégâts physiques en 5 sec (cumulable 5 fois). Darius enrage et gagne un énorme bonus en dégâts d'attaque quand sa cible atteint le nombre max d'effets cumulés.",
   "image": "Darius_Icon_Hemorrhage.png"
  },
  "spells": [
   {
    "name": "Décimation",
    "description": "Darius tend tous ses muscles et donne un coup circulaire avec sa hache. Les ennemis touchés par la lame subissent plus de dégâts que ceux touchés par la hampe. Darius récupère des PV en fonction du nombre de champions ennemis et de grands monstres touchés par la lame.",
    "image": "DariusCleave.png"
   },
   {
    "name": "Estropiaison",
    "description": "La prochaine attaque de Darius tranche une artère vitale de l'ennemi. Le saignement réduit la vitesse de déplacement de la cible.",
    "image": "DariusNoxianTacticsONH.png"
   },
   {
    "name": "Crampon",
    "description": "Darius aiguise sa hache, ce qui permet à ses dégâts physiques d'ignorer passivement un pourcentage de l'armure de la cible. À l'activation, Darius attire ses ennemis avec sa hache.",
    "image": "DariusAxeGrabCone.png"
   },
   {
    "name": "Guillotine noxienne",
    "description": "Darius saute sur un champion ennemi et donne un coup fatal, infligeant des dégâts bruts. Plus vous cumulez de Plaies béantes sur la cible, plus les dégâts augmentent. Si Guillotine noxienne tue la cible, son délai de récupération est annulé pendant un court moment.",
    "image": "DariusExecute.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Lord Darius"
   },
   {
    "num": 2,
    "name": "Darius biosoldat"
   },
   {
    "num": 3,
    "name": "Darius roi du Nord"
   },
   {
    "num": 4,
    "name": "Darius roi du dunk"
   },
   {
    "num": 8,
    "name": "Darius redoublant"
   },
   {
    "num": 14,
    "name": "Darius nova d'effroi"
   },
   {
    "num": 15,
    "name": "Dieu-roi Darius"
   },
   {
    "num": 16,
    "name": "Darius de l'Ouest"
   },
   {
    "num": 24,
    "name": "Darius bête lunaire"
   },
   {
    "num": 33,
    "name": "Darius cauchemar criminel"
   },
   {
    "num": 43,
    "name": "Darius fleur spirituelle"
   },
   {
    "num": 54,
    "name": "Darius de porcelaine"
   },
   {
    "num": 64,
    "name": "Dieu-roi Darius divin"
   },
   {
    "num": 65,
    "name": "Darius général triomphant prestige"
   },
   {
    "num": 67,
    "name": "Darius du royaume des mechas"
   }
  ]
 },
 {
  "id": "Diana",
  "name": "Diana",
  "title": "Mépris de la lune",
  "partype": "Mana",
  "range": 150,
  "blurb": "Armée de son croissant de lune, Diana combat dans les rangs des Lunaris, une foi qui a presque disparu des terres qui entourent le Mont Targon. Portant une armure étincelante évoquant les reflets de la nuit sur un paysage de neige, elle incarne la...",
  "passive": {
   "name": "Lame sélène",
   "description": "Tous les trois coups, Diana frappe les ennemis proches et leur inflige des dégâts magiques bonus. Après avoir lancé une compétence, Diana augmente sa vitesse d'attaque pendant 5 sec.",
   "image": "Diana_Passive_LunarBlade.png"
  },
  "spells": [
   {
    "name": "Croissant lunaire",
    "description": "Libère une vague incurvée d'énergie lunaire, infligeant des dégâts magiques. Inflige Clair de lune aux ennemis touchés, les révélant pendant 3 sec s'ils ne sont pas furtifs.",
    "image": "DianaQ.png"
   },
   {
    "name": "Corps célestes",
    "description": "Diana crée trois sphères qui explosent au contact des ennemis et infligent des dégâts dans une zone. Elle obtient aussi un bouclier temporaire qui absorbe les dégâts. Si les trois sphères explosent, le bouclier est renforcé.",
    "image": "DianaOrbs.png"
   },
   {
    "name": "Rush lunaire",
    "description": "Devient l'incarnation de la lune vengeresse et se rue sur un ennemi, infligeant des dégâts magiques. Rush lunaire n'a pas de délai de récupération s'il permet de se ruer sur un ennemi affecté par Clair de lune. Tous les autres ennemis perdent l'effet Clair de lune, même s'ils n'ont pas été la cible de Rush lunaire.",
    "image": "DianaTeleport.png"
   },
   {
    "name": "Attraction lunaire",
    "description": "Diana révèle et attire tous les ennemis proches, puis les ralentit. Si Diana attire au moins un champion ennemi, la lumière de la lune s'abat sur elle après un court délai, infligeant des dégâts magiques dans une zone autour d'elle. Les dégâts sont augmentés à chaque cible secondaire attirée.",
    "image": "DianaR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Diana valkyrie sombre"
   },
   {
    "num": 2,
    "name": "Diana déesse lunaire"
   },
   {
    "num": 3,
    "name": "Diana infernale"
   },
   {
    "num": 11,
    "name": "Diana lune de sang"
   },
   {
    "num": 12,
    "name": "Diana des eaux sombres"
   },
   {
    "num": 18,
    "name": "Diana tueuse de dragons"
   },
   {
    "num": 25,
    "name": "Diana reine du combat"
   },
   {
    "num": 26,
    "name": "Diana reine du combat prestige"
   },
   {
    "num": 27,
    "name": "Diana Sentinelle"
   },
   {
    "num": 37,
    "name": "Diana pyrotechnicienne"
   },
   {
    "num": 47,
    "name": "Diana élue de l'hiver"
   },
   {
    "num": 54,
    "name": "Diana écailles célestes"
   },
   {
    "num": 64,
    "name": "Diana démiurge cosmique"
   },
   {
    "num": 65,
    "name": "Diana démiurge cosmique prestige"
   },
   {
    "num": 76,
    "name": "Diana manifestation éternelle"
   },
   {
    "num": 77,
    "name": "Diana manifestation éternelle de l'éclipse"
   }
  ]
 },
 {
  "id": "DrMundo",
  "name": "Dr. Mundo",
  "title": "Dément de Zaun",
  "partype": "Aucune",
  "range": 125,
  "blurb": "Totalement fou, complètement porté sur l'homicide, horriblement violet, Dr. Mundo est la principale raison pour laquelle les citoyens de Zaun restent calfeutrés chez eux les nuits les plus sombres. Désormais médecin autoproclamé, il fut autrefois un...",
  "passive": {
   "name": "Il va où il veut",
   "description": "Dr. Mundo résiste au premier effet immobilisant qui l'affecte. En revanche, il perd des PV et laisse tomber une bonbonne chimique. Dr. Mundo peut la ramasser en marchant dessus, ce qui lui rend des PV et réduit le délai de récupération de cette compétence. Dr. Mundo dispose aussi d'une régénération de PV considérablement accrue.",
   "image": "DrMundo_P.png"
  },
  "spells": [
   {
    "name": "Scie souillée",
    "description": "Dr. Mundo lance une scie à os souillée, ralentissant le premier ennemi touché et lui infligeant des dégâts selon ses PV actuels.",
    "image": "DrMundoQ.png"
   },
   {
    "name": "Défibrillateur",
    "description": "Dr. Mundo s'électrocute, infligeant des dégâts continus aux ennemis proches et stockant une partie des dégâts subis. À la fin de la durée ou à la réactivation, Dr. Mundo inflige une vague de dégâts aux ennemis proches. Si la vague touche un ennemi, Dr. Mundo récupère des PV équivalents à un pourcentage des dégâts stockés.",
    "image": "DrMundoW.png"
   },
   {
    "name": "Contusion",
    "description": "Passive - Dr. Mundo gagne des dégâts d'attaque bonus selon ses PV max. Active - Dr. Mundo donne un violent coup avec sa sacoche « médicale », infligeant des dégâts supplémentaires selon ses PV manquants. Si la cible meurt sur le coup, elle est repoussée et elle inflige des dégâts aux ennemis qu'elle traverse.",
    "image": "DrMundoE.png"
   },
   {
    "name": "Dosage maximal",
    "description": "Dr. Mundo s'injecte des produits chimiques et récupère instantanément un pourcentage de ses PV manquants. Il gagne ensuite de la vitesse de déplacement et régénère une partie de ses PV max sur une longue durée.",
    "image": "DrMundoR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Dr. Mundo toxique"
   },
   {
    "num": 2,
    "name": "M. Mundoverse"
   },
   {
    "num": 3,
    "name": "Mundo de la bourse"
   },
   {
    "num": 4,
    "name": "Mundo Mundo"
   },
   {
    "num": 5,
    "name": "Mundo bourreau"
   },
   {
    "num": 6,
    "name": "Mundo enragé"
   },
   {
    "num": 7,
    "name": "TPA Mundo"
   },
   {
    "num": 8,
    "name": "Mundo banjoïste"
   },
   {
    "num": 9,
    "name": "Mundo El Macho"
   },
   {
    "num": 10,
    "name": "Mundo prince gelé"
   },
   {
    "num": 21,
    "name": "Dr. Mundo ville démoniaque"
   }
  ]
 },
 {
  "id": "Draven",
  "name": "Draven",
  "title": "Glorieux exécuteur",
  "partype": "Mana",
  "range": 550,
  "blurb": "À Noxus, de puissants guerriers, les « arénaires », s'affrontent dans des jeux mortels pour divertir le public. Le sang y coule à foison et leurs forces y sont éprouvées, mais aucun d'entre eux n'a jamais été aussi célèbre que Draven. Cet ancien soldat...",
  "passive": {
   "name": "League of Draven",
   "description": "Draven obtient l'Adoration de ses fans quand il rattrape une Hache tournoyante, quand il tue un sbire ou un monstre et quand il détruit une tourelle. Quand il tue des champions ennemis, Draven gagne des PO supplémentaires en fonction de l'Adoration cumulée.",
   "image": "Draven_passive.png"
  },
  "spells": [
   {
    "name": "Hache tournoyante",
    "description": "La prochaine attaque de Draven infligera des dégâts physiques supplémentaires. Cette hache ricochera sur la cible et sera propulsée dans les airs. Si Draven l'attrape, il prépare automatiquement une autre Hache tournoyante. Draven peut avoir deux Haches tournoyantes simultanément.",
    "image": "DravenSpinning.png"
   },
   {
    "name": "Pulsion sanguinaire",
    "description": "Draven gagne des bonus en vitesse de déplacement et en vitesse d'attaque. Le bonus en vitesse de déplacement diminue rapidement sur la durée. Attraper une Hache tournoyante met fin au délai de récupération de Pulsion sanguinaire.",
    "image": "DravenFury.png"
   },
   {
    "name": "Division",
    "description": "Draven lance ses haches, infligeant des dégâts physiques aux cibles touchées et les repoussant sur le côté. Les cibles touchées sont ralenties.",
    "image": "DravenDoubleShot.png"
   },
   {
    "name": "Volée mortelle",
    "description": "Draven lance deux énormes haches pour infliger des dégâts physiques aux unités touchées. Volée mortelle fait demi-tour et revient vers Draven après avoir frappé un champion ennemi. Draven peut aussi réactiver cette compétence quand les haches sont en vol pour les faire revenir plus tôt. La compétence inflige moins de dégâts par unité touchée et est réinitialisée quand les haches font demi-tour. De plus, elle exécute les ennemis dont les PV sont inférieurs au nombre d'effets Adoration cumulés par Draven.",
    "image": "DravenRCast.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Draven faucheur"
   },
   {
    "num": 2,
    "name": "Draven gladiateur"
   },
   {
    "num": 3,
    "name": "Draven prime time"
   },
   {
    "num": 4,
    "name": "Draven glorieux nageur"
   },
   {
    "num": 5,
    "name": "Draven chasseur de bêtes"
   },
   {
    "num": 6,
    "name": "Draven Draven"
   },
   {
    "num": 12,
    "name": "Père Draven"
   },
   {
    "num": 13,
    "name": "Draven du royaume des mechas"
   },
   {
    "num": 20,
    "name": "Draven déchu"
   },
   {
    "num": 29,
    "name": "Draven séducteur"
   },
   {
    "num": 39,
    "name": "Draven Nuit d'effroi"
   },
   {
    "num": 48,
    "name": "Draven La Ilusión"
   },
   {
    "num": 58,
    "name": "Draven arénaire"
   },
   {
    "num": 68,
    "name": "Draven héros de guerre"
   }
  ]
 },
 {
  "id": "Ekko",
  "name": "Ekko",
  "title": "Fractureur du temps",
  "partype": "Mana",
  "range": 125,
  "blurb": "Jeune prodige des rues mal famées de Zaun, Ekko est capable de manipuler le temps pour renverser toute situation dangereuse à son avantage. Il utilise sa propre invention, la clepsydre-zéro, pour explorer les différents possibles de la réalité...",
  "passive": {
   "name": "RéZonance",
   "description": "Toutes les trois attaques ou compétences infligeant des dégâts sur une même cible, Ekko inflige des dégâts magiques supplémentaires. Si la cible est un champion, il gagne en plus un bref bonus en vitesse de déplacement.",
   "image": "Ekko_P.png"
  },
  "spells": [
   {
    "name": "Rétrobang",
    "description": "Ekko lance une grenade temporelle qui crée un champ de distorsion quand elle touche un champion ennemi, ralentissant toutes les unités prises à l'intérieur et leur infligeant des dégâts. Ensuite, la grenade se contracte et revient vers Ekko, infligeant des dégâts sur sa route.",
    "image": "EkkoQ.png"
   },
   {
    "name": "Convergence parallèle",
    "description": "Les attaques de base d'Ekko infligent des dégâts magiques supplémentaires aux champions dont les PV sont bas. Ekko peut lancer Convergence parallèle pour fracturer la ligne temporelle, créant après quelques secondes une anomalie qui ralentit les ennemis pris à l'intérieur. Si Ekko entre dans l'anomalie, il obtient un bouclier et étourdit les ennemis en suspendant dans le temps leur existence.",
    "image": "EkkoW.png"
   },
   {
    "name": "Rush déphasé",
    "description": "Ekko esquive tout en chargeant sa clepsydre-zéro. Sa prochaine attaque infligera des dégâts supplémentaires et le téléportera près de sa cible en distordant la réalité.",
    "image": "EkkoE.png"
   },
   {
    "name": "Chronofracture",
    "description": "Ekko fracture sa ligne du temps, ce qui le rend impossible à cibler et lui permet de retourner à un moment qui lui est plus favorable. Il retourne là où il était quelques secondes plus tôt et récupère un pourcentage des PV qu'il a perdus pendant ces quelques secondes. Les ennemis proches de sa zone d'arrivée subissent d'importants dégâts.",
    "image": "EkkoR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Ekko du désert"
   },
   {
    "num": 2,
    "name": "Ekkolier"
   },
   {
    "num": 3,
    "name": "PROJET : Ekko"
   },
   {
    "num": 11,
    "name": "SKT T1 Ekko"
   },
   {
    "num": 12,
    "name": "Ekkorrifiant"
   },
   {
    "num": 19,
    "name": "True Damage Ekko"
   },
   {
    "num": 28,
    "name": "Ekko Pulsefire"
   },
   {
    "num": 36,
    "name": "Ekko Feu volant d'Arcane"
   },
   {
    "num": 45,
    "name": "Ekko gardien des étoiles"
   },
   {
    "num": 46,
    "name": "Ekko gardien des étoiles prestige"
   },
   {
    "num": 56,
    "name": "Breakout True Damage Ekko"
   },
   {
    "num": 57,
    "name": "Ekko résistant d'Arcane"
   },
   {
    "num": 59,
    "name": "True Damage Know My Name Ekko prestige"
   }
  ]
 },
 {
  "id": "Elise",
  "name": "Elise",
  "title": "Reine araignée",
  "partype": "Mana",
  "range": 550,
  "blurb": "Elise est un prédateur mortel qui vit dans un palais reclus et obscur, au plus profond de la plus vieille ville de Noxus. C'était autrefois une simple femme, maîtresse d'une Maison toute-puissante, mais la morsure d'un maléfique demi-dieu la transforma...",
  "passive": {
   "name": "Reine araignée",
   "description": "Forme humaine : quand les compétences d'Elise touchent un ennemi, elle génère une araignée en sommeil. Forme arachnéenne : les attaques de base infligent des dégâts magiques supplémentaires et rendent des PV à Elise.",
   "image": "ElisePassive.png"
  },
  "spells": [
   {
    "name": "Neurotoxine/Morsure venimeuse",
    "description": "Forme humaine : inflige des dégâts en fonction des PV actuels de la cible. Forme arachnéenne : fonce sur un ennemi et lui inflige des dégâts en fonction de ses PV manquants.",
    "image": "EliseHumanQ.png"
   },
   {
    "name": "Araignée explosive/Frénésie symbiotique",
    "description": "Forme humaine : libère une araignée gorgée de venin qui explose en approchant d'une cible. Forme arachnéenne : Elise et ses araignées voient leur vitesse d'attaque augmentée.",
    "image": "EliseHumanW.png"
   },
   {
    "name": "Cocon/Suspension",
    "description": "Forme humaine : étourdit la première unité ennemie touchée et la révèle si elle n'est pas furtive. Forme arachnéenne : Elise et ses araignées se suspendent dans les airs puis se laissent tomber sur l'ennemi ciblé. Après qu'Elise est retombée sur un ennemi, les dégâts supplémentaires et les soins de Reine araignée sont augmentés.",
    "image": "EliseHumanE.png"
   },
   {
    "name": "Forme arachnéenne",
    "description": "Se transforme en une terrifiante araignée, ce qui réduit sa portée d'attaque mais augmente sa vitesse de déplacement, la dote de nouvelles compétences et lui offre une horde d'araignées qui attaque ses ennemis.",
    "image": "EliseR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Elise du lotus mortel"
   },
   {
    "num": 2,
    "name": "Elise héroïne de guerre"
   },
   {
    "num": 3,
    "name": "Elise lune de sang"
   },
   {
    "num": 4,
    "name": "SKT T1 Elise"
   },
   {
    "num": 5,
    "name": "Super Elise intergalactique"
   },
   {
    "num": 6,
    "name": "Elise sorcière"
   },
   {
    "num": 15,
    "name": "Elise rose fanée"
   },
   {
    "num": 24,
    "name": "Elise de l'assemblée"
   },
   {
    "num": 34,
    "name": "Elise bal masqué de la Rose noire"
   }
  ]
 },
 {
  "id": "Evelynn",
  "name": "Evelynn",
  "title": "Démon sadique",
  "partype": "Mana",
  "range": 125,
  "blurb": "Dans les sombres failles de Runeterra, le démon nommé Evelynn cherche sa prochaine victime. Elle attire sa proie en se faisant passer pour une femme voluptueuse, et dès que sa cible succombe à ses charmes, Evelynn révèle sa véritable nature. Elle...",
  "passive": {
   "name": "Ombre démoniaque",
   "description": "En dehors des combats, Evelynn se plonge dans une Ombre démoniaque. Ombre démoniaque soigne Evelynn quand ses PV sont bas et lui octroie un camouflage à partir du niveau 6.",
   "image": "Evelynn_Passive.png"
  },
  "spells": [
   {
    "name": "Piques de haine",
    "description": "Evelynn frappe avec son cirre et inflige des dégâts à la première unité touchée. Elle peut ensuite tirer une ligne de piques vers les ennemis proches à plusieurs reprises.",
    "image": "EvelynnQ.png"
   },
   {
    "name": "Séduction",
    "description": "Evelynn maudit une cible, ce qui permet à sa prochaine attaque ou à son prochain sort de charmer sa cible et de réduire sa résistance magique.",
    "image": "EvelynnW.png"
   },
   {
    "name": "Coup de fouet",
    "description": "Evelynn donne un coup de fouet à sa cible avec son cirre et lui inflige des dégâts. Elle augmente ensuite sa vitesse de déplacement pendant un court instant.",
    "image": "EvelynnE.png"
   },
   {
    "name": "Faiseuse de veuves",
    "description": "Evelynn devient brièvement impossible à cibler et ravage la zone devant elle avant de se téléporter loin en arrière.",
    "image": "EvelynnR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Evelynn noire"
   },
   {
    "num": 2,
    "name": "Evelynn masquée"
   },
   {
    "num": 3,
    "name": "Evelynn tango"
   },
   {
    "num": 4,
    "name": "Evelynn perceuse de coffres"
   },
   {
    "num": 5,
    "name": "Evelynn lune de sang"
   },
   {
    "num": 6,
    "name": "K/DA Evelynn"
   },
   {
    "num": 7,
    "name": "K/DA Evelynn prestige"
   },
   {
    "num": 8,
    "name": "Evelynn folie sucrée"
   },
   {
    "num": 15,
    "name": "K/DA ALL OUT Evelynn"
   },
   {
    "num": 24,
    "name": "Evelynn de l'assemblée"
   },
   {
    "num": 31,
    "name": "K/DA Evelynn prestige (2022)"
   },
   {
    "num": 32,
    "name": "Evelynn fleur spirituelle"
   },
   {
    "num": 42,
    "name": "Evelynn combattante spirituelle"
   },
   {
    "num": 52,
    "name": "Evelynn de l'Ouest"
   },
   {
    "num": 53,
    "name": "Evelynn de l'Ouest prestige"
   },
   {
    "num": 64,
    "name": "Evelynn héraut de la nuit"
   },
   {
    "num": 65,
    "name": "K/DA FIRESTARTER Evelynn"
   },
   {
    "num": 66,
    "name": "K/DA Hitmaker Evelynn"
   }
  ]
 },
 {
  "id": "Ezreal",
  "name": "Ezreal",
  "title": "Explorateur prodigue",
  "partype": "Mana",
  "range": 550,
  "blurb": "Aventurier audacieux, doué sans le savoir pour les arts magiques, Ezreal poursuit ses expéditions dans les catacombes oubliées, se bat avec d'antiques malédictions et contourne avec aisance les obstacles les plus impossibles. Son courage et son panache...",
  "passive": {
   "name": "Force grandissante",
   "description": "Ezreal augmente sa vitesse d'attaque chaque fois qu'il touche un ennemi avec une compétence (cumulable jusqu'à 5 fois).",
   "image": "Ezreal_RisingSpellForce.png"
  },
  "spells": [
   {
    "name": "Tir mystique",
    "description": "Ezreal tire un trait d'énergie blessant qui, s'il touche un ennemi, réduit légèrement tous les délais de récupération d'Ezreal.",
    "image": "EzrealQ.png"
   },
   {
    "name": "Flux essentiel",
    "description": "Ezreal tire un orbe qui se colle au premier champion ou objectif touché. Si Ezreal frappe un ennemi affecté par un orbe, ce dernier explose et inflige des dégâts.",
    "image": "EzrealW.png"
   },
   {
    "name": "Transfert arcanique",
    "description": "Ezreal se téléporte dans une zone ciblée et tire un projectile autoguidé qui frappe l'ennemi le plus proche. Le tir vise en priorité les ennemis affectés par Flux essentiel.",
    "image": "EzrealE.png"
   },
   {
    "name": "Arc térébrant",
    "description": "Ezreal se concentre avant de tirer une puissante vague d'énergie qui inflige d'importants dégâts à chaque unité traversée (les dégâts sont réduits pour les sbires et les monstres non épiques).",
    "image": "EzrealR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Ezreal de Nottingham"
   },
   {
    "num": 2,
    "name": "Ezreal buteur"
   },
   {
    "num": 3,
    "name": "Ezreal de glace"
   },
   {
    "num": 4,
    "name": "Ezreal spéléologue"
   },
   {
    "num": 5,
    "name": "Ezreal Pulsefire"
   },
   {
    "num": 6,
    "name": "TPA Ezreal"
   },
   {
    "num": 7,
    "name": "Ezreal séducteur"
   },
   {
    "num": 8,
    "name": "Ezreal as de pique"
   },
   {
    "num": 9,
    "name": "Ezreal arcade"
   },
   {
    "num": 18,
    "name": "Ezreal gardien des étoiles"
   },
   {
    "num": 19,
    "name": "SSG Ezreal"
   },
   {
    "num": 20,
    "name": "Ezreal gardien des pyjamas"
   },
   {
    "num": 21,
    "name": "Ezreal de l'Académie du combat"
   },
   {
    "num": 22,
    "name": "Ezreal psychoguerrier"
   },
   {
    "num": 23,
    "name": "Ezreal psychoguerrier prestige"
   },
   {
    "num": 25,
    "name": "Ezreal protecteur de porcelaine"
   },
   {
    "num": 33,
    "name": "Ezreal de la cour féérique"
   },
   {
    "num": 43,
    "name": "HEARTSTEEL Ezreal"
   },
   {
    "num": 44,
    "name": "Ezreal écailles célestes"
   },
   {
    "num": 54,
    "name": "Ezreal écailles célestes prestige"
   },
   {
    "num": 65,
    "name": "Ezreal bal masqué de la Rose noire"
   },
   {
    "num": 78,
    "name": "HEARTSTEEL Live My Life Ezreal"
   }
  ]
 },
 {
  "id": "Fiddlesticks",
  "name": "Fiddlesticks",
  "title": "Effroi nocturne",
  "partype": "Mana",
  "range": 480,
  "blurb": "Quelque chose s'est éveillé à Runeterra. Quelque chose d'ancien. Quelque chose de terrible. L'horreur intemporelle connue sous le nom de Fiddlesticks arpente les frontières des civilisations mortelles, attirée dans les régions en proie à la paranoïa, où...",
  "passive": {
   "name": "Épouvantable épouvantail",
   "description": "La relique de Fiddlesticks est remplacée par des Effigies d'épouvantail.",
   "image": "FiddlesticksP.png"
  },
  "spells": [
   {
    "name": "Terreur",
    "description": "Si Fiddlesticks blesse un ennemi avec un sort en n'étant pas visible ou s'il cible un ennemi avec la propriété active de Terreur, il terrifie cet ennemi et le fait fuir aussi longtemps que dure l'effet.",
    "image": "FiddleSticksQ.png"
   },
   {
    "name": "Moisson fructueuse",
    "description": "Fiddlesticks draine l'essence vitale des ennemis proches, infligeant des dégâts d'exécution supplémentaires à la fin de l'effet.",
    "image": "FiddleSticksW.png"
   },
   {
    "name": "Fauchaison",
    "description": "Fiddlesticks donne un coup de faux dans une zone, ralentissant tous les ennemis touchés et réduisant au silence ceux touchés au centre de la zone.",
    "image": "FiddleSticksE.png"
   },
   {
    "name": "Rafale de corbeaux",
    "description": "Une nuée de corbeaux tourbillonne sauvagement autour de Fiddlesticks, infligeant des dégâts par seconde à toutes les unités ennemies dans la zone.",
    "image": "FiddleSticksR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Fiddlesticks spectral"
   },
   {
    "num": 2,
    "name": "Fiddlesticks Union Jack"
   },
   {
    "num": 3,
    "name": "Fiddlesticks le bandito"
   },
   {
    "num": 4,
    "name": "Fiddlesticks citrouille"
   },
   {
    "num": 5,
    "name": "Fiddlesticks pirate"
   },
   {
    "num": 6,
    "name": "Fiddlesticks clown maléfique"
   },
   {
    "num": 7,
    "name": "Fiddlesticks horreur sucrée"
   },
   {
    "num": 8,
    "name": "Fiddlesticks réanimé"
   },
   {
    "num": 9,
    "name": "Fiddlesticks prétorien"
   },
   {
    "num": 27,
    "name": "Fiddlesticks cauchemar des étoiles"
   },
   {
    "num": 37,
    "name": "Fiddlesticks lune de sang"
   },
   {
    "num": 46,
    "name": "Fiddlesticks flora fatalis"
   }
  ]
 },
 {
  "id": "Fiora",
  "name": "Fiora",
  "title": "Sublime bretteuse",
  "partype": "Mana",
  "range": 150,
  "blurb": "Fiora est la duelliste la plus redoutée de Valoran : elle est connue pour ses manières brusques et sa vivacité d'esprit autant que pour la rapidité de sa rapière d'acier bleu. Née au sein de la Maison Laurent du royaume de Demacia, Fiora a pris le...",
  "passive": {
   "name": "Danse de la duelliste",
   "description": "Fiora a révélé un des points faibles de ce champion. Si elle frappe ce point faible, elle récupère des PV et gagne de la vitesse de déplacement.",
   "image": "Fiora_P.png"
  },
  "spells": [
   {
    "name": "Fente",
    "description": "Fiora se fend dans une direction et frappe un ennemi proche, infligeant des dégâts physiques et appliquant ses effets à l'impact.",
    "image": "FioraQ.png"
   },
   {
    "name": "Riposte",
    "description": "Fiora pare tous les dégâts et toutes les entraves qui la ciblent pendant un court instant, après quoi elle donne un coup d'estoc dans une direction. Ce coup d'estoc ralentit le premier champion ennemi touché. Si Fiora a paré un effet immobilisant, elle étourdit le premier champion ennemi touché.",
    "image": "FioraW.png"
   },
   {
    "name": "Botte secrète",
    "description": "Fiora augmente sa vitesse d'attaque pour ses deux prochaines attaques. La première attaque ralentit la cible et la seconde inflige un coup critique.",
    "image": "FioraE.png"
   },
   {
    "name": "Défi suprême",
    "description": "Fiora révèle les quatre points faibles d'un champion ennemi et augmente sa vitesse de déplacement à proximité de ce champion. Si Fiora frappe les quatre points faibles ou si l'adversaire meurt après qu'elle en a frappé au moins un, Fiora et ses alliés dans la zone sont soignés pendant quelques secondes.",
    "image": "FioraR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Fiora garde royal"
   },
   {
    "num": 2,
    "name": "Fiora oiseau nocturne"
   },
   {
    "num": 3,
    "name": "Proviseur Fiora"
   },
   {
    "num": 4,
    "name": "PROJET : Fiora"
   },
   {
    "num": 5,
    "name": "Fiora starlette des plages"
   },
   {
    "num": 22,
    "name": "Fiora à l'épée ascendante"
   },
   {
    "num": 23,
    "name": "Fiora percecœur"
   },
   {
    "num": 31,
    "name": "iG Fiora"
   },
   {
    "num": 41,
    "name": "Fiora Pulsefire"
   },
   {
    "num": 50,
    "name": "Fiora bête lunaire"
   },
   {
    "num": 51,
    "name": "Fiora bête lunaire prestige"
   },
   {
    "num": 60,
    "name": "Fiora sorcière"
   },
   {
    "num": 69,
    "name": "Fiora de la cour féérique"
   },
   {
    "num": 80,
    "name": "Fiora dracomancienne"
   },
   {
    "num": 89,
    "name": "Fiora reine du combat"
   },
   {
    "num": 98,
    "name": "Fiora héroïne de guerre"
   }
  ]
 },
 {
  "id": "Fizz",
  "name": "Fizz",
  "title": "Filou des mers",
  "partype": "Mana",
  "range": 175,
  "blurb": "Fizz est un yordle amphibie qui vit dans les récifs qui entourent Bilgewater. Il essaie souvent de récupérer et de rendre les tributs que lancent dans l'océan les capitaines superstitieux, mais même le plus dessalé des marins n'est pas assez arrogant...",
  "passive": {
   "name": "Combattant agile",
   "description": "Fizz peut traverser les unités et profite d'un montant fixe de réduction des dégâts contre toutes les sources de dégâts.",
   "image": "Fizz_P.png"
  },
  "spells": [
   {
    "name": "Frappe de l'oursin",
    "description": "Fizz traverse sa cible, infligeant des dégâts magiques et des effets à l'impact.",
    "image": "FizzQ.png"
   },
   {
    "name": "Trident marin",
    "description": "Les attaques de Fizz font saigner ses ennemis, infligeant des dégâts magiques en plusieurs secondes. Fizz peut renforcer sa prochaine attaque pour infliger des dégâts supplémentaires, et renforcer ses attaques suivantes pour une courte durée.",
    "image": "FizzW.png"
   },
   {
    "name": "Joueur/Filou",
    "description": "Fizz saute et retombe avec grâce sur sa lance, devenant impossible à cibler. Depuis cette position, Fizz peut soit frapper le sol, soit sauter à nouveau avant de retomber.",
    "image": "FizzE.png"
   },
   {
    "name": "Pêche au gros",
    "description": "Fizz lance un poisson qui s'accroche à tout champion qui le touche, ralentissant la cible. Après un court instant, un requin surgit du sol, projetant la cible dans les airs et repoussant les ennemis proches. Tous les ennemis touchés subissent des dégâts magiques et sont ralentis.",
    "image": "FizzR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Fizz de l'Atlantide"
   },
   {
    "num": 2,
    "name": "Fizz de la toundra"
   },
   {
    "num": 3,
    "name": "Fizz pêcheur"
   },
   {
    "num": 4,
    "name": "Fizz du Néant"
   },
   {
    "num": 8,
    "name": "Fizz lapin"
   },
   {
    "num": 9,
    "name": "Super Fizz intergalactique"
   },
   {
    "num": 10,
    "name": "Fizz de la section Oméga"
   },
   {
    "num": 14,
    "name": "Fizz toutou"
   },
   {
    "num": 15,
    "name": "Fizz toutou prestige"
   },
   {
    "num": 16,
    "name": "Fizz diablotin"
   },
   {
    "num": 25,
    "name": "Fizz toutou prestige (2022)"
   },
   {
    "num": 26,
    "name": "Fizz astronaute"
   },
   {
    "num": 35,
    "name": "Fizz berger de la pluie"
   }
  ]
 },
 {
  "id": "Galio",
  "name": "Galio",
  "title": "Colosse",
  "partype": "Mana",
  "range": 150,
  "blurb": "Près de la cité étincelante de Demacia, le colosse de pierre Galio monte une garde attentive. Érigé comme un rempart contre les mages ennemis, il reste souvent immobile pendant des décennies, jusqu'à ce que l'apparition de puissants flux magiques le...",
  "passive": {
   "name": "Frappe colossale",
   "description": "Toutes les quelques secondes, la prochaine attaque de base de Galio inflige des dégâts magiques supplémentaires dans une zone.",
   "image": "Galio_Passive.png"
  },
  "spells": [
   {
    "name": "Vents de guerre",
    "description": "Galio tire deux rafales de vent qui convergent pour créer une grande tornade infligeant des dégâts sur la durée.",
    "image": "GalioQ.png"
   },
   {
    "name": "Bouclier de Durand",
    "description": "Galio canalise une posture défensive, ce qui ralentit ses déplacements. Au relâchement de la canalisation, Galio provoque et blesse les ennemis proches.",
    "image": "GalioW.png"
   },
   {
    "name": "Horion de la justice",
    "description": "Galio fait un pas en arrière et charge, projetant en l'air le premier champion ennemi qu'il touche.",
    "image": "GalioE.png"
   },
   {
    "name": "Entrée héroïque",
    "description": "Galio désigne la position d'un allié comme zone d'atterrissage, octroyant un bouclier anti-dégâts magiques à tous les alliés dans la zone. Après un délai, Galio s'abat sur cet emplacement, projetant en l'air les ennemis proches.",
    "image": "GalioR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Galio l'enchanteur"
   },
   {
    "num": 2,
    "name": "Galio Hextech"
   },
   {
    "num": 3,
    "name": "Galio commando"
   },
   {
    "num": 4,
    "name": "Galio cerbère"
   },
   {
    "num": 5,
    "name": "Galio séducteur"
   },
   {
    "num": 6,
    "name": "Poulio"
   },
   {
    "num": 13,
    "name": "Galio infernal"
   },
   {
    "num": 19,
    "name": "Galio gardien des dragons"
   },
   {
    "num": 28,
    "name": "Galio mythificateur"
   },
   {
    "num": 40,
    "name": "Galio Aegis Frame"
   },
   {
    "num": 47,
    "name": "T1 Galio"
   }
  ]
 },
 {
  "id": "Gangplank",
  "name": "Gangplank",
  "title": "Fléau des mers",
  "partype": "Mana",
  "range": 125,
  "blurb": "Aussi imprévisible que brutal, le roi des pillards déchu connu sous le nom de Gangplank est partout redouté. Il régnait autrefois sur la ville portuaire de Bilgewater et, bien que ce temps soit révolu, certains pensent que cela l'a rendu plus dangereux...",
  "passive": {
   "name": "Épreuve du feu",
   "description": "Toutes les quelques secondes, les attaques de base de Gangplank mettent le feu à sa cible.",
   "image": "Gangplank_Passive.png"
  },
  "spells": [
   {
    "name": "Pourparlers",
    "description": "Gangplank tire sur une cible. Il gagne des PO supplémentaires si le tir tue la cible.",
    "image": "GangplankQWrapper.png"
   },
   {
    "name": "Guérison du scorbut",
    "description": "Gangplank mange des agrumes pour dissiper les effets de contrôle de foule qui l'affectent et récupérer des PV.",
    "image": "GangplankW.png"
   },
   {
    "name": "Baril de poudre",
    "description": "Gangplank place un baril de poudre à l'endroit ciblé. S'il l'attaque, le baril explose, étendant les dégâts de l'attaque dans la zone et ralentissant les ennemis.",
    "image": "GangplankE.png"
   },
   {
    "name": "Tir de barrage",
    "description": "Gangplank demande à son navire de bombarder une zone, ralentissant et blessant les ennemis.",
    "image": "GangplankR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Gangplank lugubre"
   },
   {
    "num": 2,
    "name": "Gangplank minuteman"
   },
   {
    "num": 3,
    "name": "Gangplank matelot"
   },
   {
    "num": 4,
    "name": "Petit soldat Gangplank"
   },
   {
    "num": 5,
    "name": "Gangplank des forces spéciales"
   },
   {
    "num": 6,
    "name": "Gangplank sultan"
   },
   {
    "num": 7,
    "name": "Capitaine Gangplank"
   },
   {
    "num": 8,
    "name": "Gangplank nova d'effroi"
   },
   {
    "num": 14,
    "name": "Gangplage"
   },
   {
    "num": 21,
    "name": "FPX Gangplank"
   },
   {
    "num": 23,
    "name": "Gangplank le Traître"
   },
   {
    "num": 33,
    "name": "PROJET : Gangplank"
   }
  ]
 },
 {
  "id": "Garen",
  "name": "Garen",
  "title": "Force de Demacia",
  "partype": "Aucune",
  "range": 175,
  "blurb": "Garen est un guerrier fier et noble qui fait partie du Détachement hardi. Héritier des Crownguard, la famille chargée de défendre Demacia et ses idéaux, il est apprécié par ses compatriotes et respecté par ses ennemis. Équipé d'une armure résistante à...",
  "passive": {
   "name": "Persévérance",
   "description": "Si Garen n'a pas subi de dégâts ou de compétences ennemies récemment, il régénère un pourcentage de ses PV totaux chaque seconde.",
   "image": "Garen_Passive.png"
  },
  "spells": [
   {
    "name": "Coup décisif",
    "description": "Garen reçoit un bonus en vitesse de déplacement et purge tous les ralentissements qui l'affectent. Sa prochaine attaque frappe un point vital de son adversaire, infligeant des dégâts supplémentaires et le réduisant au silence.",
    "image": "GarenQ.png"
   },
   {
    "name": "Courage",
    "description": "Garen augmente passivement son armure et sa résistance magique quand il tue des ennemis. Il peut également activer cette compétence pour recevoir un bouclier et augmenter grandement sa Ténacité pendant un bref instant, avant de profiter d'un montant moindre de réduction des dégâts pendant une durée plus longue.",
    "image": "GarenW.png"
   },
   {
    "name": "Jugement",
    "description": "Garen donne des coups d'épée tourbillonnants, infligeant des dégâts physiques aux ennemis proches.",
    "image": "GarenE.png"
   },
   {
    "name": "Justice de Demacia",
    "description": "Garen en appelle à la puissance de Demacia pour tenter d'exécuter un champion ennemi.",
    "image": "GarenR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Garen sanguin"
   },
   {
    "num": 2,
    "name": "Garen soldat du désert"
   },
   {
    "num": 3,
    "name": "Garen commando"
   },
   {
    "num": 4,
    "name": "Garen chevalier d'effroi"
   },
   {
    "num": 5,
    "name": "Garen vagabond"
   },
   {
    "num": 6,
    "name": "Garen de la Légion d'acier"
   },
   {
    "num": 10,
    "name": "Garen amiral renégat"
   },
   {
    "num": 11,
    "name": "Garen du royaume en guerre"
   },
   {
    "num": 13,
    "name": "Dieu-roi Garen"
   },
   {
    "num": 14,
    "name": "Garen Demacia Vice"
   },
   {
    "num": 22,
    "name": "Garen du royaume des mechas"
   },
   {
    "num": 23,
    "name": "Garen du royaume des mechas prestige"
   },
   {
    "num": 24,
    "name": "Garen de l'Académie du combat"
   },
   {
    "num": 33,
    "name": "Garen mythificateur"
   },
   {
    "num": 44,
    "name": "Dieu-roi Garen détrôné"
   },
   {
    "num": 46,
    "name": "Garen Darkin"
   }
  ]
 },
 {
  "id": "Gnar",
  "name": "Gnar",
  "title": "Chaînon manquant",
  "partype": "Rage",
  "range": 175,
  "blurb": "Gnar est un yordle primitif dont les manières joyeuses peuvent soudain faire place à une colère irrationnelle. Il se transforme alors en une bête colossale portée à la destruction. Gelé dans de la glace pure pendant des millénaires, la curieuse créature...",
  "passive": {
   "name": "Rage génique",
   "description": "Gnar génère de la Rage quand il combat. Une fois sa jauge de Rage remplie, sa prochaine compétence le transforme en Méga Gnar, ce qui améliore ses défenses et lui octroie de nouvelles compétences.",
   "image": "Gnar_Passive.png"
  },
  "spells": [
   {
    "name": "Jet de boomerang/Jet de rocher",
    "description": "Gnar lance un boomerang qui blesse et ralentit les cibles touchées avant de retourner vers lui. S'il rattrape le boomerang, le délai de récupération est réduit. Méga Gnar lance un rocher qui s'arrête à la première unité touchée, blessant et ralentissant tous les ennemis proches. Gnar peut ensuite ramasser le rocher pour réduire le délai de récupération.",
    "image": "GnarQ.png"
   },
   {
    "name": "Agitation/Beigne",
    "description": "Gnar est agité à force d'attaquer et d'utiliser des compétences, ce qui lui permet d'infliger des dégâts supplémentaires et d'augmenter sa vitesse de déplacement. Méga Gnar est enragé : il se dresse sur ses pattes arrière et frappe devant lui, étourdissant les ennemis dans la zone.",
    "image": "GnarW.png"
   },
   {
    "name": "Rebond/Aplatissement",
    "description": "Gnar bondit dans la direction ciblée et rebondit sur la tête de toute unité sur laquelle il atterrit, ce qui lui permet d'aller plus loin. Méga Gnar est trop gros pour rebondir : il atterrit de façon fracassante et inflige des dégâts de zone.",
    "image": "GnarE.png"
   },
   {
    "name": "GNAR !",
    "description": "Méga Gnar projette tous les ennemis proches dans la direction ciblée, leur infligeant des dégâts et les ralentissant. Si un ennemi percute un mur, il est étourdi et il subit des dégâts supplémentaires.",
    "image": "GnarR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Dino Gnar"
   },
   {
    "num": 2,
    "name": "Gnar gentleman"
   },
   {
    "num": 3,
    "name": "Gnar des neiges"
   },
   {
    "num": 4,
    "name": "Gnar El León"
   },
   {
    "num": 13,
    "name": "Super Gnar intergalactique"
   },
   {
    "num": 14,
    "name": "SSG Gnar"
   },
   {
    "num": 15,
    "name": "Gnar astronaute"
   },
   {
    "num": 22,
    "name": "Gnar sylvestre"
   },
   {
    "num": 31,
    "name": "Gnar La Ilusión"
   },
   {
    "num": 41,
    "name": "T1 Gnar"
   }
  ]
 },
 {
  "id": "Gragas",
  "name": "Gragas",
  "title": "Agitateur",
  "partype": "Mana",
  "range": 125,
  "blurb": "Aussi imposant que jovial, Gragas est un brasseur à l'impressionnante carrure qui cherche toujours de nouveaux moyens de répandre la bonne humeur. Venu d'on ne sait où, il continue de chercher des ingrédients dans les terres vierges de Freljord pour...",
  "passive": {
   "name": "Tournée",
   "description": "Gragas récupère des PV quand il utilise une compétence.",
   "image": "GragasPassiveHeal.png"
  },
  "spells": [
   {
    "name": "Fût roulant",
    "description": "Gragas fait rouler son fût vers une zone ciblée ; le fût explose automatiquement au bout de 4 sec (vous pouvez activer l'explosion manuellement). La puissance de l'explosion augmente sur la durée. La vitesse de déplacement des ennemis touchés est réduite.",
    "image": "GragasQ.png"
   },
   {
    "name": "Rage d'ivrogne",
    "description": "Gragas boit pendant 1 sec. Il devient alors turbulent et querelleur, ce qui lui permet d'infliger des dégâts magiques à tous les ennemis proches avec sa prochaine attaque de base et de subir moins de dégâts.",
    "image": "GragasW.png"
   },
   {
    "name": "Coup de bidon",
    "description": "Gragas charge vers une zone ciblée et percute le premier ennemi rencontré, infligeant des dégâts à tous les ennemis proches et les étourdissant.",
    "image": "GragasE.png"
   },
   {
    "name": "Fût explosif",
    "description": "Gragas lance son fût, infligeant des dégâts et repoussant les ennemis touchés par l'explosion.",
    "image": "GragasR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Gragas plongeur"
   },
   {
    "num": 2,
    "name": "Gragas péon"
   },
   {
    "num": 3,
    "name": "Père Gragas"
   },
   {
    "num": 4,
    "name": "Gragas la classe"
   },
   {
    "num": 5,
    "name": "Gragas Vandale"
   },
   {
    "num": 6,
    "name": "Gragas Oktoberfest"
   },
   {
    "num": 7,
    "name": "Gragas superfan"
   },
   {
    "num": 8,
    "name": "Fnatic Gragas"
   },
   {
    "num": 9,
    "name": "Gragas brasseur solaire"
   },
   {
    "num": 10,
    "name": "Gragas arctique"
   },
   {
    "num": 11,
    "name": "Gragas purificateur"
   },
   {
    "num": 20,
    "name": "Gragas astro-groove"
   },
   {
    "num": 29,
    "name": "Gragas de l'Ouest"
   },
   {
    "num": 39,
    "name": "Gragas mélomane"
   }
  ]
 },
 {
  "id": "Graves",
  "name": "Graves",
  "title": "Hors-la-loi",
  "partype": "Mana",
  "range": 425,
  "blurb": "Malcolm Graves est un mercenaire, un parieur et un voleur recherché dans toutes les cités et tous les empires par lesquels il est passé. Malgré son tempérament explosif, il a un sens de l'honneur indéniable qu'il applique souvent avec son fusil à double...",
  "passive": {
   "name": "Nouvelle destinée",
   "description": "Le fusil de Graves dispose de propriétés uniques. Graves doit recharger quand il n'a plus de munitions. Chaque attaque tire 4 balles qui ne traversent pas les unités. Les unités touchées par plusieurs balles sont repoussées (sauf les champions).",
   "image": "GravesTrueGrit.png"
  },
  "spells": [
   {
    "name": "Terminus",
    "description": "Graves tire un projectile qui explose au bout de 1 sec, ou quand il entre en contact avec un obstacle.",
    "image": "GravesQLineSpell.png"
   },
   {
    "name": "Écran de fumée",
    "description": "Graves tire une grenade fumigène qui produit un nuage de fumée réduisant le champ de vision. Les ennemis touchés par l'impact initial subissent des dégâts magiques et sont brièvement ralentis.",
    "image": "GravesSmokeGrenade.png"
   },
   {
    "name": "Ruée vers l'or",
    "description": "Graves charge devant lui et profite d'un bonus en armure et en résistance magique pendant quelques secondes. Si Graves fonce vers un champion ennemi, il gagne deux effets Nerfs d'acier au lieu d'un. Lorsqu'il touche des ennemis avec ses attaques de base, le délai de récupération de cette compétence est réduit et le bonus est actualisé.",
    "image": "GravesMove.png"
   },
   {
    "name": "Dégâts collatéraux",
    "description": "Graves tire un obus explosif qui inflige de lourds dégâts au premier champion touché. Lorsque l'obus touche un champion ou arrive au bout de sa course, il explose et inflige des dégâts dans une zone en forme de cône.",
    "image": "GravesChargeShot.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Graves tueur à gages"
   },
   {
    "num": 2,
    "name": "Graves fugitif"
   },
   {
    "num": 3,
    "name": "Don Graves"
   },
   {
    "num": 4,
    "name": "Graves anti-émeutes"
   },
   {
    "num": 5,
    "name": "Graves pistolet à eau"
   },
   {
    "num": 6,
    "name": "Graves coupe-jarret"
   },
   {
    "num": 7,
    "name": "Graves des neiges"
   },
   {
    "num": 14,
    "name": "Graves héros de guerre"
   },
   {
    "num": 18,
    "name": "Graves prétorien"
   },
   {
    "num": 25,
    "name": "Professeur Graves de l'Académie"
   },
   {
    "num": 35,
    "name": "Graves Sentinelle"
   },
   {
    "num": 42,
    "name": "EDG Graves"
   },
   {
    "num": 45,
    "name": "Graves de porcelaine"
   }
  ]
 },
 {
  "id": "Gwen",
  "name": "Gwen",
  "title": "Couturière sacrée",
  "partype": "Mana",
  "range": 150,
  "blurb": "Ancienne poupée à qui la magie a conféré la vie, Gwen est armée des outils qui l'ont créée. Elle emporte à chaque pas l'amour de sa créatrice et ne tient jamais rien pour acquis. Elle commande à la Brume sacrée, une ancienne magie de protection qui a...",
  "passive": {
   "name": "Mille coupures",
   "description": "Les attaques de Gwen infligent des dégâts magiques supplémentaires selon les PV de la cible. Gwen récupère des PV équivalents à une partie des dégâts que cet effet inflige aux champions.",
   "image": "Gwen_Passive.png"
  },
  "spells": [
   {
    "name": "Tchac, tchac !",
    "description": "Gwen coupe jusqu'à 6 fois avec ses ciseaux, infligeant des dégâts magiques dans une zone conique. Gwen inflige des dégâts bruts aux unités au centre de la zone et applique sa compétence passive sur eux à chaque coup de ciseaux.",
    "image": "GwenQ.png"
   },
   {
    "name": "Brume sacrée",
    "description": "Gwen invoque une brume qui la protège des ennemis hors de la zone. Elle ne peut être ciblée que par les ennemis qui entrent dans la brume.",
    "image": "GwenW.png"
   },
   {
    "name": "Élan incisif",
    "description": "Gwen effectue une courte ruée, puis gagne de la vitesse d'attaque, de la portée d'attaque et des dégâts magiques à l'impact pendant quelques secondes. Si elle frappe un ennemi pendant cette durée, le délai de récupération de cette compétence est réduit.",
    "image": "GwenE.png"
   },
   {
    "name": "Piqûre",
    "description": "Gwen lance une aiguille qui ralentit les ennemis touchés, inflige des dégâts magiques et applique Mille coupures sur les champions touchés. Cette compétence peut être activée jusqu'à deux fois de plus. Chaque activation lance des aiguilles supplémentaires et inflige plus de dégâts.",
    "image": "GwenR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Gwen astro-groove"
   },
   {
    "num": 11,
    "name": "Gwen Café Chouchous"
   },
   {
    "num": 20,
    "name": "Gwen combattante spirituelle"
   },
   {
    "num": 30,
    "name": "Gwen reine du combat"
   },
   {
    "num": 39,
    "name": "Gwen bergère de la pluie"
   },
   {
    "num": 48,
    "name": "Gwen de la cour féérique"
   }
  ]
 },
 {
  "id": "Hecarim",
  "name": "Hecarim",
  "title": "Ombre de la guerre",
  "partype": "Mana",
  "range": 175,
  "blurb": "Fusion spectrale de l'homme et de la bête, Hecarim est condamné à pourchasser les âmes des vivants pour l'éternité. Lorsque les ombres ont envahi les Îles bénies, ce fier chevalier et sa horde de cavaliers ont été anéantis par les énergies destructrices...",
  "passive": {
   "name": "Galop",
   "description": "Les dégâts d'attaque d'Hecarim augmentent d'un montant égal à un pourcentage de sa vitesse de déplacement bonus.",
   "image": "Hecarim_Passive.png"
  },
  "spells": [
   {
    "name": "Carnage",
    "description": "Hecarim tranche les ennemis proches et leur inflige des dégâts physiques. Si Hecarim blesse au moins un ennemi, il augmente les dégâts et réduit le délai de récupération des Carnages suivants.",
    "image": "HecarimRapidSlash.png"
   },
   {
    "name": "Essence de la peur",
    "description": "Hecarim gagne de l'armure et de la résistance magique. Hecarim inflige des dégâts magiques aux ennemis proches. Il regagne un nombre de PV équivalent à un pourcentage de tous les dégâts subis par ces ennemis.",
    "image": "HecarimW.png"
   },
   {
    "name": "Charge dévastatrice",
    "description": "La vitesse de déplacement d'Hecarim augmente et il peut traverser les unités pendant un court instant. Sa prochaine attaque repousse la cible et inflige des dégâts physiques supplémentaires en fonction de la distance parcourue depuis l'activation de la compétence.",
    "image": "HecarimRamp.png"
   },
   {
    "name": "Légion des ombres",
    "description": "Hecarim invoque des cavaliers fantomatiques et charge devant lui, infligeant des dégâts magiques sur une ligne. À la fin de sa charge, Hecarim crée une onde de choc qui effraie les ennemis proches.",
    "image": "HecarimUlt.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Hecarim chevalier de sang"
   },
   {
    "num": 2,
    "name": "Hecarim faucheur"
   },
   {
    "num": 3,
    "name": "Hecarim sans tête"
   },
   {
    "num": 4,
    "name": "Hecarim arcade"
   },
   {
    "num": 5,
    "name": "Hecarim sylvestre"
   },
   {
    "num": 6,
    "name": "Hecarim brise-monde"
   },
   {
    "num": 7,
    "name": "Hecarim Lancier Zéro"
   },
   {
    "num": 8,
    "name": "Hecarim de l'Ouest"
   },
   {
    "num": 14,
    "name": "Hecarim cavalier cosmique"
   },
   {
    "num": 22,
    "name": "Hecarim des arcanes"
   },
   {
    "num": 31,
    "name": "Hecarim élu de l'hiver"
   },
   {
    "num": 41,
    "name": "Hecarim héraut de la nuit"
   }
  ]
 },
 {
  "id": "Heimerdinger",
  "name": "Heimerdinger",
  "title": "Inventeur réputé",
  "partype": "Mana",
  "range": 550,
  "blurb": "L'excentrique professeur Cecil B. Heimerdinger est considéré comme l'un des inventeurs les plus innovants qu'ait connus le monde. En tant que plus ancien membre actif du Conseil de Piltover, il a été témoin du meilleur comme du pire que le désir de...",
  "passive": {
   "name": "Affinité Hextech",
   "description": "Gagne de la vitesse de déplacement à proximité des tourelles alliées et des tourelles déployées par Heimerdinger.",
   "image": "Heimerdinger_Passive.png"
  },
  "spells": [
   {
    "name": "Tourelle H-28G Évolution",
    "description": "Heimerdinger déploie une tourelle équipée d'un laser secondaire perforant (elle inflige 50% de dégâts aux tourelles ennemies).",
    "image": "HeimerdingerQ.png"
   },
   {
    "name": "Micro-roquettes Hextech",
    "description": "Heimerdinger lance des roquettes à longue portée qui convergent vers son curseur.",
    "image": "HeimerdingerW.png"
   },
   {
    "name": "Grenade électro-tempête CH-2",
    "description": "Heimerdinger lance une grenade vers l'endroit ciblé, infligeant des dégâts aux unités ennemies. Cela étourdit aussi les unités touchées directement et ralentit les unités proches.",
    "image": "HeimerdingerE.png"
   },
   {
    "name": "AMÉLIORATION !",
    "description": "Heimerdinger invente une amélioration, ce qui permet à son prochain sort d'avoir des effets augmentés.",
    "image": "HeimerdingerR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Heimerdinger l'envahisseur"
   },
   {
    "num": 2,
    "name": "Heimerdinger explosif"
   },
   {
    "num": 3,
    "name": "Heimerdinger Jackys Piltover"
   },
   {
    "num": 4,
    "name": "Snowmerdinger"
   },
   {
    "num": 5,
    "name": "Heimerdinger Hazmat"
   },
   {
    "num": 6,
    "name": "Heimerdinger dragonnier"
   },
   {
    "num": 15,
    "name": "Heimerdinger du petit bain"
   },
   {
    "num": 24,
    "name": "Heimerdinger abeille"
   },
   {
    "num": 33,
    "name": "Heimerdinger professeur d'Arcane"
   }
  ]
 },
 {
  "id": "Hwei",
  "name": "Hwei",
  "title": "Visionnaire",
  "partype": "Mana",
  "range": 550,
  "blurb": "Hwei est un peintre dont les œuvres sont aussi flamboyantes que son humeur est morose. Il utilise son art pour faire face aux criminels d'Ionia et apporter du réconfort à leurs victimes. Sous sa mélancolie se débat un esprit déchiré et émotif, hanté à...",
  "passive": {
   "name": "Signature du Visionnaire",
   "description": "Hwei prépare les champions ennemis qu'il blesse à l'aide de ses compétences pour sa touche finale : sa signature. Toucher un ennemi avec une deuxième compétence blessante termine sa signature, qui apparaît sous l'ennemi. La signature explose après un court délai, infligeant des dégâts magiques à tous les ennemis à portée.",
   "image": "HweiPassive.png"
  },
  "spells": [
   {
    "name": "Sujet : Désastres",
    "description": "Hwei imagine une série de désastres, ce qui lui permet de peindre des coups dévastateurs. Désastres remplace les compétences de Hwei par des compétences blessantes : Feu dévastateur, Éclair enflammé et Champ de lave.",
    "image": "HweiQ.png"
   },
   {
    "name": "Sujet : Sérénités",
    "description": "Hwei imagine une série de sérénités, ce qui lui permet de peindre des paysages revigorants. Sérénités remplace les compétences de Hwei par des compétences utilitaires : Ruisseau, Étang et Nuit étoilée.",
    "image": "HweiW.png"
   },
   {
    "name": "Sujet : Tourments",
    "description": "Hwei imagine une série de tourments, ce qui lui permet de peindre des visages manipulateurs. Tourments remplace les compétences de Hwei par des contrôles de foule : Visage effroyable, Œil des abysses et Mâchoires chatoyantes.",
    "image": "HweiE.png"
   },
   {
    "name": "Vision de désespoir",
    "description": "Hwei peint une vision de pur désespoir. Le premier champion ennemi touché devient le centre d'une peinture grandissante, qui ralentit et blesse les ennemis proches. Cette vision explose lorsqu'elle atteint sa limite de taille, ou lorsque le champion affecté meurt.",
    "image": "HweiR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Hwei élu de l'hiver"
   },
   {
    "num": 11,
    "name": "Hwei fleur spirituelle"
   },
   {
    "num": 21,
    "name": "Hwei des rivages impies"
   }
  ]
 },
 {
  "id": "Illaoi",
  "name": "Illaoi",
  "title": "Prêtresse du kraken",
  "partype": "Mana",
  "range": 125,
  "blurb": "La stature colossale d'Illaoi n'a d'égale que sa foi implacable. Prophétesse du Grand Kraken, elle se sert d'une énorme idole dorée pour arracher les esprits de ses ennemis et faire voler en éclats leur perception de la réalité. Ceux qui défient...",
  "passive": {
   "name": "Prophétesse d'un dieu ancestral",
   "description": "Illaoi et les réceptacles qu'elle crée font apparaître des tentacules sur les éléments de décor infranchissables à proximité. Les tentacules frappent les esprits, les réceptacles et les victimes de l'Âpre leçon d'Illaoi. Les tentacules infligent des dégâts physiques aux ennemis touchés, et ils soignent Illaoi s'ils blessent un champion.",
   "image": "Illaoi_P.png"
  },
  "spells": [
   {
    "name": "Coup de tentacule",
    "description": "Augmente les dégâts infligés par les tentacules. À l'activation, Illaoi fait s'abattre un tentacule qui inflige des dégâts physiques.",
    "image": "IllaoiQ.png"
   },
   {
    "name": "Âpre leçon",
    "description": "Illaoi bondit sur sa cible, infligeant des dégâts physiques et poussant tous les tentacules proches à frapper la cible.",
    "image": "IllaoiW.png"
   },
   {
    "name": "Épreuve de l'esprit",
    "description": "Illaoi arrache l'esprit d'un ennemi et l'attire jusqu'à elle. L'esprit transmet un pourcentage des dégâts qu'il subit à la cible originale. S'il est détruit ou si la cible s'éloigne trop de son esprit, la cible devient un réceptacle et commence à faire apparaître des tentacules.",
    "image": "IllaoiE.png"
   },
   {
    "name": "Acte de foi",
    "description": "Illaoi écrase son idole au sol, infligeant des dégâts physiques aux ennemis proches. Un tentacule apparaît pour chaque champion ennemi touché.",
    "image": "IllaoiR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Illaoi messagère du Néant"
   },
   {
    "num": 2,
    "name": "Illaoi résistante"
   },
   {
    "num": 10,
    "name": "Illaoi invocatrice cosmique"
   },
   {
    "num": 18,
    "name": "Illaoi lune de neige"
   },
   {
    "num": 27,
    "name": "Illaoi ours de combat"
   },
   {
    "num": 37,
    "name": "Illaoi al dente"
   }
  ]
 },
 {
  "id": "Irelia",
  "name": "Irelia",
  "title": "Danseuse des lames",
  "partype": "Mana",
  "range": 200,
  "blurb": "Des nombreux héros qui naquirent de l'occupation noxienne, aucun n'est plus étonnant que la jeune Irelia de Navori. Formée aux danses ancestrales de sa province, elle adapta son art pour la guerre, se servant de ses mouvements gracieux et précis pour...",
  "passive": {
   "name": "Ferveur ionienne",
   "description": "Quand Irelia frappe des ennemis avec ses compétences, elle gagne un bonus de vitesse d'attaque cumulable. Au maximum d'effets cumulés, elle gagne aussi des dégâts à l'impact supplémentaires.",
   "image": "Irelia_Passive.png"
  },
  "spells": [
   {
    "name": "Rush fatal",
    "description": "Irelia fonce vers l'avant pour frapper sa cible tout en récupérant des PV. Si la cible était marquée ou si elle est tuée par Rush fatal, le délai de récupération de la compétence est annulé.",
    "image": "IreliaQ.png"
   },
   {
    "name": "Danse de défi",
    "description": "Irelia charge une attaque. Plus la charge dure longtemps, plus les dégâts augmentent. Irelia subit moins de dégâts physiques pendant la charge.",
    "image": "IreliaW.png"
   },
   {
    "name": "Duo parfait",
    "description": "Irelia envoie deux lames qui volent ensuite l'une vers l'autre. Les ennemis pris entre les lames sont blessés, étourdis et marqués.",
    "image": "IreliaE.png"
   },
   {
    "name": "Pointe de l'avant-garde",
    "description": "Irelia tire un grand nombre de lames qui se dispersent en touchant un champion ennemi. Les ennemis touchés par les lames sont blessés et marqués. Les lames forment ensuite un mur qui blesse et ralentit les ennemis qui le traversent.",
    "image": "IreliaR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Irelia assassin"
   },
   {
    "num": 2,
    "name": "Irelia aviatrice"
   },
   {
    "num": 3,
    "name": "Cyber Irelia"
   },
   {
    "num": 4,
    "name": "Irelia lame de glace"
   },
   {
    "num": 5,
    "name": "Irelia de l'Ordre du lotus"
   },
   {
    "num": 6,
    "name": "Irelia à l'épée divine"
   },
   {
    "num": 15,
    "name": "iG Irelia"
   },
   {
    "num": 16,
    "name": "PROJET : Irelia"
   },
   {
    "num": 17,
    "name": "PROJET : Irelia prestige"
   },
   {
    "num": 18,
    "name": "Irelia de l'Ouest"
   },
   {
    "num": 26,
    "name": "Irelia Sentinelle"
   },
   {
    "num": 36,
    "name": "PROJET : Irelia prestige (2022)"
   },
   {
    "num": 37,
    "name": "Irelia mythificatrice"
   },
   {
    "num": 45,
    "name": "Irelia de porcelaine"
   },
   {
    "num": 55,
    "name": "Irelia fleur spirituelle"
   },
   {
    "num": 63,
    "name": "Irelia gressins"
   }
  ]
 },
 {
  "id": "Ivern",
  "name": "Ivern",
  "title": "Aîné de la forêt",
  "partype": "Mana",
  "range": 475,
  "blurb": "Ivern Roncepied, que beaucoup connaissent sous le nom d'Aîné de la forêt, est un être étrange mi-homme mi-arbre, qui arpente les forêts de Runeterra en cultivant la vie partout où il va. Il connaît les secrets du monde naturel et entretient une profonde...",
  "passive": {
   "name": "Ami de la forêt",
   "description": "Ivern ne peut pas attaquer ou être attaqué par les monstres non épiques. Ivern peut créer des bosquets magiques qui se développent progressivement sur les camps de monstres. Quand le bosquet est pleinement développé, Ivern peut libérer les monstres pour recevoir des PO et de l'expérience.",
   "image": "IvernP.png"
  },
  "spells": [
   {
    "name": "Enracinement",
    "description": "Ivern projette une racine, infligeant des dégâts et immobilisant les cibles ennemies touchées. Les alliés d'Ivern peuvent foncer vers la cible immobilisée.",
    "image": "IvernQ.png"
   },
   {
    "name": "Main verte",
    "description": "Dans les hautes herbes, les attaques d'Ivern et de ses alliés proches infligent des dégâts magiques supplémentaires. Ivern peut activer cette compétence pour créer une parcelle d'herbes hautes.",
    "image": "IvernW.png"
   },
   {
    "name": "Graine à retardement",
    "description": "Ivern offre à un allié un bouclier qui explose après un court instant, ralentissant et blessant les ennemis. Le bouclier se réinitialise s'il ne touche aucun ennemi.",
    "image": "IvernE.png"
   },
   {
    "name": "Marguerite !",
    "description": "Ivern invoque son amie Marguerite, une sentinelle, pour qu'elle combatte à ses côtés. Relancez la compétence pour ordonner à Marguerite d'attaquer ou de se déplacer.",
    "image": "IvernR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Ivern roi des bonbons"
   },
   {
    "num": 2,
    "name": "Ivern roi du dunk"
   },
   {
    "num": 11,
    "name": "Ivern dieu ancien"
   },
   {
    "num": 20,
    "name": "Ivern astronaute"
   },
   {
    "num": 30,
    "name": "Ivern fleur spirituelle"
   },
   {
    "num": 31,
    "name": "Ivern berger de la pluie"
   }
  ]
 },
 {
  "id": "Janna",
  "name": "Janna",
  "title": "Avatar de l'air",
  "partype": "Mana",
  "range": 550,
  "blurb": "Armée de la puissance des grands vents de Runeterra, Janna est un mystérieux esprit élémentaire qui protège les parias de Zaun. Certains croient que la vie lui a été donnée par les suppliques des marins de Runeterra cherchant les bons vents des mers...",
  "passive": {
   "name": "Zéphyr",
   "description": "Les alliés de Janna gagnent de la vitesse de déplacement quand ils se dirigent vers elle. Les dégâts à l'impact de Janna et Alizé infligent des dégâts magiques supplémentaires équivalents à une partie de sa vitesse de déplacement bonus.",
   "image": "JannaP.png"
  },
  "spells": [
   {
    "name": "Vent hurlant",
    "description": "En modifiant localement la pression et la température, Janna peut créer une petite tornade qui croît en taille avec le temps. Elle peut activer une nouvelle fois le sort pour libérer la tornade. Elle fonce alors dans la direction de l'invocation, projetant en l'air les ennemis sur son passage et leur infligeant des dégâts.",
    "image": "HowlingGale.png"
   },
   {
    "name": "Alizé",
    "description": "Janna invoque un élémentaire d'air qui, passivement, augmente sa vitesse de déplacement et lui permet de traverser les unités. Elle peut aussi activer cette compétence pour infliger des dégâts et réduire la vitesse de déplacement d'un ennemi.",
    "image": "SowTheWind.png"
   },
   {
    "name": "Œil du cyclone",
    "description": "Janna invoque une tempête défensive qui protège un champion allié ou une tourelle alliée contre les dégâts et qui augmente ses dégâts d'attaque.",
    "image": "EyeOfTheStorm.png"
   },
   {
    "name": "Mousson",
    "description": "Janna s'entoure d'une puissante tempête magique, repoussant au loin les ennemis. Quand la tempête est terminée, les dernières brises soignent les alliés proches tant que la compétence est active.",
    "image": "ReapTheWhirlwind.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Janna des tempêtes"
   },
   {
    "num": 2,
    "name": "Janna Hextech"
   },
   {
    "num": 3,
    "name": "Janna reine de givre"
   },
   {
    "num": 4,
    "name": "Janna héroïne de guerre"
   },
   {
    "num": 5,
    "name": "Janna miss météo"
   },
   {
    "num": 6,
    "name": "Fnatic Janna"
   },
   {
    "num": 7,
    "name": "Janna gardienne des étoiles"
   },
   {
    "num": 8,
    "name": "Janna à l'épée sacrée"
   },
   {
    "num": 13,
    "name": "Janna sorcière"
   },
   {
    "num": 20,
    "name": "Janna gardienne des sables"
   },
   {
    "num": 27,
    "name": "Janna reine du combat"
   },
   {
    "num": 36,
    "name": "Janna rose de cristal"
   },
   {
    "num": 45,
    "name": "Janna cyber halo"
   },
   {
    "num": 46,
    "name": "Janna cyber halo prestige"
   },
   {
    "num": 56,
    "name": "Janna écailles célestes"
   },
   {
    "num": 66,
    "name": "Janna héraut de l'aube"
   },
   {
    "num": 67,
    "name": "Janna de l'assemblée"
   }
  ]
 },
 {
  "id": "JarvanIV",
  "name": "Jarvan IV",
  "title": "Exemple demacien",
  "partype": "Mana",
  "range": 175,
  "blurb": "Le prince Jarvan, héritier de la dynastie des Lightshield, doit un jour monter sur le trône de Demacia. Élevé de manière à incarner les plus hautes vertus de sa nation, il est contraint de trouver un équilibre entre les attentes placées en lui et son...",
  "passive": {
   "name": "Cadence martiale",
   "description": "La première attaque de base de Jarvan IV sur un ennemi inflige des dégâts physiques supplémentaires selon un pourcentage des PV actuels de la cible. Cet effet ne peut ensuite plus être infligé au même ennemi pendant quelques secondes.",
   "image": "JarvanIVP.png"
  },
  "spells": [
   {
    "name": "Frappe du dragon",
    "description": "Jarvan IV allonge sa lance, infligeant des dégâts physiques et réduisant l'armure des ennemis sur son chemin. En outre, cela peut ramener Jarvan à son Étendard demacien, projetant les ennemis dans les airs au passage.",
    "image": "JarvanIVDragonStrike.png"
   },
   {
    "name": "Égide dorée",
    "description": "Jarvan IV implore les anciens rois de Demacia de le protéger et de ralentir les ennemis proches.",
    "image": "JarvanIVGoldenAegis.png"
   },
   {
    "name": "Étendard demacien",
    "description": "Jarvan IV porte la fierté de Demacia, ce qui lui octroie passivement un bonus en vitesse d'attaque. Activer Étendard demacien permet à Jarvan IV de planter un drapeau demacien, infligeant des dégâts magiques à l'impact et augmentant la vitesse d'attaque des champions alliés proches.",
    "image": "JarvanIVDemacianStandard.png"
   },
   {
    "name": "Cataclysme",
    "description": "Jarvan IV bondit héroïquement sur une cible avec une telle force qu'il transforme la zone autour de lui en une arène. Les ennemis proches sont blessés lors de l'impact.",
    "image": "JarvanIVCataclysm.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Jarvan IV commando"
   },
   {
    "num": 2,
    "name": "Jarvan IV tueur de dragons"
   },
   {
    "num": 3,
    "name": "Jarvan IV ténébreux"
   },
   {
    "num": 4,
    "name": "Jarvan IV héros de guerre"
   },
   {
    "num": 5,
    "name": "Jarvan IV du royaume en guerre"
   },
   {
    "num": 6,
    "name": "Fnatic Jarvan IV"
   },
   {
    "num": 7,
    "name": "Jarvan IV du pulsar sombre"
   },
   {
    "num": 8,
    "name": "SSG Jarvan IV"
   },
   {
    "num": 9,
    "name": "Jarvan IV Hextech"
   },
   {
    "num": 11,
    "name": "Jarvan UV"
   },
   {
    "num": 21,
    "name": "Jarvan IV bête lunaire"
   },
   {
    "num": 30,
    "name": "Jarvan IV des Worlds 2021"
   },
   {
    "num": 35,
    "name": "Jarvan IV héraut de la nuit"
   },
   {
    "num": 44,
    "name": "Jarvan IV mythificateur"
   },
   {
    "num": 54,
    "name": "Jarvan IV Darkin prestige"
   }
  ]
 },
 {
  "id": "Jax",
  "name": "Jax",
  "title": "Maître d'armes",
  "partype": "Mana",
  "range": 125,
  "blurb": "Jax, dont nul ne peut égaler l'art du sarcasme et des armements inhabituels, est connu comme le dernier maître d'armes d'Icathia. Après la chute de sa terre natale, ravagée par le Néant qu'elle avait eu l'orgueil de déchaîner, Jax et ses compagnons...",
  "passive": {
   "name": "Acharnement",
   "description": "Les attaques de base successives de Jax augmentent continuellement sa vitesse d'attaque.",
   "image": "Armsmaster_MasterOfArms.png"
  },
  "spells": [
   {
    "name": "Frappe bondissante",
    "description": "Jax bondit sur une unité. S'il s'agit d'un ennemi, il le frappe avec son arme.",
    "image": "JaxQ.png"
   },
   {
    "name": "Élargissement",
    "description": "Jax charge son arme en énergie pour infliger des dégâts supplémentaires avec sa prochaine attaque.",
    "image": "JaxW.png"
   },
   {
    "name": "Contre-attaque",
    "description": "Jax est capable d'esquiver toutes les attaques pendant un bref instant puis d'étourdir tous les ennemis proches en contre-attaquant.",
    "image": "JaxE.png"
   },
   {
    "name": "Maître d'armes",
    "description": "Toutes les trois attaques consécutives, Jax inflige des dégâts magiques supplémentaires. De plus, Jax peut activer cette compétence pour infliger des dégâts autour de lui et renforcer sa détermination, ce qui augmente son armure et sa résistance magique pendant un court instant.",
    "image": "JaxR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Le Grand Jax"
   },
   {
    "num": 2,
    "name": "Jax le vandale"
   },
   {
    "num": 3,
    "name": "Jax le pêcheur"
   },
   {
    "num": 4,
    "name": "Jax PAX"
   },
   {
    "num": 5,
    "name": "Jaximus"
   },
   {
    "num": 6,
    "name": "Jax Shaolin"
   },
   {
    "num": 7,
    "name": "Jax Némésis"
   },
   {
    "num": 8,
    "name": "SKT T1 Jax"
   },
   {
    "num": 12,
    "name": "Jax purificateur"
   },
   {
    "num": 13,
    "name": "Jax au bâton divin"
   },
   {
    "num": 14,
    "name": "Jax du royaume des mechas"
   },
   {
    "num": 20,
    "name": "Jax conquérant"
   },
   {
    "num": 21,
    "name": "Jax conquérant prestige"
   },
   {
    "num": 22,
    "name": "Jax empyréen"
   },
   {
    "num": 32,
    "name": "Néo Jax PAX"
   },
   {
    "num": 33,
    "name": "PROJET : Jax"
   },
   {
    "num": 42,
    "name": "Jax chambre magmatique prestige"
   }
  ]
 },
 {
  "id": "Jayce",
  "name": "Jayce",
  "title": "Protecteur du futur",
  "partype": "Mana",
  "range": 125,
  "blurb": "Jayce Talis est un inventeur de génie qui, aux côtés de son ami Viktor, a fait les premières grandes découvertes dans le domaine de l'Hextech. Reconnu dans tout Piltover, il s'efforce d'être à la hauteur de sa réputation d'« Homme du progrès », mais les...",
  "passive": {
   "name": "Capaciteur Hextech",
   "description": "Quand Jayce change d'arme, il gagne un bonus en vitesse de déplacement pendant un court instant.",
   "image": "Jayce_Passive.png"
  },
  "spells": [
   {
    "name": "Direction le ciel ! / Orbe électrique",
    "description": "Marteau : bondit sur un ennemi, infligeant des dégâts physiques et ralentissant les ennemis. Canon : tire un orbe qui explose en touchant un ennemi ou en arrivant au bout de sa course, infligeant des dégâts physiques à tous les ennemis touchés.",
    "image": "JayceToTheSkies.png"
   },
   {
    "name": "Champ électrique / Hypercharge",
    "description": "Marteau - Passive : rend du mana à chaque attaque. Active : crée un champ d'électricité qui blesse les ennemis proches pendant plusieurs secondes. Canon : provoque une poussée d'énergie, augmentant la vitesse d'attaque au maximum pour plusieurs attaques.",
    "image": "JayceStaticField.png"
   },
   {
    "name": "Coup foudroyant / Portail d'accélération",
    "description": "Marteau : inflige des dégâts magiques à un ennemi et le repousse sur une courte distance. Canon : déploie un Portail d'accélération qui augmente la vitesse de déplacement de tous les champions alliés le traversant. Si Orbe électrique passe le portail, la vitesse, la portée et les dégâts du projectile augmentent.",
    "image": "JayceThunderingBlow.png"
   },
   {
    "name": "Canon Mercury / Marteau Mercury",
    "description": "Marteau : transforme le Marteau Mercury en Canon Mercury, offrant à Jayce de nouvelles compétences et augmentant sa portée. La première attaque avec le canon réduit l'armure et la résistance magique de l'ennemi. Canon : transforme le Canon Mercury en Marteau Mercury, offrant à Jayce de nouvelles compétences et augmentant ses résistances aux dégâts. La première attaque avec le marteau infligera des dégâts magiques supplémentaires.",
    "image": "JayceStanceHtG.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Full Metal Jayce"
   },
   {
    "num": 2,
    "name": "Jayce séducteur"
   },
   {
    "num": 3,
    "name": "Jayce déchu"
   },
   {
    "num": 4,
    "name": "Jayce marteau radieux"
   },
   {
    "num": 5,
    "name": "Jayce de l'Académie du combat"
   },
   {
    "num": 15,
    "name": "Jayce résistant"
   },
   {
    "num": 24,
    "name": "Jayce inventeur d'Arcane"
   },
   {
    "num": 25,
    "name": "Jayce des Jeux du zénith"
   },
   {
    "num": 34,
    "name": "T1 Jayce"
   },
   {
    "num": 35,
    "name": "Jayce survivant d'Arcane"
   },
   {
    "num": 36,
    "name": "T1 Jayce prestige"
   },
   {
    "num": 38,
    "name": "Jayce pétales de printemps"
   }
  ]
 },
 {
  "id": "Jhin",
  "name": "Jhin",
  "title": "Virtuose",
  "partype": "Mana",
  "range": 550,
  "blurb": "Jhin est un psychopathe méticuleux pour qui le meurtre est une forme d'art. Autrefois prisonnier de Ionia, mais libéré par des conspirateurs opérant au sein du conseil dirigeant du pays, ce tueur en série a désormais mis ses talents d'assassin au...",
  "passive": {
   "name": "Murmure",
   "description": "Le pistolet de Jhin, Murmure, est un instrument de précision capable d'infliger de lourds dégâts. Sa cadence de tir est fixe et il ne peut tirer que quatre balles avant de devoir être rechargé. Jhin insuffle à la dernière balle un soupçon de magie noire qui lui permet de toujours infliger un coup critique et des dégâts supplémentaires. Quand Murmure inflige un coup critique, Jhin reçoit un bonus en vitesse de déplacement.",
   "image": "Jhin_P.png"
  },
  "spells": [
   {
    "name": "Grenade dansante",
    "description": "Jhin lance une bombe magique sur un ennemi. Elle peut toucher jusqu'à quatre cibles et ses dégâts augmentent après chaque coup fatal.",
    "image": "JhinQ.png"
   },
   {
    "name": "Floraison mortelle",
    "description": "Jhin brandit sa canne et tire une unique balle à très longue portée. Elle transperce les sbires et les monstres, mais s'arrête au premier champion touché. Si la cible avait récemment été blessée par Jhin ou touchée par les alliés de Jhin ou un piège-lotus, elle est immobilisée.",
    "image": "JhinW.png"
   },
   {
    "name": "Public captif",
    "description": "Jhin pose un piège-lotus invisible qui fleurit quand un ennemi marche dessus. Il ralentit les ennemis proches avant de leur infliger des dégâts dans une explosion de pétales lacérants. Beauté dans la mort : quand Jhin tue un champion ennemi, un piège-lotus fleurit près de son cadavre.",
    "image": "JhinE.png"
   },
   {
    "name": "Rappel de rideau",
    "description": "Après une canalisation, Jhin transforme Murmure en méga-canon d'épaule. Il peut alors tirer 4 super balles à très longue portée qui transpercent les sbires et les monstres, mais s'arrêtent au premier champion touché. Murmure estropie les ennemis touchés, ce qui les ralentit et leur inflige des dégâts supplémentaires. Le 4e tir est parfaitement calibré et puissant, et il inflige toujours un coup critique.",
    "image": "JhinR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Jhin de l'Ouest"
   },
   {
    "num": 2,
    "name": "Jhin lune de sang"
   },
   {
    "num": 3,
    "name": "SKT T1 Jhin"
   },
   {
    "num": 4,
    "name": "PROJET : Jhin"
   },
   {
    "num": 5,
    "name": "Jhin démiurge cosmique"
   },
   {
    "num": 14,
    "name": "Jhin des rouleaux de Shan Hai"
   },
   {
    "num": 23,
    "name": "DWG Jhin"
   },
   {
    "num": 25,
    "name": "Jhin empyréen"
   },
   {
    "num": 36,
    "name": "Jhin combattant spirituel"
   },
   {
    "num": 37,
    "name": "Jhin démiurge sidéral"
   },
   {
    "num": 47,
    "name": "Jhin mythificateur"
   },
   {
    "num": 55,
    "name": "Jhin des arcanes"
   },
   {
    "num": 64,
    "name": "Jhin de l'Alliance brisée"
   }
  ]
 },
 {
  "id": "Jinx",
  "name": "Jinx",
  "title": "Gâchette folle",
  "partype": "Mana",
  "range": 525,
  "blurb": "Criminelle dérangée et impulsive de la basse-ville, Jinx est hantée par les conséquences de son passé. Mais cela ne l'empêche jamais d'apporter sa touche de chaos à Piltover comme à Zaun. Elle utilise son arsenal d'armes bricolées de façon dévastatrice...",
  "passive": {
   "name": "Enthousiasme !",
   "description": "Jinx reçoit un énorme bonus en vitesse de déplacement et en vitesse d'attaque quand elle participe à l'élimination/destruction d'un champion, d'un monstre épique de la jungle ou d'un bâtiment.",
   "image": "Jinx_Passive.png"
  },
  "spells": [
   {
    "name": "Flip flap !",
    "description": "Jinx modifie ses attaques de base en optant pour Bang-Bang, son minigun, ou Poiscaille, son lance-roquettes. Les attaques avec Bang-Bang augmentent la vitesse d'attaque, tandis que les attaques avec Poiscaille infligent des dégâts de zone et ont une plus grande portée, mais drainent du mana et sont plus lentes.",
    "image": "JinxQ.png"
   },
   {
    "name": "Zap !",
    "description": "Jinx utilise Zapper, son pistolet, pour tirer un rayon qui inflige des dégâts au premier ennemi touché, le ralentit et le révèle.",
    "image": "JinxW.png"
   },
   {
    "name": "Pyromâcheurs !",
    "description": "Jinx lance des grenades immobilisantes qui explosent au bout de 5 sec et mettent le feu aux ennemis. Les Pyromâcheurs mordent les champions ennemis qui leur marchent dessus, les immobilisant.",
    "image": "JinxE.png"
   },
   {
    "name": "Super roquette de la mort !",
    "description": "Jinx tire une super roquette qui traverse la carte et dont les dégâts augmentent pendant le trajet. La roquette explose au contact d'un champion ennemi, infligeant des dégâts à ce champion et aux ennemis proches en fonction de leurs PV manquants.",
    "image": "JinxR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Donna Jinx"
   },
   {
    "num": 2,
    "name": "Jinx pyrotechnicienne"
   },
   {
    "num": 3,
    "name": "Jinx tueuse de zombies"
   },
   {
    "num": 4,
    "name": "Jinx gardienne des étoiles"
   },
   {
    "num": 12,
    "name": "Jinx l'elfe arriviste"
   },
   {
    "num": 13,
    "name": "Jinx de l'Odyssée"
   },
   {
    "num": 20,
    "name": "PROJET : Jinx"
   },
   {
    "num": 29,
    "name": "Jinx cœur-de-cible"
   },
   {
    "num": 37,
    "name": "Jinx ennemie d'Arcane"
   },
   {
    "num": 38,
    "name": "Jinx chat de combat"
   },
   {
    "num": 40,
    "name": "Jinx chat de combat prestige"
   },
   {
    "num": 51,
    "name": "Jinx Café Chouchous"
   },
   {
    "num": 60,
    "name": "Jinx fracturée d'Arcane"
   },
   {
    "num": 62,
    "name": "T1 Jinx"
   },
   {
    "num": 65,
    "name": "Jinx du Chant de l'océan"
   }
  ]
 },
 {
  "id": "KSante",
  "name": "K'Santé",
  "title": "Fierté de Nazumah",
  "partype": "Mana",
  "range": 150,
  "blurb": "Rebelle et courageux, K'Santé combat les bêtes colossales et les Transfigurés impitoyables qui menacent son foyer convoité de Nazumah, une oasis lovée au cœur des sables de Shurima. Après s'être séparé de son ancien partenaire, K'Santé comprend que pour...",
  "passive": {
   "name": "Instinct intrépide",
   "description": "Les compétences de K'Santé marquent ses cibles pour que sa prochaine attaque leur inflige plus de dégâts. Dans sa forme Grand jeu, les attaques et les compétences de K'Santé infligent plus de dégâts.",
   "image": "Icons_KSante_P.png"
  },
  "spells": [
   {
    "name": "Coups de ntofo",
    "description": "K'Santé frappe le sol, blessant et ralentissant tous les ennemis sur une courte ligne. À l'impact, cela lui octroie un effet Coups de ntofo. À 2 effets cumulés, K'Santé lance une onde de choc qui attire les ennemis à lui. Dans sa forme Grand jeu, le délai de récupération est réduit.",
    "image": "KSanteQ.png"
   },
   {
    "name": "Pour Nazumah !",
    "description": "K'Santé charge son attaque, subissant moins de dégâts avant de se ruer en avant, ce qui repousse et étourdit les ennemis. En forme Grand jeu, K'Santé inflige des dégâts bonus et ne repousse ni n'étourdit plus.",
    "image": "KSanteW.png"
   },
   {
    "name": "Jeu de jambes",
    "description": "K'Santé se rue vers sa cible et gagne un bouclier. S'il cible un allié, la ruée de K'Santé a une plus grande portée et son allié gagne également un bouclier. Dans sa forme Grand jeu, le délai de récupération est réduit et la vitesse de la ruée est augmentée.",
    "image": "KSanteE.png"
   },
   {
    "name": "Grand jeu",
    "description": "K'Santé repousse un ennemi, le forçant à traverser tout mur sur sa trajectoire. Puis, K'Santé sort le Grand jeu et se rue sur l'ennemi, renforce ses dégâts et ses soins, et transforme ses compétences, au détriment de ses défenses.",
    "image": "KSanteR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "K'Santé empyréen"
   },
   {
    "num": 2,
    "name": "K'Santé empyréen prestige"
   },
   {
    "num": 8,
    "name": "HEARTSTEEL K'Santé"
   },
   {
    "num": 18,
    "name": "HEARTSTEEL Live My Life K'Santé"
   }
  ]
 },
 {
  "id": "Kaisa",
  "name": "Kai'Sa",
  "title": "Fille du Néant",
  "partype": "Mana",
  "range": 525,
  "blurb": "Capturée par le Néant alors qu'elle n'était qu'une enfant, Kai'Sa parvint à survivre par la simple force de sa détermination et de sa ténacité. Si ses expériences ont fait d'elle une chasseuse meurtrière, certains voient en elle l'avant-goût d'un avenir...",
  "passive": {
   "name": "Seconde peau",
   "description": "Les attaques de base de Kai'Sa appliquent des effets Plasma, infligeant de plus en plus de dégâts magiques supplémentaires. Les effets immobilisants des alliés appliquent aussi des effets Plasma. De plus, les objets achetés par Kai'Sa améliorent ses sorts de base en leur offrant des propriétés plus puissantes.",
   "image": "Kaisa_Passive.png"
  },
  "spells": [
   {
    "name": "Pluie d'Icathia",
    "description": "Kai'Sa tire une volée de projectiles qui traquent les cibles proches. Arme vivante : Pluie d'Icathia est améliorée pour tirer davantage de projectiles.",
    "image": "KaisaQ.png"
   },
   {
    "name": "Rayon du Néant",
    "description": "Kai'Sa tire un projectile à longue portée, marquant les ennemis avec sa compétence passive. Arme vivante : Rayon du Néant est amélioré pour appliquer davantage de marques passives et pour réduire son délai de récupération contre les champions.",
    "image": "KaisaW.png"
   },
   {
    "name": "Surpresseur",
    "description": "Kai'Sa augmente brièvement sa vitesse de déplacement, puis augmente sa vitesse d'attaque. Arme vivante : Surpresseur est amélioré pour octroyer une brève invisibilité.",
    "image": "KaisaE.png"
   },
   {
    "name": "Instinct meurtrier",
    "description": "Kai'Sa effectue une ruée jusqu'à un champion ennemi.",
    "image": "KaisaR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Kai'Sa ange exterminateur"
   },
   {
    "num": 14,
    "name": "K/DA Kai'Sa"
   },
   {
    "num": 15,
    "name": "K/DA Kai'Sa prestige"
   },
   {
    "num": 16,
    "name": "iG Kai'Sa"
   },
   {
    "num": 17,
    "name": "Kai'Sa arcade"
   },
   {
    "num": 26,
    "name": "K/DA ALL OUT Kai'Sa"
   },
   {
    "num": 27,
    "name": "K/DA ALL OUT Kai'Sa prestige"
   },
   {
    "num": 29,
    "name": "Kai'Sa dragon du lagon"
   },
   {
    "num": 39,
    "name": "K/DA Kai'Sa prestige (2022)"
   },
   {
    "num": 40,
    "name": "Kai'Sa gardienne des étoiles"
   },
   {
    "num": 48,
    "name": "Kai'Sa guerrière d'encre"
   },
   {
    "num": 59,
    "name": "Kai'Sa écailles célestes"
   },
   {
    "num": 69,
    "name": "Kai'Sa du pulsar sombre"
   },
   {
    "num": 70,
    "name": "Kai'Sa légende transcendée"
   },
   {
    "num": 71,
    "name": "Kai'Sa légende immortalisée"
   },
   {
    "num": 83,
    "name": "K/DA FIRESTARTER Kai'Sa"
   }
  ]
 },
 {
  "id": "Kalista",
  "name": "Kalista",
  "title": "Lance de la vengeance",
  "partype": "Mana",
  "range": 525,
  "blurb": "Spectre courroucé des Îles obscures, Kalista est l'esprit immortel de la vengeance, un cauchemar en armure que l'on invoque pour pourchasser les traîtres et les menteurs. Les victimes trahies peuvent réclamer vengeance, mais Kalista ne répond qu'à ceux...",
  "passive": {
   "name": "Maintien martial",
   "description": "Donnez un ordre de déplacement pendant l'animation de l'attaque de base ou de la Perforation de Kalista pour bondir sur une petite distance dans cette direction après avoir lancé l'attaque.",
   "image": "Kalista_Passive.png"
  },
  "spells": [
   {
    "name": "Perforation",
    "description": "Kalista projette une lance rapide qui traverse les ennemis ainsi tués.",
    "image": "KalistaMysticShot.png"
   },
   {
    "name": "Sentinelle",
    "description": "Inflige des dégâts supplémentaires quand Kalista et son pactisant frappent la même cible. Activez pour envoyer une âme patrouiller le long d'une route, révélant la zone devant elle.",
    "image": "KalistaW.png"
   },
   {
    "name": "Extirpation",
    "description": "Les attaques plantent des lances dans leurs cibles. Activez pour extirper les lances, ralentissant les ennemis et leur infligeant des dégâts augmentés.",
    "image": "KalistaExpungeWrapper.png"
   },
   {
    "name": "Appel du destin",
    "description": "Kalista téléporte le pactisant allié auprès d'elle. Le pactisant peut ensuite charger vers une position pour repousser tous les champions ennemis proches.",
    "image": "KalistaRx.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Kalista lune de sang"
   },
   {
    "num": 2,
    "name": "Kalista des Worlds 2015"
   },
   {
    "num": 3,
    "name": "SKT T1 Kalista"
   },
   {
    "num": 5,
    "name": "Kalista maraudeuse"
   },
   {
    "num": 14,
    "name": "Kalista de la cour féérique"
   },
   {
    "num": 24,
    "name": "Kalista héraut de l'aube"
   }
  ]
 },
 {
  "id": "Karma",
  "name": "Karma",
  "title": "Sagesse incarnée",
  "partype": "Mana",
  "range": 525,
  "blurb": "Aucun mortel n'incarne mieux que Karma les traditions spirituelles d'Ionia. Elle est l'hôte vivant d'une âme ancienne réincarnée à de multiples reprises. Elle contient tous les souvenirs accumulés au fil de ces vies et elle possède une puissance que peu...",
  "passive": {
   "name": "Concentration ardente",
   "description": "Les compétences de Karma qui infligent des dégâts réduisent le délai de récupération de Mantra.",
   "image": "Karma_Passive.png"
  },
  "spells": [
   {
    "name": "Flamme intérieure",
    "description": "Karma envoie une boule d'énergie spirituelle qui explose et inflige des dégâts au contact d'une unité ennemie. Bonus Mantra : en plus de l'explosion, Mantra augmente la puissance destructrice de Flamme intérieure, créant un cataclysme qui inflige des dégâts après un court délai.",
    "image": "KarmaQ.png"
   },
   {
    "name": "Volonté concentrée",
    "description": "Karma se lie à un ennemi, lui infligeant des dégâts et le révélant. Si le lien n'est pas brisé, l'ennemi sera immobilisé et subira de nouveau des dégâts. Bonus Mantra : Karma renforce le lien, ce qui la soigne et prolonge la durée de l'immobilisation.",
    "image": "KarmaSpiritBind.png"
   },
   {
    "name": "Exaltation",
    "description": "Karma invoque un bouclier qui absorbe les dégâts et qui augmente la vitesse de déplacement de l'allié protégé. Bonus Mantra : de l'énergie se diffuse depuis la cible, renforçant le bouclier initial et octroyant Exaltation aux champions alliés proches.",
    "image": "KarmaSolKimShield.png"
   },
   {
    "name": "Mantra",
    "description": "Karma renforce sa prochaine compétence pour qu'elle ait un effet supplémentaire. Mantra est disponible au niveau 1 sans nécessiter de point de compétence.",
    "image": "KarmaMantra.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Karma déesse du soleil"
   },
   {
    "num": 2,
    "name": "Karma sakura"
   },
   {
    "num": 3,
    "name": "Karma classique"
   },
   {
    "num": 4,
    "name": "Karma de l'Ordre du lotus"
   },
   {
    "num": 5,
    "name": "Karma purificatrice"
   },
   {
    "num": 6,
    "name": "Karma merveille hivernale"
   },
   {
    "num": 7,
    "name": "Karma conquérante"
   },
   {
    "num": 8,
    "name": "Karma du pulsar sombre"
   },
   {
    "num": 19,
    "name": "Karma héraut de l'aube"
   },
   {
    "num": 26,
    "name": "Karma de l'Odyssée"
   },
   {
    "num": 27,
    "name": "Karma déchue"
   },
   {
    "num": 44,
    "name": "Karma dragon de la tranquillité"
   },
   {
    "num": 54,
    "name": "Karma reine des fæs"
   },
   {
    "num": 61,
    "name": "Karma infernale"
   },
   {
    "num": 70,
    "name": "Karma fleur spirituelle"
   }
  ]
 },
 {
  "id": "Karthus",
  "name": "Karthus",
  "title": "Liche",
  "partype": "Mana",
  "range": 450,
  "blurb": "Héraut de l'oubli, Karthus est un esprit immortel dont les chants ensorcelants préludent à l'horreur de son apparition. Les vivants craignent l'existence éternelle des morts-vivants, mais Karthus n'y voit que beauté et pureté, une union parfaite de la...",
  "passive": {
   "name": "Déni de mort",
   "description": "Lorsqu'il meurt, Karthus prend une forme spirituelle qui lui permet de continuer à lancer des sorts.",
   "image": "Karthus_Passive.png"
  },
  "spells": [
   {
    "name": "Dévastation",
    "description": "Karthus crée une explosion à retardement, infligeant des dégâts aux ennemis proches. Les ennemis isolés subissent plus de dégâts.",
    "image": "KarthusLayWasteA1.png"
   },
   {
    "name": "Mur de douleur",
    "description": "Karthus crée un mur d'énergie. Les ennemis franchissant le mur voient leur vitesse de déplacement et leur résistance magique temporairement réduites.",
    "image": "KarthusWallOfPain.png"
   },
   {
    "name": "Souillure",
    "description": "Karthus vole passivement l'énergie de ses victimes, gagnant du mana à chaque élimination. Karthus peut aussi s'immerger dans les âmes de ses proies, infligeant des dégâts aux ennemis proches mais au prix d'une grande perte de mana.",
    "image": "KarthusDefile.png"
   },
   {
    "name": "Requiem",
    "description": "Après une canalisation de 3 secondes, Karthus inflige des dégâts à tous les champions ennemis.",
    "image": "KarthusFallenOne.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Karthus fantôme"
   },
   {
    "num": 2,
    "name": "Statue de Karthus"
   },
   {
    "num": 3,
    "name": "Karthus faucheur"
   },
   {
    "num": 4,
    "name": "Karthus Pentakill"
   },
   {
    "num": 5,
    "name": "Fnatic Karthus"
   },
   {
    "num": 9,
    "name": "Karthus fléau de la lumière"
   },
   {
    "num": 10,
    "name": "Karthus infernal"
   },
   {
    "num": 17,
    "name": "Karthus Pentakill III : Lost Chapter"
   },
   {
    "num": 26,
    "name": "Karthus sylvestre"
   },
   {
    "num": 35,
    "name": "Karthus des arcanes"
   }
  ]
 },
 {
  "id": "Kassadin",
  "name": "Kassadin",
  "title": "Chasseur du Néant",
  "partype": "Mana",
  "range": 150,
  "blurb": "Kassadin se fraye un chemin brûlant dans les lieux les plus sombres du monde ; il sait que ses jours sont comptés. Guide et aventurier shurimien accompli, il avait choisi de fonder une famille parmi les tribus pacifiques du sud, jusqu'au jour où son...",
  "passive": {
   "name": "Pierre du Néant",
   "description": "Kassadin subit moins de dégâts magiques et peut traverser les unités.",
   "image": "Kassadin_Passive.png"
  },
  "spells": [
   {
    "name": "Orbe du Néant",
    "description": "Kassadin tire un orbe d'énergie du Néant sur sa cible, infligeant des dégâts et interrompant les canalisations. Le surplus d'énergie lui confère un bouclier temporaire qui absorbe les dégâts magiques.",
    "image": "NullLance.png"
   },
   {
    "name": "Lame éthérée",
    "description": "Passive : les attaques de base de Kassadin infligent des dégâts magiques supplémentaires. Active : la prochaine attaque de base de Kassadin inflige d'importants dégâts magiques supplémentaires et lui rend du mana.",
    "image": "NetherBlade.png"
   },
   {
    "name": "Pulsation",
    "description": "Kassadin tire de l'énergie des sorts lancés près de lui. Après avoir tiré assez d'énergie, Kassadin peut utiliser Pulsation pour blesser et ralentir les ennemis dans une zone en forme de cône devant lui.",
    "image": "ForcePulse.png"
   },
   {
    "name": "Fissure",
    "description": "Kassadin se téléporte vers une destination proche, blessant les ennemis se trouvant à proximité. Chaque utilisation de Fissure dans une courte période augmente le coût en mana et les dégâts de la Fissure suivante.",
    "image": "RiftWalk.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Kassadin du Festival"
   },
   {
    "num": 2,
    "name": "Kassadin des profondeurs"
   },
   {
    "num": 3,
    "name": "Kassadin humain"
   },
   {
    "num": 4,
    "name": "Kassadin héraut"
   },
   {
    "num": 5,
    "name": "Kassadin faucheur cosmique"
   },
   {
    "num": 6,
    "name": "Comte Kassadin"
   },
   {
    "num": 14,
    "name": "Kassadin Hextech"
   },
   {
    "num": 15,
    "name": "Kassadin électrolame"
   },
   {
    "num": 24,
    "name": "Kassadin dracomancien"
   }
  ]
 },
 {
  "id": "Katarina",
  "name": "Katarina",
  "title": "Lame sinistre",
  "partype": "Aucune",
  "range": 125,
  "blurb": "Aussi prompte dans ses décisions qu'elle est meurtrière en combat, Katarina figure parmi les assassins les plus prestigieux de Noxus. Fille aînée du légendaire général Du Couteau, elle révéla bien vite ses talents en éliminant ses ennemis avec la plus...",
  "passive": {
   "name": "Voracité",
   "description": "Les délais de récupération des compétences de Katarina sont grandement réduits quand un champion qu'elle a blessé récemment meurt. Si Katarina ramasse une dague, elle s'en sert pour frapper tous les ennemis proches, infligeant des dégâts magiques.",
   "image": "Katarina_Passive.png"
  },
  "spells": [
   {
    "name": "Lame rebondissante",
    "description": "Katarina lance une dague sur une cible. La dague rebondit ensuite sur les ennemis proches avant de tomber au sol.",
    "image": "KatarinaQ.png"
   },
   {
    "name": "Préparation",
    "description": "Katarina augmente sa vitesse de déplacement et lance une dague dans les airs.",
    "image": "KatarinaW.png"
   },
   {
    "name": "Shunpo",
    "description": "Katarina se téléporte près de sa cible. S'il s'agit d'un ennemi, elle le frappe. Sinon, elle frappe l'ennemi le plus proche.",
    "image": "KatarinaEWrapper.png"
   },
   {
    "name": "Lotus mortel",
    "description": "Katarina tournoie et projette rapidement des couteaux sur les trois champions ennemis les plus proches, infligeant d'énormes dégâts sur la durée de la canalisation.",
    "image": "KatarinaR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Katarina mercenaire"
   },
   {
    "num": 2,
    "name": "Katarina carton rouge"
   },
   {
    "num": 3,
    "name": "Katarina de Bilgewater"
   },
   {
    "num": 4,
    "name": "Katarina mistigri"
   },
   {
    "num": 5,
    "name": "Katarina du Haut commandement"
   },
   {
    "num": 6,
    "name": "Katarina du désert"
   },
   {
    "num": 7,
    "name": "Katarina sucre d'orge"
   },
   {
    "num": 8,
    "name": "Katarina du royaume en guerre"
   },
   {
    "num": 9,
    "name": "PROJET : Katarina"
   },
   {
    "num": 10,
    "name": "Katarina thanatophore"
   },
   {
    "num": 12,
    "name": "Katarina de l'Académie du combat"
   },
   {
    "num": 21,
    "name": "Katarina lune de sang"
   },
   {
    "num": 29,
    "name": "Katarina reine du combat"
   },
   {
    "num": 37,
    "name": "Katarina de l'Ouest"
   },
   {
    "num": 47,
    "name": "Katarina de la cour féérique"
   },
   {
    "num": 48,
    "name": "Katarina de la cour féérique prestige"
   },
   {
    "num": 59,
    "name": "Katarina de la Chasse éternelle"
   },
   {
    "num": 60,
    "name": "Katarina bal masqué de la Rose noire prestige"
   },
   {
    "num": 70,
    "name": "Katarina pétales de printemps"
   }
  ]
 },
 {
  "id": "Kayle",
  "name": "Kayle",
  "title": "Vertueuse",
  "partype": "Mana",
  "range": 175,
  "blurb": "Née d'une Manifestation targonienne au plus fort des Guerres runiques, Kayle honore l'héritage de sa mère en combattant pour la justice, portée par des ailes de feu divin. Elle et sa sœur jumelle Morgana ont longtemps été les protectrices de Demacia...",
  "passive": {
   "name": "Ascension divine",
   "description": "Les attaques de Kayle sont renforcées par les cieux au fur et à mesure qu'elle gagne des niveaux et dépense des points de compétence. Ses ailes s'enflamment tandis qu'elle gagne progressivement de la vitesse d'attaque, de la vitesse de déplacement, de la portée d'attaque et des vagues de feu sur ses attaques.",
   "image": "Kayle_P.png"
  },
  "spells": [
   {
    "name": "Incandescence",
    "description": "Kayle fait apparaître un portail pour tirer une épée céleste qui traverse les ennemis touchés, les ralentissant, les blessant et réduisant leurs résistances.",
    "image": "KayleQ.png"
   },
   {
    "name": "Bénédiction céleste",
    "description": "Kayle se soigne et soigne l'allié le plus proche, et tous les deux reçoivent un bonus en vitesse de déplacement.",
    "image": "KayleW.png"
   },
   {
    "name": "Lame de feu stellaire",
    "description": "Passive : l'épée céleste de Kayle, Vertu, inflige des dégâts magiques supplémentaires aux ennemis qu'elle attaque. Active : la prochaine attaque de Kayle déchaîne le feu céleste sur sa cible, infligeant des dégâts supplémentaires en fonction des PV manquants de la cible.",
    "image": "KayleE.png"
   },
   {
    "name": "Jugement divin",
    "description": "Kayle rend un allié invulnérable et fait appel aux anciennes Manifestations de la Justice pour faire tomber une pluie d'épées purificatrices autour de sa cible.",
    "image": "KayleR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Kayle d'argent"
   },
   {
    "num": 2,
    "name": "Kayle viridienne"
   },
   {
    "num": 3,
    "name": "Kayle transcendée"
   },
   {
    "num": 4,
    "name": "Kayle spadassin"
   },
   {
    "num": 5,
    "name": "Kayle jugement"
   },
   {
    "num": 6,
    "name": "Kayle aux ailes éthérées"
   },
   {
    "num": 7,
    "name": "Kayle anti-émeutes"
   },
   {
    "num": 8,
    "name": "Kayle inquisitrice aveugle"
   },
   {
    "num": 9,
    "name": "Kayle Pentakill"
   },
   {
    "num": 15,
    "name": "Kayle psychoguerrière"
   },
   {
    "num": 24,
    "name": "Kayle tueuse de dragons"
   },
   {
    "num": 33,
    "name": "Kayle Pentakill III : Lost Chapter"
   },
   {
    "num": 42,
    "name": "Kayle Dévoreuse de soleil"
   },
   {
    "num": 57,
    "name": "Kayle du Voyage immortel"
   },
   {
    "num": 66,
    "name": "Kayle empyréenne"
   },
   {
    "num": 67,
    "name": "Kayle empyréenne prestige"
   },
   {
    "num": 78,
    "name": "Kayle fleur spirituelle"
   },
   {
    "num": 88,
    "name": "Kayle fondatrice d'argent Classic"
   }
  ]
 },
 {
  "id": "Kayn",
  "name": "Kayn",
  "title": "Faucheur de l'ombre",
  "partype": "Mana",
  "range": 175,
  "blurb": "Expert inégalé dans la pratique de la magie des ombres, Shieda Kayn combat pour accomplir sa véritable destinée : mener un jour l'Ordre de l'ombre vers une ère nouvelle où Ionia régnera en maître. Il manie Rhaast, une arme darkin douée de raison, sans...",
  "passive": {
   "name": "Faux des Darkin",
   "description": "Kayn manie une arme antique et combat Rhaast, le Darkin qu'elle renferme, pour en prendre le contrôle. Soit le Darkin triomphera, soit Kayn maîtrisera Rhaast et deviendra l'Assassin de l'ombre. Darkin : soin équivalent à un pourcentage des dégâts de compétence infligés aux champions. Assassin de l'ombre : inflige des dégâts supplémentaires pendant les premières secondes d'un combat contre des champions ennemis.",
   "image": "Kayn_Passive_Primary.png"
  },
  "spells": [
   {
    "name": "Moisson cruelle",
    "description": "Kayn se rue vers l'avant puis frappe. La ruée et l'attaque infligent toutes deux des dégâts.",
    "image": "KaynQ.png"
   },
   {
    "name": "Entaille sombre",
    "description": "Kayn blesse et ralentit les cibles sur une ligne.",
    "image": "KaynW.png"
   },
   {
    "name": "Passe-muraille",
    "description": "Kayn peut traverser le terrain.",
    "image": "KaynE.png"
   },
   {
    "name": "Intrusion obscure",
    "description": "Kayn se cache dans le corps d'un ennemi, infligeant d'énormes dégâts quand il ressort.",
    "image": "KaynR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Kayn chasseur d'âmes"
   },
   {
    "num": 2,
    "name": "Kayn de l'Odyssée"
   },
   {
    "num": 8,
    "name": "Kayn héraut de la nuit"
   },
   {
    "num": 9,
    "name": "Kayn héraut de la nuit prestige"
   },
   {
    "num": 15,
    "name": "Kayn lune de neige"
   },
   {
    "num": 20,
    "name": "HEARTSTEEL Kayn"
   },
   {
    "num": 26,
    "name": "Kayn de l'Académie du combat"
   },
   {
    "num": 32,
    "name": "HEARTSTEEL Live My Life Kayn"
   }
  ]
 },
 {
  "id": "Kennen",
  "name": "Kennen",
  "title": "Cœur de la tempête",
  "partype": "Énergie",
  "range": 550,
  "blurb": "Vif comme l'éclair, Kennen est plus que le simple protecteur de l'équilibre ionien, c'est aussi le seul yordle membre du Kinkou. En dépit de son allure de boule de poils, il est prêt à affronter n'importe quelle menace dans un tourbillon de shurikens et...",
  "passive": {
   "name": "Marque de tempête",
   "description": "Kennen étourdit les ennemis qu'il touche 3 fois avec ses compétences.",
   "image": "Kennen_Passive.png"
  },
  "spells": [
   {
    "name": "Shuriken foudroyant",
    "description": "Kennen lance un shuriken rapide dans une direction, infligeant des dégâts et ajoutant une Marque de tempête à tout adversaire touché.",
    "image": "KennenShurikenHurlMissile1.png"
   },
   {
    "name": "Surtension",
    "description": "Kennen inflige, de façon passive, des dégâts supplémentaires et ajoute une Marque de tempête à sa cible toutes les quelques attaques. Il peut activer cette compétence pour infliger des dégâts et ajouter une autre Marque de tempête aux cibles déjà marquées.",
    "image": "KennenBringTheLight.png"
   },
   {
    "name": "Rush foudroyant",
    "description": "Kennen se transforme en boule d'électricité et peut traverser les unités et leur appliquer une Marque de tempête. En prenant cette forme, Kennen augmente sa vitesse de déplacement. En quittant cette forme, il augmente sa vitesse d'attaque.",
    "image": "KennenLightningRush.png"
   },
   {
    "name": "Maelström",
    "description": "Kennen invoque une tempête qui frappe les champions ennemis proches et leur inflige des dégâts magiques.",
    "image": "KennenShurikenStorm.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Kennen funeste"
   },
   {
    "num": 2,
    "name": "Kennen des marais"
   },
   {
    "num": 3,
    "name": "Kennen karatéka"
   },
   {
    "num": 4,
    "name": "Docteur Kennen"
   },
   {
    "num": 5,
    "name": "Kennen arctique"
   },
   {
    "num": 6,
    "name": "Kennen lune de sang"
   },
   {
    "num": 7,
    "name": "Super Kennen"
   },
   {
    "num": 8,
    "name": "Kennen infernal"
   },
   {
    "num": 23,
    "name": "DWG Kennen"
   },
   {
    "num": 25,
    "name": "Kennen astronaute"
   }
  ]
 },
 {
  "id": "Khazix",
  "name": "Kha'Zix",
  "title": "Faucheur du Néant",
  "partype": "Mana",
  "range": 125,
  "blurb": "Le Néant grandit et le Néant s'adapte : parmi ses nombreuses engeances, nul n'incarne mieux cette vérité que Kha'Zix. Ce monstre est né pour survivre et pour tuer les plus forts. Quand il ne parvient pas à ses fins, il évolue et se crée de nouveaux...",
  "passive": {
   "name": "Menace invisible",
   "description": "Les ennemis proches qui sont isolés sont marqués. Les compétences de Kha'Zix profitent d'interactions avec les cibles isolées. Lorsque Kha'Zix n'est pas visible par l'équipe ennemie, il gagne Menace invisible, qui permet à sa prochaine attaque de base contre un champion ennemi d'infliger des dégâts magiques supplémentaires et de le ralentir pendant quelques secondes.",
   "image": "Khazix_P.png"
  },
  "spells": [
   {
    "name": "Goût de la peur",
    "description": "Kha'Zix inflige des dégâts physiques à sa cible. Les dégâts sont augmentés contre les cibles isolées. S'il choisit l'évolution Griffes de faucheur, Goût de la peur a un délai de récupération réduit s'il est utilisé contre une cible isolée. Kha'Zix augmente aussi la portée de ses attaques de base et de Goût de la peur.",
    "image": "KhazixQ.png"
   },
   {
    "name": "Pique du Néant",
    "description": "Kha'Zix projette des piques qui infligent des dégâts physiques aux ennemis touchés. Kha'Zix est soigné s'il se trouve dans le rayon de l'explosion. S'il choisit l'évolution Batterie de piques, 3 piques sont projetées dans une zone conique, les ennemis touchés sont ralentis et les champions ennemis touchés sont révélés pendant 2 sec. Les cibles isolées sont ralenties davantage.",
    "image": "KhazixW.png"
   },
   {
    "name": "Bond",
    "description": "Kha'Zix bondit sur une zone, infligeant des dégâts physiques aux ennemis autour de son point de chute. S'il choisit les Ailes évolutives, la portée de Bond augmente et le délai de récupération est annulé quand il tue un champion ou réussit une assistance.",
    "image": "KhazixE.png"
   },
   {
    "name": "Assaut du Néant",
    "description": "Chaque rang permet à Kha'Zix de faire évoluer l'une de ses compétences, ce qui lui confère un effet supplémentaire unique. Quand Assaut du Néant est activé, Kha'Zix devient invisible, ce qui déclenche Menace invisible et augmente sa vitesse de déplacement. S'il choisit l'évolution Occultation adaptative, Assaut du Néant augmente la durée de son invisibilité et peut être utilisé une fois de plus.",
    "image": "KhazixR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Mecha Kha'Zix"
   },
   {
    "num": 2,
    "name": "Kha'Zix gardien des sables"
   },
   {
    "num": 3,
    "name": "Kha'Zix du lotus mortel"
   },
   {
    "num": 4,
    "name": "Kha'Zix du pulsar sombre"
   },
   {
    "num": 11,
    "name": "Kha'Zix des Worlds 2018"
   },
   {
    "num": 60,
    "name": "Kha'Zix de l'Odyssée"
   },
   {
    "num": 69,
    "name": "Kha'Zix gardien lunaire"
   },
   {
    "num": 79,
    "name": "Kha'Zix Crystalis Indomitus"
   }
  ]
 },
 {
  "id": "Kindred",
  "name": "Kindred",
  "title": "Chasseurs éternels",
  "partype": "Mana",
  "range": 500,
  "blurb": "Kindred représente les essences jumelles de la mort, distinctes mais indissociables. La flèche d'Agneau offre une fin rapide à ceux qui acceptent leur destin. Loup pourchasse ceux qui fuient leur dernier soupir et leur arrache brutalement la vie à coups...",
  "passive": {
   "name": "Marque de Kindred",
   "description": "Kindred peut marquer des cibles à chasser. Chaque chasse fructueuse renforce définitivement les compétences de base de Kindred. Toutes les 4 chasses menées à bien, la portée des attaques de base de Kindred augmente également.",
   "image": "Kindred_Passive.png"
  },
  "spells": [
   {
    "name": "Danse des flèches",
    "description": "Kindred fait une cabriole et tire sur un maximum de trois cibles proches.",
    "image": "KindredQ.png"
   },
   {
    "name": "Frénésie de Loup",
    "description": "Loup enrage et attaque les ennemis proches de lui. Agneau cumule passivement des effets en se déplaçant et en attaquant. Au maximum d'effets cumulés, la prochaine attaque d'Agneau lui rend des PV.",
    "image": "KindredW.png"
   },
   {
    "name": "Terreur mortelle",
    "description": "Agneau effectue un tir précis, ralentissant la cible. Si Agneau attaque la cible deux fois de plus, sa troisième attaque envoie Loup sur la cible pour lui infliger d'énormes dégâts.",
    "image": "KindredEWrapper.png"
   },
   {
    "name": "Repos d'Agneau",
    "description": "Agneau offre à toutes les créatures vivantes dans une zone un refuge contre la mort. Jusqu'à la fin de l'effet, personne ne peut y mourir. Les unités sont ensuite soignées.",
    "image": "KindredR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Kindred feu des ombres"
   },
   {
    "num": 2,
    "name": "Super Kindred intergalactique"
   },
   {
    "num": 3,
    "name": "Kindred fleur spirituelle"
   },
   {
    "num": 12,
    "name": "Kindred de porcelaine"
   },
   {
    "num": 22,
    "name": "Kindred Toutou et Matou"
   },
   {
    "num": 23,
    "name": "DRX Kindred"
   },
   {
    "num": 33,
    "name": "Kindred de porcelaine prestige"
   },
   {
    "num": 34,
    "name": "Kindred de la Chasse éternelle"
   },
   {
    "num": 45,
    "name": "Kindred du Pandémonium"
   }
  ]
 },
 {
  "id": "Kled",
  "name": "Kled",
  "title": "Cavalier colérique",
  "partype": "Courage",
  "range": 125,
  "blurb": "Guerrier aussi intrépide que grincheux, Kled est la plus pure incarnation de la fureur de Noxus. C'est un symbole que les soldats de l'empire adorent, dont les officiers se méfient et que la noblesse déteste. Beaucoup affirment que Kled a participé à...",
  "passive": {
   "name": "Skaarl, le Lézard froussard",
   "description": "Kled chevauche sa fidèle monture, Skaarl, qui subit les dégâts à sa place. Quand les PV de Skaarl tombent à zéro, Kled est désarçonné. Sans monture, les compétences de Kled changent et il inflige moins de dégâts aux champions. Kled peut restaurer le courage de Skaarl en combattant des ennemis. Quand le courage atteint son maximum, Kled se remet en selle avec une partie des PV de Skaarl.",
   "image": "Kled_P.png"
  },
  "spells": [
   {
    "name": "Piège à ours en laisse",
    "description": "Kled lance un piège à ours qui inflige des dégâts et s'accroche à un champion ennemi. Si la cible reste accrochée pendant un court instant, elle subit des dégâts physiques supplémentaires et est tirée vers Kled. Si Kled est désarçonné, la compétence devient Pistolet de poche, un tir à distance qui projette Kled en arrière et restaure du courage.",
    "image": "KledQ.png"
   },
   {
    "name": "Penchant pour la violence",
    "description": "Kled augmente grandement sa vitesse d'attaque le temps de quatre attaques. La quatrième attaque inflige plus de dégâts.",
    "image": "KledW.png"
   },
   {
    "name": "Joute",
    "description": "Kled fonce dans une direction, infligeant des dégâts physiques et bénéficiant d'un bref bonus en vitesse de déplacement. Kled peut réactiver cette compétence pour foncer en sens inverse à travers sa cible initiale, infligeant les mêmes dégâts.",
    "image": "KledE.png"
   },
   {
    "name": "Chaaaaaaaargez !!!",
    "description": "Kled et Skaarl chargent vers la zone ciblée en s'entourant d'un bouclier et en laissant derrière eux une traînée qui augmente la vitesse des alliés. Skaarl fonce sur le premier champion ennemi qu'il rencontre.",
    "image": "KledR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Sir Kled"
   },
   {
    "num": 2,
    "name": "Comte Kledula"
   },
   {
    "num": 9,
    "name": "Kled maraudeur"
   },
   {
    "num": 18,
    "name": "Kled Croquette"
   }
  ]
 },
 {
  "id": "KogMaw",
  "name": "Kog'Maw",
  "title": "Gueule des abysses",
  "partype": "Mana",
  "range": 500,
  "blurb": "Émanant d'une brèche ouverte vers le Néant, c'est dans les ruines hantées d'Icathia que Kog'Maw, la putride créature à la gueule béante, et son insatiable curiosité firent leur apparition. Cette étrange bête du Néant doit mâchouiller tout ce qui se...",
  "passive": {
   "name": "Surprise d'Icathia",
   "description": "4 sec après sa mort, Kog'Maw explose, infligeant des dégâts bruts aux ennemis proches.",
   "image": "KogMaw_IcathianSurprise.png"
  },
  "spells": [
   {
    "name": "Bave caustique",
    "description": "Kog'Maw lance un projectile corrosif qui inflige des dégâts magiques et ronge l'armure et la résistance magique de la cible pendant un court instant. Kog'Maw gagne aussi de la vitesse d'attaque.",
    "image": "KogMawQ.png"
   },
   {
    "name": "Barrage bio-arcanique",
    "description": "Kog'Maw dispose d'une portée d'attaque augmentée et ses attaques infligent des dégâts magiques %i:OnHit% à l'impact équivalents à un pourcentage des PV max de la cible.",
    "image": "KogMawBioArcaneBarrage.png"
   },
   {
    "name": "Limon du Néant",
    "description": "Kog'Maw projette un limon particulier qui blesse tous les ennemis touchés. Le limon laisse derrière lui une traînée qui ralentit les ennemis le traversant.",
    "image": "KogMawVoidOoze.png"
   },
   {
    "name": "Artillerie vivante",
    "description": "Kog'Maw tire un projectile d'artillerie à longue portée, infligeant des dégâts magiques (grandement augmentés contre les ennemis à qui il reste peu de PV) et révélant les cibles non-camouflées. Utiliser plusieurs fois Artillerie vivante en peu de temps augmente progressivement le coût en mana des tirs supplémentaires.",
    "image": "KogMawLivingArtillery.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Kog'Maw chenille"
   },
   {
    "num": 2,
    "name": "Kog'Maw de Sonora"
   },
   {
    "num": 3,
    "name": "Kog'Maw monarque"
   },
   {
    "num": 4,
    "name": "Kog'Maw le renne"
   },
   {
    "num": 5,
    "name": "Kog'Maw lion chinois"
   },
   {
    "num": 6,
    "name": "Kog'Maw des abysses"
   },
   {
    "num": 7,
    "name": "Kog'Maw jurassique"
   },
   {
    "num": 8,
    "name": "Proto Kog'Maw"
   },
   {
    "num": 9,
    "name": "Dogue'Maw"
   },
   {
    "num": 10,
    "name": "Kog'Maw Hextech"
   },
   {
    "num": 19,
    "name": "Kog'Maw arcaniste"
   },
   {
    "num": 28,
    "name": "Kog'Maw abeille"
   },
   {
    "num": 37,
    "name": "Zap'Maw"
   },
   {
    "num": 46,
    "name": "Kog'Maw des rouleaux de Shan Hai"
   },
   {
    "num": 55,
    "name": "Kog'Maw héros de guerre"
   },
   {
    "num": 65,
    "name": "Kog'Maw baron Classic prestige"
   }
  ]
 },
 {
  "id": "Leblanc",
  "name": "LeBlanc",
  "title": "Manipulatrice",
  "partype": "Mana",
  "range": 525,
  "blurb": "Mystérieuse, même aux yeux des autres membres de la Rose noire, LeBlanc n'est que l'un des nombreux noms de la femme pâle qui manipule le destin de Noxus depuis ses premiers jours. Utilisant sa magie pour se cloner, elle peut être partout, devant tout...",
  "passive": {
   "name": "Image miroir",
   "description": "Quand LeBlanc tombe à moins de 40% de ses PV max, elle devient invisible pendant 1 sec et crée une Image miroir qui n'inflige aucun dégât et dure jusqu'à 8 sec.",
   "image": "LeblancP.png"
  },
  "spells": [
   {
    "name": "Sceau de malveillance",
    "description": "LeBlanc lance un sceau qui inflige des dégâts et qui marque la cible pendant 3.5 sec. Blesser la cible marquée avec une compétence fait exploser le sceau, infligeant des dégâts supplémentaires. Si le sceau ou son explosion tue la cible, LeBlanc récupère le coût en mana et réduit le délai de récupération restant de cette compétence.",
    "image": "LeblancQ.png"
   },
   {
    "name": "Distorsion",
    "description": "LeBlanc fonce jusqu'à l'endroit visé, infligeant des dégâts aux ennemis proches de son point d'arrivée. Dans les 4 sec qui suivent, LeBlanc peut réactiver Distorsion pour retourner à son point de départ.",
    "image": "LeblancW.png"
   },
   {
    "name": "Chaînes éthérées",
    "description": "LeBlanc lance une chaîne qui s'attache au premier ennemi touché. Si la cible reste enchaînée pendant 1.5 sec, LeBlanc l'immobilise et lui inflige des dégâts supplémentaires.",
    "image": "LeblancE.png"
   },
   {
    "name": "Imitation",
    "description": "LeBlanc imite l'une de ses compétences de base.",
    "image": "LeblancR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "LeBlanc cruelle"
   },
   {
    "num": 2,
    "name": "LeBlanc prestigieuse"
   },
   {
    "num": 3,
    "name": "LeBlanc du gui"
   },
   {
    "num": 4,
    "name": "LeBlanc corvus"
   },
   {
    "num": 5,
    "name": "LeBlanc sylvestre"
   },
   {
    "num": 12,
    "name": "Programme LeBlanc"
   },
   {
    "num": 19,
    "name": "iG LeBlanc"
   },
   {
    "num": 20,
    "name": "LeBlanc de l'assemblée"
   },
   {
    "num": 29,
    "name": "LeBlanc des Worlds 2020"
   },
   {
    "num": 33,
    "name": "LeBlanc de l'assemblée prestige"
   },
   {
    "num": 35,
    "name": "LeBlanc séductrice"
   },
   {
    "num": 45,
    "name": "LeBlanc sorcière"
   },
   {
    "num": 55,
    "name": "LeBlanc légende transcendée"
   },
   {
    "num": 59,
    "name": "LeBlanc des rivages impies prestige"
   }
  ]
 },
 {
  "id": "LeeSin",
  "name": "Lee Sin",
  "title": "Moine aveugle",
  "partype": "Énergie",
  "range": 125,
  "blurb": "Maître des antiques arts martiaux d'Ionia, Lee Sin est un combattant dévoué à de nobles principes qui canalise l'esprit du dragon pour affronter tous les défis. Bien qu'il ait perdu la vue il y a bien des années, le moine-guerrier a dédié sa vie à la...",
  "passive": {
   "name": "Rafale",
   "description": "Après avoir utilisé une compétence, Lee Sin voit sa vitesse d'attaque augmenter pour ses 2 prochaines attaques de base. Ces attaques accélérées lui rendent de l'énergie.",
   "image": "LeeSinPassive.png"
  },
  "spells": [
   {
    "name": "Onde sonore/Coup résonant",
    "description": "Onde sonore : Lee Sin émet une onde sonore pour localiser ses ennemis, infligeant des dégâts physiques au premier ennemi touché. Si Onde sonore touche un ennemi, Lee Sin peut lancer Coup résonant dans les 3 sec qui suivent. Coup résonant : Lee Sin fonce vers l'ennemi touché par Onde sonore, infligeant des dégâts physiques en fonction des PV manquants de l'ennemi.",
    "image": "LeeSinQOne.png"
   },
   {
    "name": "Rempart/Force d'âme",
    "description": "Rempart : Lee Sin fonce vers un allié, se protégeant contre les dégâts. Si l'allié est un champion, il est également protégé. Après avoir lancé Rempart, Lee Sin peut lancer Force d'âme. Force d'âme : l'entraînement intense de Lee Sin lui permet de décupler ses forces pendant un combat. Lee Sin gagne de l'omnivampirisme.",
    "image": "LeeSinWOne.png"
   },
   {
    "name": "Trombe/Fracture",
    "description": "Trombe : Lee Sin frappe le sol, envoyant une onde de choc qui inflige des dégâts magiques et révèle les unités ennemies touchées. Si Trombe touche un ennemi, Lee Sin peut lancer Fracture. Fracture : Lee Sin estropie les ennemis proches blessés par Trombe, réduisant leur vitesse de déplacement. La vitesse de déplacement revient peu à peu à la normale pendant la durée de la compétence.",
    "image": "LeeSinEOne.png"
   },
   {
    "name": "Rage du dragon",
    "description": "Lee Sin donne un puissant coup de pied qui projette sa cible en arrière, infligeant des dégâts physiques à la cible et à tous les ennemis qu'elle percute. Les ennemis ainsi percutés sont également projetés en l'air un court instant. Cette technique lui a été enseignée par Jesse Perring, mais Lee Sin ne sait pas encore éjecter les joueurs de la carte.",
    "image": "LeeSinR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Lee Sin classique"
   },
   {
    "num": 2,
    "name": "Lee Sin acolyte"
   },
   {
    "num": 3,
    "name": "Lee Sin poing du dragon"
   },
   {
    "num": 4,
    "name": "Lee Sin muay thaï"
   },
   {
    "num": 5,
    "name": "Lee piSin"
   },
   {
    "num": 6,
    "name": "SKT T1 Lee Sin"
   },
   {
    "num": 10,
    "name": "Lee Sin pugiliste"
   },
   {
    "num": 11,
    "name": "Lee Sin poing divin"
   },
   {
    "num": 12,
    "name": "Lee Sin meneur de jeu"
   },
   {
    "num": 27,
    "name": "Lee Sin héraut de la nuit"
   },
   {
    "num": 28,
    "name": "Lee Sin héraut de la nuit prestige"
   },
   {
    "num": 29,
    "name": "FPX Lee Sin"
   },
   {
    "num": 31,
    "name": "Lee Sin dragon des tempêtes"
   },
   {
    "num": 39,
    "name": "Lee Sin héraut de la nuit prestige (2022)"
   },
   {
    "num": 41,
    "name": "Lee Sin des Jeux du zénith"
   },
   {
    "num": 51,
    "name": "Lee Sin écailles célestes"
   },
   {
    "num": 52,
    "name": "Lee Sin écailles célestes divines"
   },
   {
    "num": 68,
    "name": "T1 Lee Sin"
   },
   {
    "num": 72,
    "name": "Lee Sin guerrier d'encre"
   }
  ]
 },
 {
  "id": "Leona",
  "name": "Leona",
  "title": "Aube radieuse",
  "partype": "Mana",
  "range": 125,
  "blurb": "Imprégnée de l'énergie du soleil, Leona est une guerrière sainte des Solaris qui défend le Mont Targon ; elle combat avec sa Lame du zénith et son Bouclier de l'aube. Sa peau brûle d'éclats ardents et ses yeux crépitent au rythme de la Manifestation...",
  "passive": {
   "name": "Rayon de soleil",
   "description": "Les sorts marquent les ennemis d'un Rayon de soleil pendant 1.5 sec. Si des champions alliés blessent ces ennemis, ils dissipent Rayon de soleil et infligent des dégâts magiques supplémentaires.",
   "image": "LeonaSunlight.png"
  },
  "spells": [
   {
    "name": "Bouclier de l'aube",
    "description": "Leona utilise son bouclier pour sa prochaine attaque de base, infligeant des dégâts magiques supplémentaires et étourdissant la cible.",
    "image": "LeonaShieldOfDaybreak.png"
   },
   {
    "name": "Éclipse",
    "description": "Leona lève son bouclier et profite d'une amélioration de son armure et de sa résistance magique ainsi que d'une réduction des dégâts. Lorsque l'effet prend fin pour la première fois, s'il y a des ennemis proches, elle leur inflige des dégâts magiques et l'effet de protection est prolongé.",
    "image": "LeonaSolarBarrier.png"
   },
   {
    "name": "Lame du zénith",
    "description": "Leona projette une image solaire de son épée, infligeant des dégâts magiques à tous les ennemis sur une ligne. Lorsque l'image se dissipe, le dernier champion ennemi touché est brièvement immobilisé et Leona fonce vers lui.",
    "image": "LeonaZenithBlade.png"
   },
   {
    "name": "Éruption solaire",
    "description": "Leona invoque un rayon d'énergie solaire qui inflige des dégâts à tous les ennemis dans une zone. Les ennemis au centre de la zone sont étourdis et ceux qui sont en bordure sont ralentis.",
    "image": "LeonaSolarFlare.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Leona valkyrie"
   },
   {
    "num": 2,
    "name": "Leona protectrice"
   },
   {
    "num": 3,
    "name": "Leona de l'Iron Solari"
   },
   {
    "num": 4,
    "name": "Leona bain de soleil"
   },
   {
    "num": 8,
    "name": "PROJET : Leona"
   },
   {
    "num": 9,
    "name": "Leona reine du grill"
   },
   {
    "num": 10,
    "name": "Leona de l'éclipse solaire"
   },
   {
    "num": 11,
    "name": "Leona de l'éclipse lunaire"
   },
   {
    "num": 12,
    "name": "Leona du royaume des mechas"
   },
   {
    "num": 21,
    "name": "Leona de l'Académie du combat"
   },
   {
    "num": 22,
    "name": "DWG Leona"
   },
   {
    "num": 23,
    "name": "Leona de l'Académie du combat prestige"
   },
   {
    "num": 33,
    "name": "Leona séductrice"
   },
   {
    "num": 34,
    "name": "Leona de l'Ouest"
   },
   {
    "num": 50,
    "name": "Leona Crystalis"
   },
   {
    "num": 52,
    "name": "Leona lion de combat"
   },
   {
    "num": 53,
    "name": "Leona lion de combat prestige"
   },
   {
    "num": 64,
    "name": "Leona manifestation éternelle"
   }
  ]
 },
 {
  "id": "Lillia",
  "name": "Lillia",
  "title": "Fleur timide",
  "partype": "Mana",
  "range": 325,
  "blurb": "Profondément timide, Lillia, le faon féérique, parcourt nerveusement les forêts d'Ionia. Échappant toujours au regard des mortels dont la nature a longtemps captivé et intimidé la jeune créature, Lillia espère découvrir la raison pour laquelle les rêves...",
  "passive": {
   "name": "Bâton chargé de rêves",
   "description": "Toucher un champion ou un monstre avec une compétence lui inflige des dégâts supplémentaires sur la durée équivalents à un pourcentage de ses PV max.",
   "image": "Lillia_Icon_Passive.png"
  },
  "spells": [
   {
    "name": "Frappe fleurie",
    "description": "Passivement, Lillia gagne des bonus cumulables en vitesse de déplacement quand elle touche des ennemis avec ses compétences. Elle peut activer cette compétence pour infliger des dégâts magiques aux ennemis proches, ainsi que des dégâts bruts supplémentaires en bordure de la zone.",
    "image": "LilliaQ.png"
   },
   {
    "name": "Attention, désolée !",
    "description": "Lillia lance une attaque dans une zone proche, infligeant d'importants dégâts au centre de la zone.",
    "image": "LilliaW.png"
   },
   {
    "name": "Graine tournoyante",
    "description": "Lillia lance une graine qui blesse et ralentit ceux qu'elle touche. Si la graine ne touche rien, elle continue de rouler jusqu'à toucher un mur ou une cible.",
    "image": "LilliaE.png"
   },
   {
    "name": "Douce berceuse",
    "description": "Lillia provoque un effet de somnolence chez tous les ennemis affectés par Poussière de rêve, qui finissent par s'endormir. Ces ennemis subiront des dégâts supplémentaires s'ils sont réveillés de force.",
    "image": "LilliaR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Lillia fleur spirituelle"
   },
   {
    "num": 10,
    "name": "Lillia héraut de la nuit"
   },
   {
    "num": 19,
    "name": "Lillia des rouleaux de Shan Hai"
   },
   {
    "num": 28,
    "name": "Lillia de la cour féérique"
   },
   {
    "num": 37,
    "name": "Lillia joueuse de bowling"
   },
   {
    "num": 46,
    "name": "Lillia pétales de printemps"
   }
  ]
 },
 {
  "id": "Lissandra",
  "name": "Lissandra",
  "title": "Sorcière de glace",
  "partype": "Mana",
  "range": 550,
  "blurb": "La magie de Lissandra est capable de manipuler la pure puissance de la glace en quelque chose d'à la fois obscur et terrible. Avec la force de sa glace noire, elle fait bien plus que glacer... elle empale et écrase ceux qui osent s'opposer à elle. Les...",
  "passive": {
   "name": "Emprise de la Sublimée",
   "description": "Lorsqu'un champion ennemi meurt à proximité de Lissandra, il se transforme en Serviteur de glace. Les Serviteurs de glace ralentissent les ennemis proches et, après un délai, le froid les fait exploser, infligeant des dégâts magiques aux cibles proches.",
   "image": "Lissandra_Passive.png"
  },
  "spells": [
   {
    "name": "Éclat de glace",
    "description": "Projette une lance de glace qui se brise au contact du premier ennemi touché, lui infligeant des dégâts magiques et réduisant sa vitesse de déplacement. Des éclats traversent la cible, infligeant les mêmes dégâts aux autres ennemis touchés.",
    "image": "LissandraQ.png"
   },
   {
    "name": "Cercle de givre",
    "description": "Congèle les ennemis proches, leur infligeant des dégâts magiques et les immobilisant.",
    "image": "LissandraW.png"
   },
   {
    "name": "Chemin glacial",
    "description": "Lissandra lance une griffe de glace qui inflige des dégâts magiques. Si vous réactivez la compétence, Lissandra est transportée à l'endroit où se situe sa griffe.",
    "image": "LissandraE.png"
   },
   {
    "name": "Tombeau polaire",
    "description": "Si le sort est lancé sur un champion ennemi, la cible est congelée, ce qui l'étourdit. Si le sort est lancé sur Lissandra, elle s'immobilise dans la glace, ce qui la soigne en plus de la rendre impossible à cibler et insensible aux dégâts. De la glace obscure émane de la cible, infligeant des dégâts magiques aux ennemis et réduisant leur vitesse de déplacement.",
    "image": "LissandraR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Lissandra hémolithe"
   },
   {
    "num": 2,
    "name": "Lissandra reine des lames"
   },
   {
    "num": 3,
    "name": "Programme Lissandra"
   },
   {
    "num": 4,
    "name": "Lissandra de l'assemblée"
   },
   {
    "num": 12,
    "name": "Lissandra démiurge cosmique"
   },
   {
    "num": 23,
    "name": "Lissandra de porcelaine"
   },
   {
    "num": 33,
    "name": "Lissandra de porcelaine prestige"
   },
   {
    "num": 34,
    "name": "Lissandra astro-groove"
   },
   {
    "num": 43,
    "name": "Lissandra flora fatalis"
   }
  ]
 },
 {
  "id": "Locke",
  "name": "Locke",
  "title": "Exorciste cendré",
  "partype": "Mana",
  "range": 125,
  "blurb": "Exorciste maniant les clous et versé dans les rites interdits, Corvin Locke est le descendant d'occultistes demaciens. Né dans le mensonge et l'hypocrisie, il a compris très tôt que les démons ne sont pas la cause de la noirceur de l'humanité, mais sa...",
  "passive": {
   "name": "Pieu argenté",
   "description": "Les attaques de Locke infligent des dégâts magiques bonus à l'impact, augmentés en fonction des PV manquants de l'ennemi.",
   "image": "Locke_Passive.png"
  },
  "spells": [
   {
    "name": "Clous rituels",
    "description": "Locke lance des clous spirituels vers l'avant, infligeant des dégâts et marquant les ennemis touchés. Locke peut consommer ces marques pour infliger des dégâts bonus avec ses attaques.",
    "image": "LockeQ.png"
   },
   {
    "name": "Brûlure d'âme",
    "description": "Locke embrase son âme. Il gagne en vitesse d'attaque et en vitesse de déplacement, mais s'inflige des dégâts. À la fin de la durée, Locke se soigne d'une portion des dégâts subis pendant l'effet.",
    "image": "LockeW.png"
   },
   {
    "name": "Traque cendrée",
    "description": "Locke se téléporte à un emplacement avant d'effectuer une ruée pour attaquer sa prochaine cible, infligeant des dégâts aux ennemis traversés.",
    "image": "LockeE.png"
   },
   {
    "name": "Purgatoire",
    "description": "Locke lance un artefact qui inflige des dégâts et peut exécuter les ennemis touchés. Locke gagne de la puissance supplémentaire en scellant des champions ennemis.",
    "image": "LockeR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Locke de l'Ouest"
   }
  ]
 },
 {
  "id": "Lucian",
  "name": "Lucian",
  "title": "Purificateur",
  "partype": "Mana",
  "range": 500,
  "blurb": "Lucian, Sentinelle de la lumière, est un funeste chasseur de spectres. Les pourchassant sans relâche, il les abat de ses pistolets jumeaux. Lorsque sa femme fut tuée par le spectre Thresh, Lucian fit tout pour se venger. Aujourd'hui, Senna est revenue à...",
  "passive": {
   "name": "Pistolero",
   "description": "Quand Lucian utilise une compétence, sa prochaine attaque devient un double-tir. Quand Lucian est soigné par un allié, quand il reçoit un bouclier de la part d'un allié ou quand un champion ennemi proche est immobilisé, ses 2 prochaines attaques de base infligeront des dégâts magiques supplémentaires.",
   "image": "Lucian_Passive.png"
  },
  "spells": [
   {
    "name": "Lumière perforante",
    "description": "Lucian tire un rayon lumineux qui transperce une cible.",
    "image": "LucianQ.png"
   },
   {
    "name": "Flamboiement",
    "description": "Lucian tire un projectile qui provoque une explosion en forme d'étoile, marquant et révélant brièvement les ennemis. Lucian augmente sa vitesse de déplacement quand il attaque les ennemis marqués.",
    "image": "LucianW.png"
   },
   {
    "name": "Poursuite inlassable",
    "description": "Lucian fonce sur une courte distance. Pistolero réduit le délai de récupération de Poursuite inlassable.",
    "image": "LucianE.png"
   },
   {
    "name": "Déluge de balles",
    "description": "Lucian tire un déluge de balles avec ses armes.",
    "image": "LucianR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Lucian tueur à gages"
   },
   {
    "num": 2,
    "name": "Lucian buteur"
   },
   {
    "num": 6,
    "name": "PROJET : Lucian"
   },
   {
    "num": 7,
    "name": "Lucian cœur-de-cible"
   },
   {
    "num": 8,
    "name": "Lucian de l'Ouest"
   },
   {
    "num": 9,
    "name": "Lucian Demacia Vice"
   },
   {
    "num": 18,
    "name": "Lucian Pulsefire"
   },
   {
    "num": 19,
    "name": "Lucian Pulsefire prestige"
   },
   {
    "num": 25,
    "name": "Lucian héros de guerre"
   },
   {
    "num": 31,
    "name": "Lucian des arcanes"
   },
   {
    "num": 40,
    "name": "Lucian paladin d'assaut"
   },
   {
    "num": 52,
    "name": "Lucian élu de l'hiver"
   },
   {
    "num": 62,
    "name": "Lucian justice masquée"
   },
   {
    "num": 72,
    "name": "Lucian des ombres englouties"
   }
  ]
 },
 {
  "id": "Lulu",
  "name": "Lulu",
  "title": "Sorcière féérique",
  "partype": "Mana",
  "range": 550,
  "blurb": "Magicienne yordle, Lulu aime conjurer des illusions oniriques et de drôles de créatures en explorant Runeterra avec Pix, sa fée de compagnie. Lulu forge la réalité selon ses désirs, modifiant à sa guise la structure du monde et ce qu'elle considère...",
  "passive": {
   "name": "Pix, le Compagnon féérique",
   "description": "Pix tire des projectiles magiques quand le champion qu'il suit attaque une autre unité ennemie. Ces tirs sont guidés, mais ils peuvent être interceptés par d'autres unités.",
   "image": "Lulu_PixFaerieCompanion.png"
  },
  "spells": [
   {
    "name": "Duo éclatant",
    "description": "Pix et Lulu tirent chacun un projectile magique qui blesse et ralentit grandement les ennemis touchés.",
    "image": "LuluQ.png"
   },
   {
    "name": "Fantaisie",
    "description": "Si le sort est lancé sur un allié, il augmente temporairement ses vitesses de déplacement et d'attaque. S'il est lancé sur un ennemi, il le transforme en une petite bête adorable qui ne peut ni attaquer, ni lancer de sorts.",
    "image": "LuluW.png"
   },
   {
    "name": "Pix à la rescousse !",
    "description": "Sort lancé sur un allié : ordonne à Pix de rejoindre un allié et de le protéger, après quoi Pix le suit et l'aide à attaquer. Sort lancé sur un ennemi : ordonne à Pix de foncer sur un ennemi et de le blesser, après quoi Pix le suit et vous confère la vision de cet ennemi.",
    "image": "LuluE.png"
   },
   {
    "name": "Croissance prodigieuse",
    "description": "Lulu fait grandir un allié, projetant en l'air les ennemis proches et lui conférant de nombreux PV supplémentaires. Pendant les quelques secondes qui suivent, cet allié bénéficie d'un halo qui ralentit les ennemis proches.",
    "image": "LuluR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Lulu douce-amère"
   },
   {
    "num": 2,
    "name": "Lulu funèbre"
   },
   {
    "num": 3,
    "name": "Lulu dragonnière"
   },
   {
    "num": 4,
    "name": "Lulu merveille hivernale"
   },
   {
    "num": 5,
    "name": "moLulusque"
   },
   {
    "num": 6,
    "name": "Lulu gardienne des étoiles"
   },
   {
    "num": 14,
    "name": "Lulu enchanteresse cosmique"
   },
   {
    "num": 15,
    "name": "Lulu gardienne des pyjamas"
   },
   {
    "num": 26,
    "name": "Lulu astro-groove"
   },
   {
    "num": 27,
    "name": "Lulu astro-groove prestige"
   },
   {
    "num": 37,
    "name": "Lulu dresseuse de monstres"
   },
   {
    "num": 46,
    "name": "Lulu Café Chouchous"
   },
   {
    "num": 55,
    "name": "Lulu des arcanes"
   },
   {
    "num": 56,
    "name": "Lulu de la cour féérique"
   }
  ]
 },
 {
  "id": "Lux",
  "name": "Lux",
  "title": "Dame de lumière",
  "partype": "Mana",
  "range": 550,
  "blurb": "Luxanna Crownguard est originaire de Demacia, un royaume isolationniste où la magie inspire la peur et la méfiance. Capable de plier la lumière à sa volonté, elle a grandi dans la crainte d'être un jour exilée et a été contrainte de dissimuler son...",
  "passive": {
   "name": "Illumination",
   "description": "Les compétences de Lux infligeant des dégâts chargent la cible en énergie pendant quelques secondes. La prochaine attaque de Lux embrase l'énergie, infligeant des dégâts magiques supplémentaires à la cible (en fonction du niveau de Lux).",
   "image": "LuxIlluminatingFraulein.png"
  },
  "spells": [
   {
    "name": "Entrave de lumière",
    "description": "Lux projette une sphère de lumière qui immobilise et blesse jusqu'à deux unités ennemies.",
    "image": "LuxLightBinding.png"
   },
   {
    "name": "Barrière prismatique",
    "description": "Lux lance son bâton et courbe la lumière autour des cibles alliées touchées, les protégeant contre les dégâts.",
    "image": "LuxPrismaticWave.png"
   },
   {
    "name": "Anomalie radieuse",
    "description": "Crée une anomalie composée de lumière dans une zone, ralentissant les ennemis proches. Lux peut la faire exploser pour blesser les ennemis dans la zone d'effet.",
    "image": "LuxLightStrikeKugel.png"
   },
   {
    "name": "Éclat final",
    "description": "Après avoir chargé de l'énergie, Lux tire un rayon lumineux qui inflige des dégâts à toutes les cibles dans la zone. En outre, Éclat final déclenche la compétence passive de Lux et rafraîchit la durée du sortilège d'Illumination.",
    "image": "LuxR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Lux sorcière"
   },
   {
    "num": 2,
    "name": "Lux voleuse de sorts"
   },
   {
    "num": 3,
    "name": "Lux commando"
   },
   {
    "num": 4,
    "name": "Lux impériale"
   },
   {
    "num": 5,
    "name": "Lux de la Légion d'acier"
   },
   {
    "num": 6,
    "name": "Lux gardienne des étoiles"
   },
   {
    "num": 7,
    "name": "Lux élémentaliste"
   },
   {
    "num": 8,
    "name": "Lux impératrice lunaire"
   },
   {
    "num": 14,
    "name": "Lux gardienne des pyjamas"
   },
   {
    "num": 15,
    "name": "Lux de l'Académie du combat"
   },
   {
    "num": 16,
    "name": "Lux de l'Académie du combat prestige"
   },
   {
    "num": 17,
    "name": "Lux démiurge cosmique"
   },
   {
    "num": 18,
    "name": "Lux cosmique"
   },
   {
    "num": 19,
    "name": "Lux astro-groove"
   },
   {
    "num": 29,
    "name": "Lux de porcelaine"
   },
   {
    "num": 38,
    "name": "Lux combattante spirituelle"
   },
   {
    "num": 39,
    "name": "Lux de l'Académie du combat prestige (2022)"
   },
   {
    "num": 40,
    "name": "Lux de porcelaine prestige"
   },
   {
    "num": 42,
    "name": "Lux empyréenne"
   },
   {
    "num": 61,
    "name": "Lux de la cour féérique"
   },
   {
    "num": 70,
    "name": "Lux fleur spirituelle prestige"
   },
   {
    "num": 72,
    "name": "Lux panda"
   }
  ]
 },
 {
  "id": "Malphite",
  "name": "Malphite",
  "title": "Éclat du monolithe",
  "partype": "Mana",
  "range": 125,
  "blurb": "Massive créature de pierre vivante, Malphite lutte pour imposer un ordre sacré dans un monde chaotique. Né pour servir l'obélisque mystique que l'on nomme le Monolithe, il utilisa son incroyable force élémentaire pour protéger son créateur, mais n'y...",
  "passive": {
   "name": "Bouclier de granit",
   "description": "Malphite est protégé par un bouclier de roche qui absorbe des dégâts équivalents à 10% de ses PV max. Si Malphite n'est pas touché pendant quelques secondes, l'effet se recharge.",
   "image": "Malphite_GraniteShield.png"
  },
  "spells": [
   {
    "name": "Éclat sismique",
    "description": "Malphite envoie un éclat de terre à son ennemi à travers le sol, infligeant des dégâts à l'impact et lui dérobant sa vitesse de déplacement pendant 3 sec.",
    "image": "SeismicShard.png"
   },
   {
    "name": "Coup de tonnerre",
    "description": "Malphite attaque avec tant de force qu'il crée des bangs supersoniques. Pendant quelques secondes, ses attaques produisent des ondes de choc devant lui.",
    "image": "Obduracy.png"
   },
   {
    "name": "Choc au sol",
    "description": "Malphite frappe le sol, provoquant une onde de choc qui inflige des dégâts magiques en fonction de son armure et qui réduit brièvement la vitesse d'attaque des ennemis.",
    "image": "Landslide.png"
   },
   {
    "name": "Force indomptable",
    "description": "Malphite fonce vers une position à grande vitesse, blessant les ennemis et les projetant dans les airs.",
    "image": "UFSlash.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Malphite aux trèfles"
   },
   {
    "num": 2,
    "name": "Malphite corallien"
   },
   {
    "num": 3,
    "name": "Malphite de marbre"
   },
   {
    "num": 4,
    "name": "Malphite d'obsidienne"
   },
   {
    "num": 5,
    "name": "Malphite glacial"
   },
   {
    "num": 6,
    "name": "Mecha Malphite"
   },
   {
    "num": 7,
    "name": "Malphite flibustier"
   },
   {
    "num": 16,
    "name": "Malphite de l'Odyssée"
   },
   {
    "num": 23,
    "name": "Malphite du pulsar sombre"
   },
   {
    "num": 24,
    "name": "Malphite du pulsar sombre prestige"
   },
   {
    "num": 25,
    "name": "FPX Malphite"
   },
   {
    "num": 27,
    "name": "Malphite dieu ancien"
   },
   {
    "num": 37,
    "name": "Malphite gardien lunaire"
   },
   {
    "num": 48,
    "name": "Malplouf"
   }
  ]
 },
 {
  "id": "Malzahar",
  "name": "Malzahar",
  "title": "Prophète du Néant",
  "partype": "Mana",
  "range": 500,
  "blurb": "Voyant fanatique ayant dédié son existence à l'unification de toute forme de vie, Malzahar croit fermement que le Néant est la voie du salut de Runeterra. Dans les étendues désertiques de Shurima, il suivit les voix qui murmuraient dans son esprit...",
  "passive": {
   "name": "Plan du Néant",
   "description": "Quand il ne subit pas de dégâts ou de contrôle de foule pendant un temps, Malzahar gagne une énorme réduction des dégâts et devient insensible aux contrôles de foule. Cet effet perdure pendant un court instant après avoir subi des dégâts.",
   "image": "Malzahar_Passive.png"
  },
  "spells": [
   {
    "name": "Appel du Néant",
    "description": "Malzahar ouvre deux portails vers le Néant. Après un court délai, ils tirent des projectiles qui infligent des dégâts magiques et réduisent les champions ennemis au silence.",
    "image": "MalzaharQ.png"
   },
   {
    "name": "Nuée du Néant",
    "description": "Malzahar invoque des êtres du Néant qui attaquent les ennemis proches.",
    "image": "MalzaharW.png"
   },
   {
    "name": "Visions maléfiques",
    "description": "Malzahar tourmente sa cible avec des visions de sa mort, infligeant des dégâts sur la durée. Utiliser les autres sorts de Malzahar sur la cible renouvelle les visions. Si la cible meurt en étant affectée par cet effet, les visions sont transmises à une unité ennemie proche et Malzahar regagne du mana. Les êtres du Néant de Malzahar sont attirés par les cibles ainsi affectées.",
    "image": "MalzaharE.png"
   },
   {
    "name": "Poigne du Néant",
    "description": "Malzahar canalise l'essence du Néant pour neutraliser un champion ennemi dans une zone d'énergie négative infligeant des dégâts.",
    "image": "MalzaharR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Malzahar vizir"
   },
   {
    "num": 2,
    "name": "Malzahar prince des ténèbres"
   },
   {
    "num": 3,
    "name": "Malzahar djinn"
   },
   {
    "num": 4,
    "name": "Malzahar tout-puissant"
   },
   {
    "num": 5,
    "name": "Malzahar des neiges"
   },
   {
    "num": 6,
    "name": "Malzahar boss de combat"
   },
   {
    "num": 7,
    "name": "Malzahar Hextech"
   },
   {
    "num": 9,
    "name": "Malzahar brise-monde"
   },
   {
    "num": 18,
    "name": "Malzahar abeille"
   },
   {
    "num": 28,
    "name": "Malzahar séducteur"
   },
   {
    "num": 38,
    "name": "Malzahar des Trois Honneurs"
   },
   {
    "num": 39,
    "name": "Malzahar empyréen"
   },
   {
    "num": 49,
    "name": "Malzahar briseur de destins"
   }
  ]
 },
 {
  "id": "Maokai",
  "name": "Maokai",
  "title": "Tréant torturé",
  "partype": "Mana",
  "range": 125,
  "blurb": "Maokai est un immense tréant possédé par la colère, qui combat les horreurs impies des Îles obscures. Il est devenu l'incarnation de la vengeance après la destruction de ses terres par un cataclysme magique, n'échappant lui-même à l'état de mort-vivant...",
  "passive": {
   "name": "Sève magique",
   "description": "L'attaque de base de Maokai a un effet qui lui rend des PV et qui inflige des dégâts supplémentaires, avec un délai de récupération modéré. Chaque fois que Maokai lance une compétence ou est touché par une compétence ennemie, ce délai de récupération est réduit.",
   "image": "Maokai_Passive.png"
  },
  "spells": [
   {
    "name": "Coup de ronces",
    "description": "Maokai projette les ennemis proches en arrière avec une onde de choc, leur infligeant des dégâts magiques et les ralentissant.",
    "image": "MaokaiQ.png"
   },
   {
    "name": "Croissance torturée",
    "description": "Maokai se transforme en une masse de racines mouvantes, devenant impossible à cibler et fonçant sur la cible. À l'arrivée, il immobilise la cible.",
    "image": "MaokaiW.png"
   },
   {
    "name": "Jet d'arbrisseau",
    "description": "Maokai envoie un arbrisseau qui surveille une zone. Plus efficace dans les hautes herbes.",
    "image": "MaokaiE.png"
   },
   {
    "name": "Emprise de la nature",
    "description": "Maokai invoque un colossal mur de ronces et d'épines qui avance lentement, blessant et immobilisant les ennemis sur son chemin.",
    "image": "MaokaiR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Maokai calciné"
   },
   {
    "num": 2,
    "name": "Maokai totémique"
   },
   {
    "num": 3,
    "name": "Maokai festif"
   },
   {
    "num": 4,
    "name": "Maokai hanté"
   },
   {
    "num": 5,
    "name": "Maokai gardien de but"
   },
   {
    "num": 6,
    "name": "Miaoukai"
   },
   {
    "num": 7,
    "name": "Maokai héros de guerre"
   },
   {
    "num": 16,
    "name": "Maokai brise-monde"
   },
   {
    "num": 24,
    "name": "Maokai astronaute"
   },
   {
    "num": 33,
    "name": "DRX Maokai"
   },
   {
    "num": 35,
    "name": "Maokai de pétricite corrompu"
   }
  ]
 },
 {
  "id": "MasterYi",
  "name": "Maître Yi",
  "title": "Fine lame Wuju",
  "partype": "Mana",
  "range": 175,
  "blurb": "Maître Yi a renforcé son corps et affûté son esprit jusqu'à ce que réflexion et action ne fassent plus qu'un. Bien qu'il ne fasse appel à la violence qu'en dernier recours, la grâce et la vitesse avec lesquelles il manie son épée assurent une résolution...",
  "passive": {
   "name": "Coup double",
   "description": "Après plusieurs attaques consécutives, Maître Yi frappe deux fois.",
   "image": "MasterYi_Passive1.png"
  },
  "spells": [
   {
    "name": "Assaut éclair",
    "description": "Maître Yi se téléporte sur le champ de bataille à la vitesse de l'éclair, infligeant des dégâts physiques à plusieurs unités sur son chemin tout en étant impossible à cibler. Assaut éclair peut infliger des coups critiques et inflige des dégâts physiques supplémentaires aux monstres. Les attaques de base réduisent le délai de récupération d'Assaut éclair.",
    "image": "AlphaStrike.png"
   },
   {
    "name": "Méditation",
    "description": "Maître Yi médite, régénérant ses PV chaque seconde et subissant moins de dégâts un court moment. De plus, Maître Yi cumule des effets Coup double et met en pause la durée restante de Style Wuju et de Highlander pour chaque seconde de canalisation.",
    "image": "Meditate.png"
   },
   {
    "name": "Style Wuju",
    "description": "Permet aux attaques de base d'infliger des dégâts bruts supplémentaires.",
    "image": "WujuStyle.png"
   },
   {
    "name": "Highlander",
    "description": "Maître Yi se déplace avec une agilité sans pareille, ce qui augmente ses vitesses de déplacement et d'attaque et le rend temporairement insensible aux effets qui ralentissent. Pendant la durée de l'effet, tuer un champion ou effectuer une assistance prolonge la durée de Highlander. Passivement, tuer un champion ou effectuer une assistance réduit le délai de récupération des autres compétences.",
    "image": "Highlander.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Maître Yi l'assassin"
   },
   {
    "num": 2,
    "name": "Maître Yi l'élu"
   },
   {
    "num": 3,
    "name": "Maître Yi de Ionia"
   },
   {
    "num": 4,
    "name": "Samouraï Yi"
   },
   {
    "num": 5,
    "name": "Maître Yi chasseur de têtes"
   },
   {
    "num": 9,
    "name": "PROJET : Yi"
   },
   {
    "num": 10,
    "name": "Maître Yi lame cosmique"
   },
   {
    "num": 11,
    "name": "Yi à l'épée éternelle"
   },
   {
    "num": 17,
    "name": "Bonhomme de neige Yi"
   },
   {
    "num": 24,
    "name": "Maître Yi lune de sang"
   },
   {
    "num": 33,
    "name": "Maître Yi psychoguerrier"
   },
   {
    "num": 42,
    "name": "Maître Yi séducteur"
   },
   {
    "num": 52,
    "name": "Maître Yi fleur spirituelle"
   },
   {
    "num": 53,
    "name": "Maître Yi fleur spirituelle prestige"
   },
   {
    "num": 89,
    "name": "Maître Yi guerrier d'encre"
   },
   {
    "num": 96,
    "name": "Maître Yi écailles célestes"
   },
   {
    "num": 106,
    "name": "Maître Yi héros de guerre"
   },
   {
    "num": 116,
    "name": "PROJET : Yi ligne de commande"
   }
  ]
 },
 {
  "id": "Mel",
  "name": "Mel",
  "title": "Reflet de l'âme",
  "partype": "Mana",
  "range": 550,
  "blurb": "Mel Medarda est l'héritière présumée de la famille Medarda, autrefois l'une des plus puissantes familles de Noxus. Aristocrate gracieuse en apparence, elle est en réalité une politicienne chevronnée, soucieuse de connaître les moindres détails de tous...",
  "passive": {
   "name": "Luminescence incandescente",
   "description": "Chaque fois que Mel utilise une compétence, elle gagne trois projectiles bonus (neuf max) pour sa prochaine attaque. Lorsque Mel inflige des dégâts grâce à une compétence ou une attaque, elle applique Accablement (cumulable à l'infini). S'il y a suffisamment d'effets cumulés sur un ennemi quand Mel le touche, les effets sont consommés pour exécuter la cible.",
   "image": "Mel_Passive.png"
  },
  "spells": [
   {
    "name": "Barrage lumineux",
    "description": "Mel déclenche une salve de projectiles qui infligent des dégâts magiques. Toucher un champion ennemi réduit le délai de récupération de cette compétence.",
    "image": "MelQ.png"
   },
   {
    "name": "Réfutation",
    "description": "Mel déclenche une nova de réfraction qui détruit les projectiles ennemis avec lesquels elle entre en collision, puis riposte avec des projectiles magiques. La nova confère également un bouclier et augmente la vitesse de déplacement de Mel et de ses alliés.",
    "image": "MelW.png"
   },
   {
    "name": "Piège solaire",
    "description": "Mel lance un orbe brillant qui immobilise les ennemis touchés par le centre du projectile et qui ralentit ceux qui se trouvent en périphérie tout en leur infligeant des dégâts sur la durée.",
    "image": "MelE.png"
   },
   {
    "name": "Éclipse dorée",
    "description": "Mel frappe tous les ennemis marqués par Accablement sans tenir compte de la distance qui les sépare d'elle. Cela leur inflige des dégâts bonus pour chaque effet d'Accablement cumulé. Plus la compétence Éclipse dorée a un niveau élevé, plus les dégâts d'Accablement sont importants.",
    "image": "MelR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Mel conseillère d'Arcane"
   },
   {
    "num": 10,
    "name": "Mel élue de l'hiver prestige"
   },
   {
    "num": 12,
    "name": "Mel de l'assemblée"
   }
  ]
 },
 {
  "id": "Milio",
  "name": "Milio",
  "title": "Douce flamme",
  "partype": "Mana",
  "range": 525,
  "blurb": "Milio est un garçon d'Ixtal chaleureux qui, malgré son jeune âge, maîtrise l'Axiome du feu et a découvert le feu guérisseur. Grâce à cette puissance nouvelle, il espère intégrer les Yun Tal, comme sa grand-mère avant lui, et annuler le jugement qui...",
  "passive": {
   "name": "Tout feu tout flamme",
   "description": "Les compétences de Milio enchantent les alliés touchés, ce qui permet aux prochains dégâts de ces alliés d'infliger des dégâts supplémentaires et de brûler leur cible.",
   "image": "Milio_P.png"
  },
  "spells": [
   {
    "name": "Ultra méga boule de feu",
    "description": "Milio tire une boule de feu qui repousse un ennemi. À l'impact, la boule part en cloche et retombe sur l'ennemi, ce qui blesse et ralentit les ennemis dans la zone.",
    "image": "MilioQ.png"
   },
   {
    "name": "Feu de camp",
    "description": "Milio crée une zone de renforcement qui soigne les alliés qui y entrent tout en augmentant leur portée d'attaque. La zone suit l'allié le plus proche du point de départ.",
    "image": "MilioW.png"
   },
   {
    "name": "Chaud devant !",
    "description": "Milio lance un bouclier sur un allié, ce qui augmente temporairement la vitesse de déplacement de cet allié. Cette compétence a 2 charges.",
    "image": "MilioE.png"
   },
   {
    "name": "Flammes vitales",
    "description": "Milio libère une vague de flammes guérisseuses qui soignent les alliés à portée tout en supprimant les effets de contrôle de foule qui les affectent.",
    "image": "MilioR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Milio de la cour féérique"
   },
   {
    "num": 11,
    "name": "Milio berger de la pluie"
   },
   {
    "num": 20,
    "name": "Milio merveille hivernale"
   }
  ]
 },
 {
  "id": "MissFortune",
  "name": "Miss Fortune",
  "title": "Chasseuse de primes",
  "partype": "Mana",
  "range": 550,
  "blurb": "Capitaine de Bilgewater réputée pour sa beauté et crainte pour sa cruauté, Sarah Fortune est une personnalité qui détonne au milieu des criminels endurcis qui arpentent la cité portuaire. Enfant, elle assista au massacre de sa famille par Gangplank, le...",
  "passive": {
   "name": "Cœur volage",
   "description": "Miss Fortune inflige des dégâts physiques supplémentaires quand elle attaque une nouvelle cible.",
   "image": "MissFortune_W.png"
  },
  "spells": [
   {
    "name": "Doublé",
    "description": "Miss Fortune tire une balle sur une cible, blessant cette cible et celle qui se trouve derrière. Les deux coups peuvent aussi appliquer Cœur volage.",
    "image": "MissFortuneRicochetShot.png"
   },
   {
    "name": "Fanfaronne",
    "description": "Miss Fortune augmente passivement sa vitesse de déplacement quand elle n'est pas attaquée. Cette compétence peut être activée pour recevoir un bonus en vitesse d'attaque pendant un court instant. Quand cette compétence est en récupération, Cœur volage réduit le délai de récupération restant de Fanfaronne.",
    "image": "MissFortuneViciousStrikes.png"
   },
   {
    "name": "Pluie de balles",
    "description": "Miss Fortune révèle une zone avec une pluie de balles, infligeant des vagues de dégâts aux ennemis et les ralentissant.",
    "image": "MissFortuneScattershot.png"
   },
   {
    "name": "Barrage de plomb",
    "description": "Miss Fortune déchaîne un déluge de balles dans un cône devant elle, infligeant d'importants dégâts aux ennemis. Chaque vague de Barrage de plomb peut infliger des coups critiques.",
    "image": "MissFortuneBulletTime.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Miss Fortune cow-girl"
   },
   {
    "num": 2,
    "name": "Miss Fortune Waterloo"
   },
   {
    "num": 3,
    "name": "Miss Fortune agent secret"
   },
   {
    "num": 4,
    "name": "Miss Fortune sucre d'orge"
   },
   {
    "num": 5,
    "name": "Mad Fortune"
   },
   {
    "num": 6,
    "name": "Donna Fortune"
   },
   {
    "num": 7,
    "name": "Miss Fortune arcade"
   },
   {
    "num": 8,
    "name": "Capitaine Fortune"
   },
   {
    "num": 9,
    "name": "Miss Fortune pistolets à eau"
   },
   {
    "num": 15,
    "name": "Miss Fortune gardienne des étoiles"
   },
   {
    "num": 16,
    "name": "Miss Fortune déesse des flingues"
   },
   {
    "num": 17,
    "name": "Miss Fortune gardienne des pyjamas"
   },
   {
    "num": 18,
    "name": "Miss Fortune sorcière"
   },
   {
    "num": 20,
    "name": "Miss Fortune sorcière prestige"
   },
   {
    "num": 21,
    "name": "Miss Fortune déchue"
   },
   {
    "num": 31,
    "name": "Miss Fortune lapin de combat"
   },
   {
    "num": 32,
    "name": "Amirale Miss Fortune lapin de combat"
   },
   {
    "num": 33,
    "name": "Miss Fortune sorcière prestige (2022)"
   },
   {
    "num": 40,
    "name": "Miss Fortune de l'Alliance brisée"
   },
   {
    "num": 41,
    "name": "Miss Fortune de l'Alliance brisée prestige"
   },
   {
    "num": 50,
    "name": "Miss Fortune de porcelaine"
   },
   {
    "num": 60,
    "name": "Miss Fortune reine du combat"
   },
   {
    "num": 69,
    "name": "MVP T1 Miss Fortune"
   }
  ]
 },
 {
  "id": "MonkeyKing",
  "name": "Wukong",
  "title": "Roi des singes",
  "partype": "Mana",
  "range": 175,
  "blurb": "Wukong est un Vastaya qui utilise sa force, son agilité et son intelligence pour semer la confusion parmi ses adversaires et prendre sur eux l'avantage. Après s'être fait un ami en la personne d'un guerrier nommé Maître Yi, Wukong est devenu le dernier...",
  "passive": {
   "name": "Peau de pierre",
   "description": "Wukong augmente son armure et la régénération de ses PV lorsqu'il est en combat avec des champions ou des monstres (effet cumulable).",
   "image": "MonkeyKingStoneSkin.png"
  },
  "spells": [
   {
    "name": "Écrasement",
    "description": "La prochaine attaque de Wukong a une plus longue portée, inflige des dégâts supplémentaires et réduit l'armure de la cible pendant quelques secondes.",
    "image": "MonkeyKingDoubleAttack.png"
   },
   {
    "name": "Guerrier espiègle",
    "description": "Wukong devient invisible et se rue dans une direction, laissant derrière lui un clone qui attaquera les ennemis proches.",
    "image": "MonkeyKingDecoy.png"
   },
   {
    "name": "Nimbus",
    "description": "Wukong se rue sur l'ennemi ciblé et envoie des images qui attaquent les ennemis proches de sa cible, infligeant des dégâts à chaque ennemi frappé.",
    "image": "MonkeyKingNimbus.png"
   },
   {
    "name": "Cyclone",
    "description": "Wukong agrandit son bâton et le fait tournoyer, ce qui augmente sa vitesse de déplacement. Les ennemis touchés subissent des dégâts et sont projetés en l'air.",
    "image": "MonkeyKingSpinToWin.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Wukong volcanique"
   },
   {
    "num": 2,
    "name": "Général Wukong"
   },
   {
    "num": 3,
    "name": "Wukong dragon de jade"
   },
   {
    "num": 4,
    "name": "Wukong des enfers"
   },
   {
    "num": 5,
    "name": "Wukong radieux"
   },
   {
    "num": 6,
    "name": "Wukong Lancier Stratus"
   },
   {
    "num": 7,
    "name": "Wukong de l'Académie du combat"
   },
   {
    "num": 16,
    "name": "Wukong sylvestre"
   },
   {
    "num": 26,
    "name": "Wukong du royaume des mechas"
   }
  ]
 },
 {
  "id": "Mordekaiser",
  "name": "Mordekaiser",
  "title": "Revenant de fer",
  "partype": "Bouclier",
  "range": 175,
  "blurb": "Deux fois abattu et trois fois né, Mordekaiser est un chef de guerre brutal venu d'un lointain passé. Il utilise ses pouvoirs nécromantiques pour lier les âmes à une éternité de servitude. Il n'y a plus guère de gens pour se souvenir de ses anciennes...",
  "passive": {
   "name": "Vortex de ténèbres",
   "description": "Après 3 attaques ou compétences contre des champions ou des monstres, Mordekaiser gagne un puissant halo de dégâts et augmente sa vitesse de déplacement.",
   "image": "MordekaiserPassive.png"
  },
  "spells": [
   {
    "name": "Oblitération",
    "description": "Mordekaiser frappe le sol avec sa massue, infligeant des dégâts à tous les ennemis touchés. Les dégâts sont augmentés si un seul ennemi est touché.",
    "image": "MordekaiserQ.png"
   },
   {
    "name": "Indestructible",
    "description": "Mordekaiser stocke une partie des dégâts qu'il inflige et qu'il subit pour créer un bouclier. Il peut consommer ce bouclier pour récupérer des PV.",
    "image": "MordekaiserW.png"
   },
   {
    "name": "Emprise funeste",
    "description": "Mordekaiser attire tous les ennemis qui se trouvent dans une zone.",
    "image": "MordekaiserE.png"
   },
   {
    "name": "Royaume des morts",
    "description": "Mordekaiser entraîne sa victime avec lui dans une autre dimension et lui vole une partie de ses stats. S'il la tue, il garde ces stats jusqu'à la réapparition de sa victime.",
    "image": "MordekaiserR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Mordekaiser le dragonnier"
   },
   {
    "num": 2,
    "name": "Mordekaiser infernal"
   },
   {
    "num": 3,
    "name": "Mordekaiser Pentakill"
   },
   {
    "num": 4,
    "name": "Lord Mordekaiser"
   },
   {
    "num": 5,
    "name": "Mordekaiser roi de trèfle"
   },
   {
    "num": 6,
    "name": "Mordekaiser du pulsar sombre"
   },
   {
    "num": 13,
    "name": "PROJET : Mordekaiser"
   },
   {
    "num": 23,
    "name": "Mordekaiser Pentakill III : Lost Chapter"
   },
   {
    "num": 32,
    "name": "Mordekaiser de l'Ouest"
   },
   {
    "num": 42,
    "name": "Mordekaiser ravageur de cendres"
   },
   {
    "num": 44,
    "name": "Mordekaiser dieu ancien"
   },
   {
    "num": 54,
    "name": "Mordekaiser Sahn-Uzal"
   },
   {
    "num": 55,
    "name": "Mordekaiser démon d'affaires prestige"
   }
  ]
 },
 {
  "id": "Morgana",
  "name": "Morgana",
  "title": "Déchue",
  "partype": "Mana",
  "range": 450,
  "blurb": "Déchirée entre ses origines célestes et mortelles, Morgana a enchaîné ses ailes pour appartenir pleinement à l'humanité et abattre sa peine et sa rancœur sur les corrompus et les malhonnêtes. Elle rejette les lois et les traditions qu'elle juge injustes...",
  "passive": {
   "name": "Siphon d'âme",
   "description": "Morgana peut drainer l'esprit de ses ennemis. Elle récupère des PV quand elle blesse des champions, des grands sbires et des monstres grands ou moyens de la jungle.",
   "image": "FallenAngel_Empathize.png"
  },
  "spells": [
   {
    "name": "Entrave sombre",
    "description": "Morgana utilise la magie noire pour immobiliser un ennemi, l'obligeant à ressentir la douleur qu'il a causée et lui infligeant des dégâts magiques.",
    "image": "MorganaQ.png"
   },
   {
    "name": "Tourment ténébreux",
    "description": "Morgana déploie une ombre maudite sur une zone, blessant les ennemis qui osent y mettre les pieds. Ces ennemis subissent des dégâts magiques sur la durée qui augmentent avec leurs PV manquants.",
    "image": "MorganaW.png"
   },
   {
    "name": "Bouclier noir",
    "description": "Morgana offre à un allié une barrière de feu stellaire qui absorbe les dégâts magiques et les entraves jusqu'à ce que celle-ci soit brisée.",
    "image": "MorganaE.png"
   },
   {
    "name": "Chaînes spirituelles",
    "description": "Morgana détache ses ailes, libérant toute sa puissance céleste et se mettant à survoler le sol. Elle lance des chaînes sombres sur les champions ennemis proches, gagnant de la vitesse de déplacement. Les chaînes ralentissent ces ennemis et leur infligent des dégâts ; après un délai, les ennemis qui n'ont pas brisé les chaînes sont étourdis.",
    "image": "MorganaR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Morgana exilée"
   },
   {
    "num": 2,
    "name": "Morgana pécheresse"
   },
   {
    "num": 3,
    "name": "Morgana la Lame sinistre"
   },
   {
    "num": 4,
    "name": "Morgana des ronces"
   },
   {
    "num": 5,
    "name": "Morgana mariée fantôme"
   },
   {
    "num": 6,
    "name": "Morgana héroïne de guerre"
   },
   {
    "num": 10,
    "name": "Morgana spectre lunaire"
   },
   {
    "num": 11,
    "name": "Morgana sorcière"
   },
   {
    "num": 17,
    "name": "Morgana impératrice majestueuse"
   },
   {
    "num": 26,
    "name": "Morgana de l'assemblée"
   },
   {
    "num": 39,
    "name": "Morgana héraut de l'aube"
   },
   {
    "num": 41,
    "name": "Morgana sorcière prestige"
   },
   {
    "num": 50,
    "name": "Morgana terreur des étoiles"
   },
   {
    "num": 60,
    "name": "Morgana lune de neige"
   },
   {
    "num": 70,
    "name": "Morgana de porcelaine"
   },
   {
    "num": 80,
    "name": "Morgana fleur spirituelle"
   },
   {
    "num": 81,
    "name": "Morgana dame voilée prestige"
   }
  ]
 },
 {
  "id": "Naafiri",
  "name": "Naafiri",
  "title": "La meute de fer",
  "partype": "Mana",
  "range": 125,
  "blurb": "À travers le désert de Shurima, un concert de hurlements retentit. C'est l'appel des chiens des sables, ces prédateurs voraces qui se déplacent en meutes et luttent pour la moindre source de nourriture de ces terres stériles. Parmi ces meutes, une se...",
  "passive": {
   "name": "La meute s'agrandit",
   "description": "Naafiri fait apparaître des membres de meute qui attaquent les cibles de ses attaques et de ses compétences.",
   "image": "Icons_Naafiri_P.png"
  },
  "spells": [
   {
    "name": "Dagues des Darkin",
    "description": "Naafiri lance jusqu'à deux dagues qui appliquent chacune un saignement, ou qui infligent des dégâts supplémentaires si la cible saigne déjà. Les membres de meute bondissent pour attaquer le premier champion ou monstre touché par cette compétence.",
    "image": "NaafiriQ.png"
   },
   {
    "name": "Appel de la meute",
    "description": "Naafiri devient impossible à cibler et renforce sa meute, invoquant des membres de meute supplémentaires et gagnant de la vitesse de déplacement et des dégâts d'attaque.",
    "image": "NaafiriR.png"
   },
   {
    "name": "Éviscération",
    "description": "Naafiri se rue dans une direction et inflige des dégâts aux ennemis dans une zone autour d'elle. Les membres de meute sont rappelés et entièrement soignés.",
    "image": "NaafiriE.png"
   },
   {
    "name": "Hallali",
    "description": "Naafiri et ses membres de meute se ruent sur un champion, lui infligeant des dégâts. Naafiri révèle les ennemis proches et peut relancer sa compétence une fois si elle réalise une élimination. La deuxième activation de la compétence n'octroie pas de bouclier.",
    "image": "NaafiriW.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Naafiri combattante spirituelle"
   },
   {
    "num": 11,
    "name": "PROJET : Naafiri"
   },
   {
    "num": 20,
    "name": "Naafiri hot-dog"
   },
   {
    "num": 29,
    "name": "Naafiri limier de guerre"
   }
  ]
 },
 {
  "id": "Nami",
  "name": "Nami",
  "title": "Aquamancienne",
  "partype": "Mana",
  "range": 550,
  "blurb": "Jeune Vastaya des mers, Nami fut la première de la tribu des Marai à quitter les océans et à s'aventurer sur la terre ferme lorsque leur accord ancestral avec les Targoniens fut rompu. Convaincue qu'il n'y avait pas d'autre solution, elle a décidé de...",
  "passive": {
   "name": "Déferlantes",
   "description": "Quand les compétences de Nami touchent des champions alliés, la vitesse de déplacement de ces champions augmente un court instant.",
   "image": "NamiPassive.png"
  },
  "spells": [
   {
    "name": "Prison aqueuse",
    "description": "Envoie une bulle sur la zone ciblée, infligeant des dégâts et étourdissant tous les ennemis à l'impact.",
    "image": "NamiQ.png"
   },
   {
    "name": "Flux et reflux",
    "description": "Projette un flux d'eau qui rebondit sur les champions alliés et ennemis, soignant les alliés et blessant les ennemis.",
    "image": "NamiW.png"
   },
   {
    "name": "Bénédiction de l'Aquamancienne",
    "description": "Renforce un champion allié pendant un court instant, permettant à ses attaques de base et à ses compétences d'infliger des dégâts magiques supplémentaires et de ralentir sa cible.",
    "image": "NamiE.png"
   },
   {
    "name": "Raz-de-marée",
    "description": "Invoque un énorme raz-de-marée qui projette tous les ennemis touchés en l'air, les ralentit et les blesse. Les alliés touchés gagnent le double de l'effet de Déferlantes.",
    "image": "NamiR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Koi Nami"
   },
   {
    "num": 2,
    "name": "Nami naïade"
   },
   {
    "num": 3,
    "name": "Urf le Nami-tin"
   },
   {
    "num": 7,
    "name": "Nami des abysses"
   },
   {
    "num": 8,
    "name": "SKT T1 Nami"
   },
   {
    "num": 9,
    "name": "Programme Nami"
   },
   {
    "num": 15,
    "name": "Nami au bâton splendide"
   },
   {
    "num": 24,
    "name": "Nami destinée cosmique"
   },
   {
    "num": 32,
    "name": "Nami sorcière"
   },
   {
    "num": 41,
    "name": "Nami astro-groove"
   },
   {
    "num": 42,
    "name": "Nami astro-groove prestige"
   },
   {
    "num": 51,
    "name": "Nami de l'assemblée"
   },
   {
    "num": 58,
    "name": "Nami mythificatrice"
   },
   {
    "num": 68,
    "name": "Nami des ombres englouties"
   },
   {
    "num": 69,
    "name": "Nami merveille hivernale"
   }
  ]
 },
 {
  "id": "Nasus",
  "name": "Nasus",
  "title": "Gardien des sables",
  "partype": "Mana",
  "range": 125,
  "blurb": "Nasus est un imposant Transfiguré à tête de chacal, une figure héroïque que les peuples du désert considéraient comme un demi-dieu aux temps anciens de Shurima. Il était très intelligent ; son savoir encyclopédique et son extraordinaire sens stratégique...",
  "passive": {
   "name": "Mangeur d'âmes",
   "description": "Nasus draine l'énergie spirituelle de son adversaire et profite d'un bonus de Vol de vie.",
   "image": "Nasus_Passive.png"
  },
  "spells": [
   {
    "name": "Buveuse d'âmes",
    "description": "Nasus frappe son ennemi, infligeant des dégâts et augmentant la puissance des prochaines Buveuses d'âmes s'il tue sa cible.",
    "image": "NasusQ.png"
   },
   {
    "name": "Flétrissement",
    "description": "Nasus fait vieillir un champion ennemi et réduit ses vitesses d'attaque et de déplacement sur la durée.",
    "image": "NasusW.png"
   },
   {
    "name": "Esprit enflammé",
    "description": "Nasus libère un esprit enflammé sur une zone, infligeant des dégâts aux ennemis qui s'y trouvent et réduisant leur armure.",
    "image": "NasusE.png"
   },
   {
    "name": "Fureur des sables",
    "description": "Nasus libère une puissante tempête de sable. Tant que la tempête fait rage, il a plus de PV, sa portée d'attaque est augmentée, il blesse les ennemis proches, il augmente son armure et sa résistance magique et le délai de récupération de Buveuse d'âmes est réduit.",
    "image": "NasusR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Nasus galactique"
   },
   {
    "num": 2,
    "name": "Nasus pharaon"
   },
   {
    "num": 3,
    "name": "Nasus chevalier d'effroi"
   },
   {
    "num": 4,
    "name": "Nasus K-Nine"
   },
   {
    "num": 5,
    "name": "Nasus infernal"
   },
   {
    "num": 6,
    "name": "Archiduc Nasus"
   },
   {
    "num": 10,
    "name": "Nasus brise-monde"
   },
   {
    "num": 11,
    "name": "Nasus gardien lunaire"
   },
   {
    "num": 16,
    "name": "Proto Nasus"
   },
   {
    "num": 25,
    "name": "Nasus astro-groove"
   },
   {
    "num": 35,
    "name": "Nasus titan blindé"
   },
   {
    "num": 45,
    "name": "Nasus héraut de la nuit"
   },
   {
    "num": 54,
    "name": "Nasus forgeur de destins"
   }
  ]
 },
 {
  "id": "Nautilus",
  "name": "Nautilus",
  "title": "Titan des profondeurs",
  "partype": "Mana",
  "range": 175,
  "blurb": "Nautilus, une légende plus ancienne encore que la première jetée de Bilgewater, est un titan en armure qui sillonne les eaux sombres au large des Îles de la Flamme Bleue. Trahi il y a bien longtemps de cela, il frappe désormais sans prévenir, se servant...",
  "passive": {
   "name": "Coup écrasant",
   "description": "La première attaque de Nautilus contre une cible inflige des dégâts physiques supplémentaires et l'immobilise brièvement.",
   "image": "Nautilus_StaggeringBlow.png"
  },
  "spells": [
   {
    "name": "Abordage",
    "description": "Nautilus lance son ancre devant lui. S'il touche un ennemi, Nautilus et la cible sont tirés l'un vers l'autre et Nautilus lui inflige des dégâts magiques. S'il touche un élément de terrain, Nautilus est tiré vers lui.",
    "image": "NautilusAnchorDrag.png"
   },
   {
    "name": "Colère du titan",
    "description": "Nautilus profite d'un bouclier temporaire. Tant que le bouclier persiste, les attaques de Nautilus infligent des dégâts sur la durée à ses cibles et aux ennemis proches.",
    "image": "NautilusPiercingGaze.png"
   },
   {
    "name": "Répliques",
    "description": "Nautilus crée trois vagues explosives autour de lui. Chaque explosion blesse et ralentit les ennemis.",
    "image": "NautilusSplashZone.png"
   },
   {
    "name": "Grenade ASM",
    "description": "Nautilus lance une onde de choc qui poursuit un ennemi. L'onde de choc transperce le sol et projette les ennemis en l'air. Quand elle atteint l'ennemi, l'onde de choc éclate, projetant la cible en l'air en l'étourdissant.",
    "image": "NautilusGrandLine.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Nautilus des abysses"
   },
   {
    "num": 2,
    "name": "Nautilus souterrain"
   },
   {
    "num": 3,
    "name": "AstroNautilus"
   },
   {
    "num": 4,
    "name": "Nautilus purificateur"
   },
   {
    "num": 5,
    "name": "Nautilus brise-monde"
   },
   {
    "num": 6,
    "name": "Nautilus conquérant"
   },
   {
    "num": 9,
    "name": "Nautilus des rouleaux de Shan Hai"
   },
   {
    "num": 18,
    "name": "Nautilus Nuit d'effroi"
   },
   {
    "num": 27,
    "name": "Nautilus paladin cosmique"
   },
   {
    "num": 36,
    "name": "Nautilus Crystalis Indomitus"
   },
   {
    "num": 39,
    "name": "Nautilus de pétricite"
   }
  ]
 },
 {
  "id": "Neeko",
  "name": "Neeko",
  "title": "Caméléon curieux",
  "partype": "Mana",
  "range": 550,
  "blurb": "Originaire d'une tribu disparue de Vastayas, Neeko est capable de se fondre dans n'importe quelle foule en empruntant l'apparence des autres, allant même jusqu'à absorber un soupçon de leur état émotionnel pour différencier un instant les amis des...",
  "passive": {
   "name": "Mirage inné",
   "description": "Neeko peut prendre l'apparence d'un champion allié ou d'autres unités sur la carte. Votre déguisement prend fin si vous subissez une immobilisation, lancez des compétences offensives, infligez des dégâts aux tourelles ennemies (uniquement si vous avez pris la forme d'un non-champion) ou si vous subissez des dégâts équivalents aux PV de votre déguisement.",
   "image": "Neeko_P.png"
  },
  "spells": [
   {
    "name": "Explosion florale",
    "description": "Neeko lance une graine qui inflige des dégâts magiques. La graine éclot une nouvelle fois si elle touche des champions ou si elle tue des ennemis.",
    "image": "NeekoQ.png"
   },
   {
    "name": "Métaclonage",
    "description": "Passivement, Neeko inflige des dégâts magiques supplémentaires toutes les 3 attaques, augmentant brièvement sa vitesse de déplacement. Elle peut activer la compétence pour envoyer un clone dans une direction et la réactiver pour modifier la direction du clone.",
    "image": "NeekoW.png"
   },
   {
    "name": "Spirale épineuse",
    "description": "Neeko tire un projectile qui blesse et qui immobilise tous les ennemis traversés. Si le projectile tue un ennemi ou traverse un champion, il augmente sa taille, sa vitesse et la durée de son immobilisation.",
    "image": "NeekoE.png"
   },
   {
    "name": "Floraison renversante",
    "description": "Après une courte préparation, Neeko bondit dans les airs, projetant en l'air tous les ennemis proches. Quand elle atterrit, les ennemis proches sont blessés et étourdis. La préparation ne se voit pas si Neeko est déguisée.",
    "image": "NeekoR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Neeko merveille hivernale"
   },
   {
    "num": 10,
    "name": "Neeko gardienne des étoiles"
   },
   {
    "num": 11,
    "name": "Neeko gardienne des étoiles prestige"
   },
   {
    "num": 12,
    "name": "Neeko des rouleaux de Shan Hai"
   },
   {
    "num": 21,
    "name": "Neeko gardienne des étoiles prestige (2022)"
   },
   {
    "num": 22,
    "name": "Neeko sorcière"
   },
   {
    "num": 31,
    "name": "Neeko ville démoniaque"
   },
   {
    "num": 40,
    "name": "Neeko cosplayeuse"
   },
   {
    "num": 49,
    "name": "Neeko abeille"
   },
   {
    "num": 50,
    "name": "Neeko Café Chouchous"
   }
  ]
 },
 {
  "id": "Nidalee",
  "name": "Nidalee",
  "title": "Chasseresse bestiale",
  "partype": "Mana",
  "range": 525,
  "blurb": "Élevée au plus profond de la jungle, Nidalee est une pisteuse d'exception qui peut se transformer à volonté en couguar. Ni totalement femme, ni totalement bête, elle défend férocement son territoire contre tous ceux qui veulent y pénétrer avec ses...",
  "passive": {
   "name": "Prédateur",
   "description": "Dans les herbes hautes, la vitesse de déplacement de Nidalee augmente de 10% pendant 2 sec. Le bonus passe à 30% si Nidalee va vers des champions ennemis visibles à moins de 1400 unités de distance. Quand elle touche des champions ou des monstres avec Javelot ou Guérilla, Nidalee se met à les chasser et obtient une vision pure de ces cibles pendant 4 sec. Pendant ce temps, la vitesse de déplacement de Nidalee augmente de 10% (30% vers les cibles chassées) et, contre ces cibles, Mise à terre et Bond sont renforcés.",
   "image": "Nidalee_Passive.png"
  },
  "spells": [
   {
    "name": "Javelot / Mise à terre",
    "description": "Dans sa forme humaine, Nidalee lance un javelot qui inflige de plus en plus de dégâts selon la distance parcourue. Sous la forme d'un Couguar, sa prochaine attaque tente d'égorger sa cible, et plus celle-ci a déjà perdu de PV, plus les dégâts sont importants.",
    "image": "JavelinToss.png"
   },
   {
    "name": "Guérilla / Bond",
    "description": "Dans sa forme humaine, Nidalee place un piège qui blesse et révèle la cible qui le déclenche. Sous la forme d'un Couguar, elle bondit dans une direction et inflige des dégâts de zone en atterrissant.",
    "image": "Bushwhack.png"
   },
   {
    "name": "Charge primale / Taillade",
    "description": "Dans sa forme humaine, Nidalee canalise l'esprit du Couguar pour soigner ses alliés et leur conférer temporairement un bonus en vitesse d'attaque. Sous la forme d'un Couguar, elle donne un coup de griffes aux ennemis devant elle.",
    "image": "PrimalSurge.png"
   },
   {
    "name": "Aspect du Couguar",
    "description": "Nidalee prend la forme d'un Couguar, ce qui lui confère de nouvelles compétences.",
    "image": "AspectOfTheCougar.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Nidalee lapin des neiges"
   },
   {
    "num": 2,
    "name": "Nidalee léopard"
   },
   {
    "num": 3,
    "name": "Nidalee servante"
   },
   {
    "num": 4,
    "name": "Pharaon Nidalee"
   },
   {
    "num": 5,
    "name": "Nidalee sorcière"
   },
   {
    "num": 6,
    "name": "Nidalee chasseuse de têtes"
   },
   {
    "num": 7,
    "name": "Nidalee du royaume en guerre"
   },
   {
    "num": 8,
    "name": "Nidalee challenger"
   },
   {
    "num": 9,
    "name": "Super Nidalee intergalactique"
   },
   {
    "num": 11,
    "name": "Nidalee héraut de l'aube"
   },
   {
    "num": 18,
    "name": "Nidalee chasseresse cosmique"
   },
   {
    "num": 27,
    "name": "DWG Nidalee"
   },
   {
    "num": 29,
    "name": "Nidalee du Chant de l'océan"
   },
   {
    "num": 39,
    "name": "Nidamiaou"
   },
   {
    "num": 48,
    "name": "Nidalee La Ilusión"
   },
   {
    "num": 58,
    "name": "Nidalee fleur spirituelle"
   }
  ]
 },
 {
  "id": "Nilah",
  "name": "Nilah",
  "title": "Joie incarnée",
  "partype": "Mana",
  "range": 225,
  "blurb": "Nilah est une guerrière disciplinée originaire d'une contrée lointaine. Elle traque les monstres les plus gigantesques et les plus dangereux pour les affronter et les détruire. Elle a obtenu son pouvoir du démon de la joie, emprisonné il y a bien...",
  "passive": {
   "name": "Joie éternelle",
   "description": "Nilah gagne plus d'expérience quand elle tue des sbires. De plus, elle renforce et partage les soins et boucliers des alliés proches.",
   "image": "NIlahP.png"
  },
  "spells": [
   {
    "name": "Lame fluide",
    "description": "Nilah donne un coup de lame-fouet dans la direction choisie, infligeant des dégâts aux ennemis sur une ligne droite. Cela augmente sa portée d'attaque pendant un court instant.",
    "image": "NilahQ.png"
   },
   {
    "name": "Voile de liesse",
    "description": "Nilah s'enveloppe de brume, ce qui augmente sa vitesse de déplacement et lui permet d'esquiver avec grâce toutes les attaques. Tout allié qu'elle touche pendant la durée de la brume gagne aussi cet effet.",
    "image": "NilahW.png"
   },
   {
    "name": "Torrent",
    "description": "Nilah se rue avec enthousiasme vers sa cible, infligeant des dégâts aux ennemis sur son chemin.",
    "image": "NilahE.png"
   },
   {
    "name": "Apothéose",
    "description": "Faisant gaiement tournoyer sa lame-fouet, Nilah inflige des dégâts aux ennemis qui l'entourent avant de les attirer vers elle.",
    "image": "NilahR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Nilah gardienne des étoiles"
   },
   {
    "num": 11,
    "name": "Nilah de l'assemblée"
   },
   {
    "num": 21,
    "name": "Nilah guerrière d'encre"
   }
  ]
 },
 {
  "id": "Nocturne",
  "name": "Nocturne",
  "title": "Éternel cauchemar",
  "partype": "Mana",
  "range": 125,
  "blurb": "Expression démoniaque des cauchemars qui hantent tous les êtres doués d'intelligence, la chose que l'on nomme Nocturne est devenue une force primordiale du mal. D'aspect liquide, c'est une ombre sans visage, au regard glacial, armée de lames effrayantes...",
  "passive": {
   "name": "Lames d'ombre",
   "description": "Toutes les quelques secondes, la prochaine attaque de Nocturne frappe les ennemis proches, infligeant des dégâts physiques supplémentaires et lui rendant des PV. Les attaques de base de Nocturne réduisent ce délai.",
   "image": "Nocturne_UmbraBlades.png"
  },
  "spells": [
   {
    "name": "Crépuscule",
    "description": "Nocturne projette une lame noire qui inflige des dégâts et laisse une Lueur crépusculaire derrière elle. Les champions ennemis touchés émettent également une Lueur crépusculaire. Quand il est dans la lueur, Nocturne peut traverser les unités et profite d'un bonus en vitesse de déplacement et en dégâts d'attaque.",
    "image": "NocturneDuskbringer.png"
   },
   {
    "name": "Linceul des ténèbres",
    "description": "Nocturne renforce ses lames, ce qui augmente passivement sa vitesse d'attaque. En lançant Linceul des ténèbres, Nocturne se fond dans l'obscurité, ce qui crée une barrière magique capable de bloquer une compétence ennemie et de doubler le bonus passif en vitesse d'attaque en cas de blocage.",
    "image": "NocturneShroudofDarkness.png"
   },
   {
    "name": "Horreur indicible",
    "description": "Nocturne implante un cauchemar dans l'esprit de sa cible, infligeant des dégâts chaque seconde et terrifiant la cible si elle reste à portée pendant toute la durée du sort.",
    "image": "NocturneUnspeakableHorror.png"
   },
   {
    "name": "Paranoïa",
    "description": "Nocturne réduit le champ de vision de tous les champions ennemis et supprime la vision qu'ils ont de leurs alliés. Il peut ensuite se projeter vers un champion ennemi proche.",
    "image": "NocturneParanoia.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Nocturne terreur glaciale"
   },
   {
    "num": 2,
    "name": "Nocturne du Néant"
   },
   {
    "num": 3,
    "name": "Nocturne ravageur"
   },
   {
    "num": 4,
    "name": "Nocturne revenant"
   },
   {
    "num": 5,
    "name": "Nocturne eternum"
   },
   {
    "num": 6,
    "name": "Nocturne spectre maudit"
   },
   {
    "num": 7,
    "name": "Nocturne dieu ancien"
   },
   {
    "num": 16,
    "name": "Nocturne Hextech"
   },
   {
    "num": 17,
    "name": "Nocturne de l'Alliance brisée"
   },
   {
    "num": 26,
    "name": "Nocturne empyréen"
   }
  ]
 },
 {
  "id": "Nunu",
  "name": "Nunu et Willump",
  "title": "Le Garçon et son yéti",
  "partype": "Mana",
  "range": 125,
  "blurb": "Il était une fois un jeune garçon qui voulait prouver qu'il était un héros en tuant un monstre effrayant, mais il découvrit que la créature, un yéti solitaire, avait seulement besoin d'un ami. Rapprochés par une puissance ancienne et un amour partagé...",
  "passive": {
   "name": "Appel de Freljord",
   "description": "Nunu augmente les vitesses d'attaque et de déplacement de Willump et d'un allié proche, et les attaques de base de Willump infligent des dégâts aux ennemis proches de la cible.",
   "image": "NunuPassive.png"
  },
  "spells": [
   {
    "name": "Voracité",
    "description": "Willump mord un sbire, un monstre ou un champion ennemi, lui infligeant d'importants dégâts et récupérant des PV.",
    "image": "NunuQ.png"
   },
   {
    "name": "Boule de neige géante !",
    "description": "Willump crée une boule de neige qui grossit et accélère à mesure qu'il la fait rouler. La boule de neige blesse et projette en l'air les ennemis.",
    "image": "NunuW.png"
   },
   {
    "name": "Rafale de boules de neige",
    "description": "Nunu lance plusieurs boules de neige qui blessent les ennemis. Ensuite, Willump immobilise les champions et les grands monstres qui ont été touchés par une boule de neige.",
    "image": "NunuE.png"
   },
   {
    "name": "Zéro absolu",
    "description": "Nunu et Willump créent un puissant blizzard dans une zone, ce qui ralentit les ennemis et inflige d'importants dégâts à la fin du sort.",
    "image": "NunuR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Nunu et Willump Sasquatch"
   },
   {
    "num": 2,
    "name": "Nunu et Willump du Solstice"
   },
   {
    "num": 3,
    "name": "Nunu et Willump peluche"
   },
   {
    "num": 4,
    "name": "Nunu et Bot Willump"
   },
   {
    "num": 5,
    "name": "Nunu et Willump blindés"
   },
   {
    "num": 6,
    "name": "TPA Nunu et Willump"
   },
   {
    "num": 7,
    "name": "Nunu et Willump zombies"
   },
   {
    "num": 8,
    "name": "Nunu et Willump origami"
   },
   {
    "num": 16,
    "name": "Nunu et Willump astro-groove"
   },
   {
    "num": 26,
    "name": "Nunu et Willump abeille"
   },
   {
    "num": 35,
    "name": "Nunu et Willump paladins cosmiques"
   },
   {
    "num": 44,
    "name": "Nunu et Willump Nuit d'effroi"
   }
  ]
 },
 {
  "id": "Olaf",
  "name": "Olaf",
  "title": "Berzerker",
  "partype": "Mana",
  "range": 125,
  "blurb": "Olaf, avec sa hache et son extraordinaire force de destruction, ne souhaite que mourir au combat. Venu de l'âpre péninsule freljordienne de Lokfar, il a été choqué par une prophétie qui lui prédisait une mort paisible : dans l'esprit de son peuple, une...",
  "passive": {
   "name": "Rage du berzerker",
   "description": "Olaf gagne de la vitesse d'attaque et du vol de vie selon ses PV manquants.",
   "image": "Olaf_Passive.png"
  },
  "spells": [
   {
    "name": "Déchireuse",
    "description": "Olaf lance sa hache à l'endroit ciblé, infligeant des dégâts aux ennemis traversés et réduisant leur armure et leur vitesse de déplacement. Si Olaf ramasse la hache, le délai de récupération de cette compétence est réduit.",
    "image": "OlafAxeThrowCast.png"
   },
   {
    "name": "Force décuplée",
    "description": "Olaf augmente sa vitesse d'attaque et gagne un bouclier.",
    "image": "OlafFrenziedStrikes.png"
   },
   {
    "name": "Frappe sauvage",
    "description": "Olaf attaque avec tant de force qu'il inflige des dégâts physiques bruts non seulement à sa cible, mais aussi à lui-même. Il récupère le coût en PV s'il tue sa cible.",
    "image": "OlafRecklessStrike.png"
   },
   {
    "name": "Ragnarok",
    "description": "Olaf gagne passivement de l'armure et de la résistance magique. Il peut activer cette compétence pour devenir immunisé contre les entraves aussi longtemps qu'il attaque.",
    "image": "OlafRagnarok.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Olaf déchu"
   },
   {
    "num": 2,
    "name": "Olaf des glaces"
   },
   {
    "num": 3,
    "name": "Brolaf"
   },
   {
    "num": 4,
    "name": "Olaf Pentakill"
   },
   {
    "num": 5,
    "name": "Olaf maraudeur"
   },
   {
    "num": 6,
    "name": "Olaf boucher"
   },
   {
    "num": 15,
    "name": "SKT T1 Olaf"
   },
   {
    "num": 16,
    "name": "Olaf tueur de dragons"
   },
   {
    "num": 25,
    "name": "Olaf Sentinelle"
   },
   {
    "num": 35,
    "name": "Olaf Pentakill III : Lost Chapter"
   },
   {
    "num": 44,
    "name": "Olaf infernal"
   }
  ]
 },
 {
  "id": "Orianna",
  "name": "Orianna",
  "title": "Demoiselle mécanique",
  "partype": "Mana",
  "range": 525,
  "blurb": "Autrefois une jeune fille curieuse, de chair et d'os, Orianna est aujourd'hui une merveille de technologie entièrement mécanisée. Elle est tombée gravement malade à la suite d'un accident dans les quartiers inférieurs de Zaun, et son corps défaillant a...",
  "passive": {
   "name": "Remontoir",
   "description": "Les attaques d'Orianna infligent des dégâts magiques supplémentaires. Plus Orianna attaque la même cible, plus les dégâts sont importants.",
   "image": "OriannaPassive.png"
  },
  "spells": [
   {
    "name": "Ordre : Attaque",
    "description": "Orianna ordonne à sa sphère de voler vers une zone cible, infligeant des dégâts magiques aux cibles sur son passage (les dégâts diminuent à chaque cible supplémentaire). La sphère reste ensuite dans la zone cible.",
    "image": "OrianaIzunaCommand.png"
   },
   {
    "name": "Ordre : Dissonance",
    "description": "Orianna ordonne à sa sphère d'émettre une impulsion énergétique, infligeant des dégâts magiques autour de la sphère. Cela crée une zone qui accélère les alliés et ralentit les ennemis.",
    "image": "OrianaDissonanceCommand.png"
   },
   {
    "name": "Ordre : Protection",
    "description": "Orianna ordonne à sa sphère d'aller se fixer sur un champion allié pour lui octroyer un bouclier, infligeant des dégâts magiques aux ennemis sur son passage. La sphère augmente aussi l'armure et la résistance magique du champion sur lequel elle est fixée.",
    "image": "OrianaRedactCommand.png"
   },
   {
    "name": "Ordre : Onde de choc",
    "description": "Orianna ordonne à sa sphère d'émettre une onde de choc, infligeant des dégâts magiques et projetant les ennemis proches vers la sphère après un bref délai.",
    "image": "OrianaDetonateCommand.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Orianna gothique"
   },
   {
    "num": 2,
    "name": "Orianna du chaos"
   },
   {
    "num": 3,
    "name": "Orianna assassin"
   },
   {
    "num": 4,
    "name": "TPA Orianna"
   },
   {
    "num": 5,
    "name": "Orianna merveille hivernale"
   },
   {
    "num": 6,
    "name": "Orianna cœur-de-cible"
   },
   {
    "num": 7,
    "name": "Orianna du pulsar sombre"
   },
   {
    "num": 8,
    "name": "Orianna héroïne de guerre"
   },
   {
    "num": 11,
    "name": "Orianna bouée gonflable"
   },
   {
    "num": 20,
    "name": "Orianna abeille"
   },
   {
    "num": 29,
    "name": "Orianna gardienne des étoiles"
   },
   {
    "num": 38,
    "name": "T1 Orianna"
   },
   {
    "num": 40,
    "name": "Orianna légende transcendée"
   }
  ]
 },
 {
  "id": "Ornn",
  "name": "Ornn",
  "title": "Dieu de la forge volcanique",
  "partype": "Mana",
  "range": 175,
  "blurb": "Ornn est le demi-dieu de la forge et de l'artisanat à Freljord. Avec comme seule compagne la solitude, il travaille dans sa forge enfouie au plus profond des cavernes de lave de l'Âtre-foyer. C'est là qu'il fond et purifie les métaux nécessaires à la...",
  "passive": {
   "name": "Forgeron ambulant",
   "description": "Ornn augmente tous ses bonus d'armure et de résistance magique. Ornn peut dépenser des PO pour forger des objets non consommables n'importe où sur la carte. De plus, il peut créer des chefs-d'œuvre pour ses alliés ou lui-même.",
   "image": "OrnnP.png"
  },
  "spells": [
   {
    "name": "Fracture magmatique",
    "description": "Ornn frappe le sol, créant une fissure qui blesse et ralentit les ennemis touchés. Après un court délai, une colonne de lave se forme au bout de la fissure.",
    "image": "OrnnQ.png"
   },
   {
    "name": "Fournaise",
    "description": "Ornn avance en crachant des flammes. Les ennemis touchés par la dernière flamme deviennent fragiles.",
    "image": "OrnnW.png"
   },
   {
    "name": "Ruée ardente",
    "description": "Ornn fonce dans une direction en infligeant des dégâts aux ennemis qu'il traverse. Si Ornn percute un terrain pendant la ruée, l'impact crée une onde de choc autour de lui qui blesse et projette en l'air les ennemis.",
    "image": "OrnnE.png"
   },
   {
    "name": "Appel du dieu de la forge",
    "description": "Ornn invoque un énorme élémentaire à l'endroit ciblé. Cet élémentaire se déplace ensuite vers Ornn, de plus en plus vite. Les ennemis écrasés par l'élémentaire subissent des dégâts, sont ralentis et deviennent fragiles. Ornn peut relancer cette compétence pour se ruer vers l'élémentaire, le réorientant selon la direction de la collision. L'élémentaire redirigé projette en l'air les ennemis qu'il touche, en infligeant les mêmes dégâts qu'avant et en appliquant de nouveau l'effet Fragilité.",
    "image": "OrnnR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Fulguro Ornn"
   },
   {
    "num": 2,
    "name": "Ornn sylvestre"
   },
   {
    "num": 11,
    "name": "Ornn astro-groove"
   },
   {
    "num": 20,
    "name": "Ornn tchou-tchou"
   },
   {
    "num": 29,
    "name": "Ornn Aegis Frame"
   }
  ]
 },
 {
  "id": "Pantheon",
  "name": "Pantheon",
  "title": "Lance éternelle",
  "partype": "Mana",
  "range": 175,
  "blurb": "Autrefois l'hôte réticent de la Manifestation de la Guerre, Atreus a survécu à la mort de la puissance céleste qui l'habitait, refusant de succomber au coup qui arracha les étoiles mêmes des cieux. Avec le temps, il apprit à accepter le pouvoir de sa...",
  "passive": {
   "name": "Ardeur mortelle",
   "description": "Après un certain nombre de compétences ou d'attaques, la prochaine compétence de Pantheon est renforcée.",
   "image": "Pantheon_Passive.png"
  },
  "spells": [
   {
    "name": "Lance astrale",
    "description": "Pantheon donne un coup de lance ou jette sa lance dans la direction choisie.",
    "image": "PantheonQ.png"
   },
   {
    "name": "Assaut martial",
    "description": "Pantheon se rue sur une cible, l'étourdissant et lui infligeant des dégâts.",
    "image": "PantheonW.png"
   },
   {
    "name": "Égide impénétrable",
    "description": "Pantheon lève son bouclier, devenant invulnérable aux attaques auxquelles il fait face, et donne des coups de lance en succession rapide.",
    "image": "PantheonE.png"
   },
   {
    "name": "Météore",
    "description": "Pantheon rassemble ses forces pour sauter dans les airs, puis il atterrit tel un météore à l'endroit choisi.",
    "image": "PantheonR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Pantheon myrmidon"
   },
   {
    "num": 2,
    "name": "Pantheon impitoyable"
   },
   {
    "num": 3,
    "name": "Persée Pantheon"
   },
   {
    "num": 4,
    "name": "Full Metal Pantheon"
   },
   {
    "num": 5,
    "name": "Pantheon dace"
   },
   {
    "num": 6,
    "name": "Pantheon tueur de dragons"
   },
   {
    "num": 7,
    "name": "Pantheon tueur de zombies"
   },
   {
    "num": 8,
    "name": "Pantheon boulanger"
   },
   {
    "num": 16,
    "name": "Pantheon Pulsefire"
   },
   {
    "num": 25,
    "name": "Pantheon déchu"
   },
   {
    "num": 26,
    "name": "Pantheon céleste prestige"
   },
   {
    "num": 36,
    "name": "Pantheon conquérant de cendres"
   },
   {
    "num": 38,
    "name": "Pantheon de la Chasse éternelle"
   }
  ]
 },
 {
  "id": "Poppy",
  "name": "Poppy",
  "title": "Gardienne du marteau",
  "partype": "Mana",
  "range": 125,
  "blurb": "Runeterra ne manque pas de braves champions, mais peu peuvent se targuer d'être aussi tenaces que Poppy. Armée du légendaire marteau d'Orlon, faisant deux fois sa taille, cette yordle déterminée cherche depuis d'innombrables années le « héros de...",
  "passive": {
   "name": "Ambassadrice de fer",
   "description": "Poppy lance son écu et le fait rebondir sur sa cible. Poppy peut le ramasser pour obtenir un bouclier temporaire.",
   "image": "Poppy_Passive.png"
  },
  "spells": [
   {
    "name": "Commotion",
    "description": "Poppy balance son marteau, infligeant des dégâts et créant une zone qui ralentira les ennemis et explosera après un délai.",
    "image": "PoppyQ.png"
   },
   {
    "name": "Présence immuable",
    "description": "Poppy obtient passivement de l'armure et de la résistance magique. Ce bonus augmente quand il lui reste peu de PV. Poppy peut activer Présence immuable pour augmenter sa vitesse de déplacement et arrêter les ruées ennemies autour d'elle. Si elle arrête une ruée, l'ennemi est ralenti et inerte.",
    "image": "PoppyW.png"
   },
   {
    "name": "Charge héroïque",
    "description": "Poppy charge la cible et la repousse. Si la cible est repoussée contre un mur, elle est étourdie.",
    "image": "PoppyE.png"
   },
   {
    "name": "Verdict de la gardienne",
    "description": "Poppy canalise un coup de marteau qui projette les ennemis très loin.",
    "image": "PoppyR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Poppy noxienne"
   },
   {
    "num": 2,
    "name": "Lollipoppy"
   },
   {
    "num": 3,
    "name": "Poppy forgeron"
   },
   {
    "num": 4,
    "name": "Poppy de son"
   },
   {
    "num": 5,
    "name": "Poppy royale"
   },
   {
    "num": 6,
    "name": "Poppy chevalier rouge"
   },
   {
    "num": 7,
    "name": "Poppy gardienne des étoiles"
   },
   {
    "num": 14,
    "name": "Poppy faon des neiges"
   },
   {
    "num": 15,
    "name": "Poppy Hextech"
   },
   {
    "num": 16,
    "name": "Poppy astronaute"
   },
   {
    "num": 24,
    "name": "Poppy sorcière"
   },
   {
    "num": 33,
    "name": "Poppy Café Chouchous"
   },
   {
    "num": 42,
    "name": "Poppy pyrotechnicienne"
   }
  ]
 },
 {
  "id": "Pyke",
  "name": "Pyke",
  "title": "Éventreur des abysses",
  "partype": "Mana",
  "range": 150,
  "blurb": "Harponneur renommé des quais-abattoirs de Bilgewater, Pyke aurait dû trouver la mort dans le ventre d'une énorme créature marine… et pourtant, il est revenu. À présent, il écume les ruelles sombres de son ancien port d'attache, utilisant ses dons...",
  "passive": {
   "name": "Don des noyés",
   "description": "Quand Pyke n'est pas vu par les ennemis, il régénère les dégâts que les champions lui ont récemment infligés. Par ailleurs, Pyke ne peut pas augmenter ses PV max ; tous ses PV supplémentaires sont convertis en dégâts d'attaque.",
   "image": "PykePassive.png"
  },
  "spells": [
   {
    "name": "Harponnage",
    "description": "Pyke poignarde un ennemi devant lui ou attire un ennemi vers lui.",
    "image": "PykeQ.png"
   },
   {
    "name": "Plongée spectrale",
    "description": "Pyke se camoufle et obtient un important bonus en vitesse de déplacement qui diminue sur la durée.",
    "image": "PykeW.png"
   },
   {
    "name": "Ressac fantôme",
    "description": "Pyke fonce dans une direction et laisse derrière lui un fantôme de noyé qui reviendra vers lui en étourdissant les champions ennemis sur son passage.",
    "image": "PykeE.png"
   },
   {
    "name": "Exécution abyssale",
    "description": "Pyke fonce sur les ennemis qui ont peu de PV et les exécute, ce qui lui permet de relancer ce sort et d'octroyer des PO supplémentaires à un allié qui l'assiste.",
    "image": "PykeR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Pyke spectre des sables"
   },
   {
    "num": 9,
    "name": "Pyke lune de sang"
   },
   {
    "num": 16,
    "name": "PROJET : Pyke"
   },
   {
    "num": 25,
    "name": "Pyke psychoguerrier"
   },
   {
    "num": 34,
    "name": "Pyke Sentinelle"
   },
   {
    "num": 44,
    "name": "Pyke chevalier de cendres"
   },
   {
    "num": 45,
    "name": "Pyke empyréen"
   },
   {
    "num": 53,
    "name": "Pyke combattant spirituel"
   },
   {
    "num": 54,
    "name": "Pyke combattant spirituel prestige"
   },
   {
    "num": 64,
    "name": "Pyke Nuit d'effroi"
   },
   {
    "num": 74,
    "name": "Pyke guerrier d'encre"
   },
   {
    "num": 75,
    "name": "T1 Pyke"
   }
  ]
 },
 {
  "id": "Qiyana",
  "name": "Qiyana",
  "title": "Impératrice des éléments",
  "partype": "Mana",
  "range": 150,
  "blurb": "Dans la ville d'Ixaocan, perdue dans la jungle, Qiyana complote pour obtenir au prix du sang le siège révéré des Yun Tal. Dernière dans l'ordre de la succession, elle affronte ceux qui sont sur son chemin avec une absolue confiance en elle et une...",
  "passive": {
   "name": "Privilège royal",
   "description": "La première compétence ou attaque de base de Qiyana contre un ennemi inflige des dégâts supplémentaires.",
   "image": "Qiyana_Passive.png"
  },
  "spells": [
   {
    "name": "Courroux élémentaire/Lame d'Ixtal",
    "description": "Qiyana frappe avec son arme, infligeant des dégâts et un effet supplémentaire selon son élément.",
    "image": "QiyanaQ.png"
   },
   {
    "name": "Terraforce",
    "description": "Qiyana se rue vers la zone ciblée et enchante son arme avec un élément. Ses attaques et ses compétences infligent des dégâts supplémentaires quand son arme est enchantée.",
    "image": "QiyanaW.png"
   },
   {
    "name": "Audace",
    "description": "Qiyana se rue sur un ennemi et lui inflige des dégâts.",
    "image": "QiyanaE.png"
   },
   {
    "name": "Tour de force suprême",
    "description": "Qiyana envoie une onde de choc qui provoque une explosion en touchant un élément, ce qui étourdit et blesse les ennemis proches.",
    "image": "QiyanaR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Qiyana boss de combat"
   },
   {
    "num": 2,
    "name": "True Damage Qiyana"
   },
   {
    "num": 10,
    "name": "True Damage Qiyana prestige"
   },
   {
    "num": 11,
    "name": "Qiyana reine du combat"
   },
   {
    "num": 20,
    "name": "Qiyana électrolame"
   },
   {
    "num": 21,
    "name": "True Damage Qiyana prestige (2022)"
   },
   {
    "num": 30,
    "name": "Qiyana impératrice lunaire"
   },
   {
    "num": 40,
    "name": "Qiyana La Ilusión"
   },
   {
    "num": 50,
    "name": "Qiyana de l'Académie du combat prestige"
   },
   {
    "num": 51,
    "name": "True Damage Know My Name Qiyana"
   }
  ]
 },
 {
  "id": "Quinn",
  "name": "Quinn",
  "title": "Ailes de Demacia",
  "partype": "Mana",
  "range": 525,
  "blurb": "Quinn est un chevalier-éclaireur d'élite de Demacia qui se spécialise dans les missions d'infiltration en territoire ennemi. Avec son aigle de légende, Valor, elle forme un duo inséparable dont les proies rendent souvent l'âme avant même de comprendre...",
  "passive": {
   "name": "Busard",
   "description": "Valor, l'aigle demacien de Quinn, marque périodiquement des ennemis avec Busard. La première attaque de base de Quinn contre une cible marquée par le Busard inflige des dégâts physiques bonus.",
   "image": "Quinn_Passive.png"
  },
  "spells": [
   {
    "name": "Assaut aveuglant",
    "description": "Quinn fait appel à Valor pour marquer un ennemi et limiter sa vision avant de blesser tous les ennemis proches.",
    "image": "QuinnQ.png"
   },
   {
    "name": "Œil d'aigle",
    "description": "Confère passivement à Quinn de la vitesse d'attaque et de la vitesse de déplacement après qu'elle a attaqué une cible marquée par Busard. Activez pour que Valor révèle une grande zone à proximité.",
    "image": "QuinnW.png"
   },
   {
    "name": "Salto",
    "description": "Quinn charge un ennemi, lui infligeant des dégâts physiques et réduisant sa vitesse de déplacement. Après avoir atteint sa cible, elle prend appui sur celle-ci, l'interrompt brièvement et se projette en arrière sur une distance équivalente à sa portée d'attaque max.",
    "image": "QuinnE.png"
   },
   {
    "name": "En territoire ennemi",
    "description": "Quinn et Valor s'unissent pour voler à grande vitesse. Mettre fin à la compétence lance Volée fatale, qui inflige des dégâts aux ennemis proches et marque les champions avec Busard.",
    "image": "QuinnR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Quinn phénix"
   },
   {
    "num": 2,
    "name": "Quinn éclaireur pastel"
   },
   {
    "num": 3,
    "name": "Quinn corsaire"
   },
   {
    "num": 4,
    "name": "Quinn cœur-de-cible"
   },
   {
    "num": 5,
    "name": "Quinn purificatrice"
   },
   {
    "num": 14,
    "name": "Quinn gardienne des étoiles"
   },
   {
    "num": 24,
    "name": "PROJET : Quinn"
   }
  ]
 },
 {
  "id": "Rakan",
  "name": "Rakan",
  "title": "Charmeur",
  "partype": "Mana",
  "range": 300,
  "blurb": "Aussi lunatique qu'il est charmeur, Rakan est un trublion vastaya tristement célèbre, et le plus grand danseur guerrier de l'histoire de la tribu Lhotla. Pour les humains qui vivent dans les hautes terres d'Ionia, son nom est depuis longtemps synonyme...",
  "passive": {
   "name": "Plumes enchantées",
   "description": "Rakan gagne périodiquement un bouclier.",
   "image": "Rakan_P.png"
  },
  "spells": [
   {
    "name": "Rémige rayonnante",
    "description": "Rakan tire une plume magique qui inflige des dégâts magiques. Frapper un champion ou un monstre épique permet à Rakan de soigner ses alliés.",
    "image": "RakanQ.png"
   },
   {
    "name": "Entrée triomphale",
    "description": "Rakan fonce vers l'endroit ciblé, projetant en l'air les ennemis proches de son point d'arrivée.",
    "image": "RakanW.png"
   },
   {
    "name": "Valse guerrière",
    "description": "Rakan s'envole vers un champion allié en lui octroyant un bouclier. La compétence peut être relancée sans coût pendant un court instant.",
    "image": "RakanE.png"
   },
   {
    "name": "Danse ultime",
    "description": "Rakan augmente sa vitesse de déplacement, charme les ennemis touchés et leur inflige des dégâts magiques.",
    "image": "RakanR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Rakan de l'aube cosmique"
   },
   {
    "num": 2,
    "name": "Rakan cœur tendre"
   },
   {
    "num": 3,
    "name": "SSG Rakan"
   },
   {
    "num": 4,
    "name": "iG Rakan"
   },
   {
    "num": 5,
    "name": "Rakan gardien des étoiles"
   },
   {
    "num": 9,
    "name": "Rakan sylvestre"
   },
   {
    "num": 18,
    "name": "Rakan des arcanes"
   },
   {
    "num": 27,
    "name": "Rakan de l'Alliance brisée"
   },
   {
    "num": 36,
    "name": "Rakan gardien des étoiles repenti"
   },
   {
    "num": 37,
    "name": "Rakan dracomancien"
   },
   {
    "num": 38,
    "name": "Rakan dracomancien prestige"
   },
   {
    "num": 47,
    "name": "Rakan de l'Académie du combat"
   }
  ]
 },
 {
  "id": "Rammus",
  "name": "Rammus",
  "title": "Tatou blindé",
  "partype": "Mana",
  "range": 125,
  "blurb": "Beaucoup l'idolâtrent, certains le méprisent, mais tous restent perplexes devant l'énigmatique Rammus. Protégé par une carapace cloutée, il inspire des théories de plus en plus variées sur ses origines : demi-dieu, oracle, simple bête transformée par la...",
  "passive": {
   "name": "Carapace cloutée",
   "description": "Rammus gagne des dégâts d'attaque bonus en fonction de son armure et de sa résistance magique.",
   "image": "Armordillo_ScavengeArmor.png"
  },
  "spells": [
   {
    "name": "Démolisseur",
    "description": "Rammus fonce comme une balle vers les ennemis, infligeant des dégâts et ralentissant les cibles touchées.",
    "image": "PowerBall.png"
   },
   {
    "name": "Boule défensive",
    "description": "Rammus prend une posture défensive. Son armure et sa résistance magique sont grandement augmentées et il renvoie des dégâts aux ennemis qui l'attaquent.",
    "image": "DefensiveBallCurl.png"
   },
   {
    "name": "Provocation frénétique",
    "description": "Rammus provoque un champion ennemi ou un monstre, l'obligeant à s'acharner contre lui.",
    "image": "PuncturingTaunt.png"
   },
   {
    "name": "Frappe ascendante",
    "description": "Rammus bondit dans les airs et retombe violemment à l'endroit ciblé, ce qui inflige des dégâts magiques et ralentit les ennemis. Si Frappe ascendante est lancée alors que Démolisseur est actif, les ennemis près du centre de la zone sont également projetés dans les airs.",
    "image": "Tremors2.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Roi Rammus"
   },
   {
    "num": 2,
    "name": "Rammus de chrome"
   },
   {
    "num": 3,
    "name": "Rammus fondu"
   },
   {
    "num": 4,
    "name": "Rammus de Freljord"
   },
   {
    "num": 5,
    "name": "Rammus ninja"
   },
   {
    "num": 6,
    "name": "Full Metal Rammus"
   },
   {
    "num": 7,
    "name": "Rammus gardien des sables"
   },
   {
    "num": 8,
    "name": "Rammus libéro"
   },
   {
    "num": 16,
    "name": "Rammus Hextech"
   },
   {
    "num": 17,
    "name": "Rammus astronaute"
   },
   {
    "num": 26,
    "name": "Rammus durian"
   },
   {
    "num": 35,
    "name": "Baron Rammus"
   }
  ]
 },
 {
  "id": "RekSai",
  "name": "Rek'Sai",
  "title": "Traqueuse du Néant",
  "partype": "Rage",
  "range": 175,
  "blurb": "Rek'Sai est une créature prédatrice – la plus imposante et la plus féroce de son espèce – qui se déplace sous terre pour surprendre ses proies. Sa faim insatiable a ravagé des régions entières de Shurima à l'époque où cet empire était encore florissant...",
  "passive": {
   "name": "Fureur des Xer'Sai",
   "description": "Rek'Sai génère de la Fureur avec ses attaques et quand elle frappe un ennemi avec une compétence de base. Quand elle est enfouie, elle consomme sa Fureur pour récupérer ses PV.",
   "image": "RekSai_Passive.png"
  },
  "spells": [
   {
    "name": "Courroux de la reine/Sondeur explosif",
    "description": "Les 3 prochaines attaques de base de Rek'Sai infligent des dégâts physiques bonus aux ennemis proches. Enfouie, Rek'Sai tire un projectile chargé en énergie du Néant qui inflige des dégâts aux ennemis touchés, en plus de les révéler.",
    "image": "RekSaiQ.png"
   },
   {
    "name": "Enfouissement/Jaillissement",
    "description": "Rek'Sai plonge sous terre, gagnant de nouvelles compétences et augmentant sa vitesse de déplacement. La portée de sa vision est réduite et elle ne peut plus lancer d'attaque de base. Enfouie, Rek'Sai peut utiliser Jaillissement pour projeter en l'air et blesser les ennemis proches.",
    "image": "RekSaiW.png"
   },
   {
    "name": "Morsure féroce/Tunnel",
    "description": "Rek'Sai mord sa cible, infligeant des dégâts physiques, ou des dégâts bruts bonus si sa jauge de Fureur est pleine. Enfouie, Rek'Sai crée un tunnel durable et réutilisable. Les ennemis peuvent le détruire en se tenant sur l'une des entrées.",
    "image": "RekSaiE.png"
   },
   {
    "name": "Rush du Néant",
    "description": "Rek'Sai marque passivement ses cibles en leur infligeant des dégâts. Elle peut activer cette compétence pour devenir brièvement impossible à cibler et bondir sur une cible marquée, infligeant d'importants dégâts selon les PV max de cette cible.",
    "image": "RekSaiR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Rek'Sai eternum"
   },
   {
    "num": 2,
    "name": "Requ'Sai"
   },
   {
    "num": 9,
    "name": "Rek'Sai des glaces noires"
   },
   {
    "num": 17,
    "name": "Rek'Sai sylvestre"
   },
   {
    "num": 26,
    "name": "Rek'Sai primordienne"
   }
  ]
 },
 {
  "id": "Rell",
  "name": "Rell",
  "title": "Cavalière de fer",
  "partype": "Mana",
  "range": 175,
  "blurb": "Changée en arme vivante par les expériences brutales de l'académie de la Rose noire, Rell est aujourd'hui déterminée à détruire Noxus. Son enfance a été particulièrement horrible ; on lui a fait subir des choses atroces afin de perfectionner ses...",
  "passive": {
   "name": "Mise en pièces",
   "description": "Les attaques et les compétences de Rell infligent des dégâts magiques bonus et volent de l'armure et de la résistance magique à l'impact.",
   "image": "RellP.png"
  },
  "spells": [
   {
    "name": "Frappe dislocatrice",
    "description": "Rell inflige des dégâts magiques aux unités sur une ligne, brisant leurs boucliers et les étourdissant.",
    "image": "RellQ.png"
   },
   {
    "name": "Ferromancie : Descendre en piqué",
    "description": "À cheval : Rell descend de cheval et s'abat au sol dans son armure, projetant dans les airs les ennemis et gagnant un solide bouclier. À pied, elle gagne de l'armure, de la résistance magique, de la vitesse d'attaque et de la portée d'attaque, mais elle est ralentie. À pied : Rell recrée son destrier, gagnant un bref bonus de vitesse et projetant dans les airs le prochain ennemi qu'elle attaque.",
    "image": "RellW_Dismount.png"
   },
   {
    "name": "Joute endiablée",
    "description": "Passive : Rell gagne de la vitesse de déplacement en dehors des combats. Active : Rell et un allié gagnent de la vitesse de déplacement croissante. Ce bonus est doublé en direction des ennemis et quand Rell et son allié se dirigent l'un vers l'autre. La prochaine attaque de Rell provoquera une explosion, infligeant des dégâts magiques.",
    "image": "RellE.png"
   },
   {
    "name": "Tempête magnétique",
    "description": "Rell explose en une fureur magnétique, attirant violemment les ennemis proches. Elle attire ensuite continuellement les ennemis proches pendant un bref instant, leur infligeant des dégâts magiques sur la durée.",
    "image": "RellR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Rell reine du combat"
   },
   {
    "num": 10,
    "name": "Rell gardienne des étoiles"
   },
   {
    "num": 20,
    "name": "Rell de l'Ouest"
   },
   {
    "num": 30,
    "name": "Rell arénaire"
   }
  ]
 },
 {
  "id": "Renata",
  "name": "Renata Glasc",
  "title": "Baronne de la chimie",
  "partype": "Mana",
  "range": 550,
  "blurb": "Renata Glasc s'extirpa des cendres de sa maison natale avec son nom et les recherches alchimiques de ses parents pour seules possessions. Au cours des décennies suivantes, elle devint la Baronne de la chimie la plus riche de Zaun et un génie des...",
  "passive": {
   "name": "Pression",
   "description": "Les attaques de Renata infligent des dégâts supplémentaires et marquent les ennemis. Les alliés de Renata peuvent infliger des dégâts supplémentaires aux ennemis marqués.",
   "image": "Renata_P.png"
  },
  "spells": [
   {
    "name": "Poignée de main",
    "description": "Renata tire un projectile qui immobilise le premier ennemi touché. Elle peut réactiver cette compétence pour lancer cet ennemi dans une direction.",
    "image": "RenataQ.png"
   },
   {
    "name": "Patronage",
    "description": "Renata renforce un champion allié ; elle retarde sa mort et lui permet même de survivre s'il participe à l'élimination d'un champion.",
    "image": "RenataW.png"
   },
   {
    "name": "Programme de fidélité",
    "description": "Renata tire deux projectiles techno-chimiques, octroyant un bouclier à ses alliés et infligeant des dégâts ainsi qu'un ralentissement aux ennemis touchés.",
    "image": "RenataE.png"
   },
   {
    "name": "Prise de contrôle hostile",
    "description": "Renata envoie un nuage de produits chimiques, rendant fous furieux tous les ennemis touchés.",
    "image": "RenataR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Amirale Glasc"
   },
   {
    "num": 10,
    "name": "Renata Glasc Nuit d'effroi"
   },
   {
    "num": 20,
    "name": "Renata Glasc La Ilusión"
   },
   {
    "num": 21,
    "name": "Renata Glasc La Ilusión prestige"
   },
   {
    "num": 31,
    "name": "Renata Glasc bal masqué de la Rose noire"
   }
  ]
 },
 {
  "id": "Renekton",
  "name": "Renekton",
  "title": "Dévoreur des sables",
  "partype": "Fureur",
  "range": 125,
  "blurb": "Originaire du désert brûlant de Shurima, Renekton est un Transfiguré terrifiant animé par la rage. Il était autrefois le guerrier le plus respecté de l'empire de Shurima, dont il avait mené les armées vers la victoire à maintes reprises. Cependant...",
  "passive": {
   "name": "Règne de la colère",
   "description": "Les attaques de Renekton génèrent de la Fureur, et encore plus quand il lui reste peu de PV. Cette Fureur peut renforcer ses compétences en leur conférant des effets supplémentaires.",
   "image": "Renekton_Passive.png"
  },
  "spells": [
   {
    "name": "Destruction des faibles",
    "description": "Renekton lance une attaque circulaire, infligeant des dégâts physiques modérés à tous les ennemis qui l'entourent et se soignant d'un montant égal à une petite portion des dégâts infligés. S'il a plus de 50 pts de Fureur, les dégâts et les soins augmentent.",
    "image": "RenektonCleave.png"
   },
   {
    "name": "Prédateur impitoyable",
    "description": "Renekton frappe deux fois la cible en infligeant des dégâts physiques modérés et en l'étourdissant pendant 0.75 sec. Si Renekton a plus de 50 pts de Fureur, il frappe la cible trois fois, détruisant instantanément tout bouclier anti-dégâts se trouvant sur elle, lui infligeant de lourds dégâts physiques et l'étourdissant pendant 1.5 sec.",
    "image": "RenektonPreExecute.png"
   },
   {
    "name": "Tranche et coupe",
    "description": "Renekton charge et inflige des dégâts à toutes les unités sur son chemin. S'il a plus de 50 pts de Fureur, Renekton inflige des dégâts supplémentaires et réduit l'armure des unités touchées.",
    "image": "RenektonSliceAndDice.png"
   },
   {
    "name": "Dominus",
    "description": "Renekton prend sa Forme de tyran et profite de PV supplémentaires ; il inflige également des dégâts à tous les ennemis qui l'entourent. Tant qu'il est en Forme de tyran, Renekton gagne périodiquement de la Fureur.",
    "image": "RenektonReignOfTheTyrant.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Renekton galactique"
   },
   {
    "num": 2,
    "name": "Renekton aborigène"
   },
   {
    "num": 3,
    "name": "Renekton sanguinaire"
   },
   {
    "num": 4,
    "name": "Renekton des Guerres runiques"
   },
   {
    "num": 5,
    "name": "Renekton de la terre brûlée"
   },
   {
    "num": 6,
    "name": "Renekton maître nageur"
   },
   {
    "num": 7,
    "name": "Renekton préhistorique"
   },
   {
    "num": 8,
    "name": "SKT T1 Renekton"
   },
   {
    "num": 9,
    "name": "Renekton jouet"
   },
   {
    "num": 17,
    "name": "Renekton Hextech"
   },
   {
    "num": 18,
    "name": "Renekton des glaces noires"
   },
   {
    "num": 26,
    "name": "PROJET : Renekton"
   },
   {
    "num": 33,
    "name": "Renekton héraut de l'aube"
   },
   {
    "num": 42,
    "name": "Renekton des Worlds 2023"
   },
   {
    "num": 48,
    "name": "Renekton guerrier d'encre"
   }
  ]
 },
 {
  "id": "Rengar",
  "name": "Rengar",
  "title": "Fier traqueur",
  "partype": "Férocité",
  "range": 125,
  "blurb": "Rengar est un féroce Vastaya chasseur de trophées qui ne vit que pour le frisson de la traque et de l'élimination des proies les plus dangereuses. Il parcourt le monde à la recherche des bêtes les plus féroces, et surtout de Kha'Zix, la créature du...",
  "passive": {
   "name": "Prédateur invisible",
   "description": "Quand Rengar est dans les hautes herbes, son attaque de base le fait bondir sur un ennemi. Rengar génère de la Férocité chaque fois qu'il lance une compétence. Au maximum de Férocité, sa prochaine compétence est renforcée. Tuer des champions ennemis ajoute des trophées au Collier de dents de Rengar, ce qui augmente ses dégâts d'attaque.",
   "image": "Rengar_P.png"
  },
  "spells": [
   {
    "name": "Esprit sauvage",
    "description": "La prochaine attaque de Rengar poignarde brutalement sa cible pour lui infliger des dégâts bonus. Férocité : inflige encore plus de dégâts et augmente la vitesse d'attaque de Rengar.",
    "image": "RengarQ.png"
   },
   {
    "name": "Rugissement",
    "description": "Rengar émet un rugissement qui inflige des dégâts aux ennemis et lui permet de récupérer des PV équivalents à une partie des dégâts qu'il a subis récemment. Férocité : brise également les effets de contrôle de foule.",
    "image": "RengarW.png"
   },
   {
    "name": "Bolas",
    "description": "Rengar lance des bolas, ralentissant la première cible touchée pendant un court instant. Férocité : immobilise la cible.",
    "image": "RengarE.png"
   },
   {
    "name": "Chasseur-né",
    "description": "Rengar fait appel à tous ses sens de prédateur. Il se camoufle et révèle le champion ennemi le plus proche à une très longue distance. Pendant Chasseur-né, Rengar gagne de la vitesse de déplacement, peut bondir sur l'ennemi traqué sans avoir à être dans les hautes herbes et réduit l'armure de sa cible.",
    "image": "RengarR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Rengar chasseur de têtes"
   },
   {
    "num": 2,
    "name": "Rengar chasseur nocturne"
   },
   {
    "num": 3,
    "name": "SSW Rengar"
   },
   {
    "num": 8,
    "name": "Mecha Rengar"
   },
   {
    "num": 15,
    "name": "Rengar joli matou"
   },
   {
    "num": 23,
    "name": "Rengar gardien des sables"
   },
   {
    "num": 30,
    "name": "Rengar Sentinelle"
   },
   {
    "num": 40,
    "name": "Rengar ville démoniaque"
   },
   {
    "num": 49,
    "name": "Rengar héros de guerre"
   }
  ]
 },
 {
  "id": "Riven",
  "name": "Riven",
  "title": "Exilée brisée",
  "partype": "Aucune",
  "range": 125,
  "blurb": "Autrefois soldat d'un régiment de Noxus, Riven est désormais expatriée dans un pays qu'elle avait elle-même tenté d'envahir. Elle s'est naguère élevée dans la hiérarchie grâce à sa force de conviction et à son efficacité brutale : sa récompense fut de...",
  "passive": {
   "name": "Lame runique",
   "description": "Les compétences de Riven chargent sa lame, ce qui permet à ses attaques de base d'infliger des dégâts supplémentaires en consommant des charges.",
   "image": "RivenRunicBlades.png"
  },
  "spells": [
   {
    "name": "Ailes brisées",
    "description": "Riven se déchaîne et lance une série de coups. Cette compétence peut être réactivée trois fois pendant une courte période et le troisième coup repousse les ennemis proches.",
    "image": "RivenTriCleave.png"
   },
   {
    "name": "Décharge de ki",
    "description": "Riven lance une décharge de ki, blessant et étourdissant les ennemis proches.",
    "image": "RivenMartyr.png"
   },
   {
    "name": "Bravoure",
    "description": "Riven avance sur une courte distance et bloque des dégâts.",
    "image": "RivenFeint.png"
   },
   {
    "name": "Lame de l'exilée",
    "description": "Riven renforce son arme avec de l'énergie, augmentant ses dégâts d'attaque et sa portée. Pendant la durée de cet effet, Riven peut utiliser une fois Taillade du vent, une puissante attaque à distance.",
    "image": "RivenFengShuiEngine.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Riven repentie"
   },
   {
    "num": 2,
    "name": "Riven Némésis"
   },
   {
    "num": 3,
    "name": "Riven lapin de combat"
   },
   {
    "num": 4,
    "name": "Riven des Worlds 2012"
   },
   {
    "num": 5,
    "name": "Riven lame du dragon"
   },
   {
    "num": 6,
    "name": "Riven arcade"
   },
   {
    "num": 7,
    "name": "Riven des Worlds 2012 ravivée"
   },
   {
    "num": 16,
    "name": "Riven héraut de l'aube"
   },
   {
    "num": 18,
    "name": "Riven Pulsefire"
   },
   {
    "num": 20,
    "name": "Riven à l'épée vaillante"
   },
   {
    "num": 22,
    "name": "Riven à l'épée vaillante prestige"
   },
   {
    "num": 23,
    "name": "Riven fleur spirituelle"
   },
   {
    "num": 34,
    "name": "Riven Sentinelle"
   },
   {
    "num": 44,
    "name": "Riven super lapin de combat"
   },
   {
    "num": 45,
    "name": "Riven à l'épée vaillante prestige (2022)"
   },
   {
    "num": 55,
    "name": "Riven de l'Alliance brisée"
   },
   {
    "num": 63,
    "name": "Riven embuscade férale"
   },
   {
    "num": 73,
    "name": "Riven héroïne de guerre"
   }
  ]
 },
 {
  "id": "Rumble",
  "name": "Rumble",
  "title": "Menace mécanisée",
  "partype": "Vapeur",
  "range": 125,
  "blurb": "Rumble est un jeune inventeur soupe au lait. Ne disposant que de ses deux mains et d'une pile de ferraille, le yordle au tempérament de feu se fabriqua une colossale armure mécanique, dotée d'un arsenal de harpons électrifiés et de roquettes...",
  "passive": {
   "name": "Titan de bric-à-brac",
   "description": "Chaque compétence lancée par Rumble augmente sa Vapeur. Quand Rumble atteint 50% de Vapeur, il entre dans la Zone rouge, ce qui confère des effets bonus à ses compétences de base. Quand il atteint 100% de Vapeur, il entre en Surchauffe, ce qui lui octroie de la vitesse d'attaque bonus et lui permet d'infliger des dégâts supplémentaires avec ses attaques de base, mais l'empêche d'utiliser ses compétences pendant quelques secondes.",
   "image": "Rumble_JunkyardTitan1.png"
  },
  "spells": [
   {
    "name": "Lance-flammes",
    "description": "Rumble enflamme les adversaires devant lui, infligeant des dégâts magiques dans une zone conique pendant 3 sec. Dans la Zone rouge, les dégâts augmentent.",
    "image": "RumbleFlameThrower.png"
   },
   {
    "name": "Bouclier recyclé",
    "description": "Rumble crée un bouclier qui le protège des dégâts et lui donne un bonus de rapidité. Dans la Zone rouge, les PV du bouclier et le bonus de vitesse sont augmentés.",
    "image": "RumbleShield.png"
   },
   {
    "name": "Harpon électrique",
    "description": "Rumble tire un harpon qui électrocute sa cible, lui infligeant des dégâts magiques et réduisant sa vitesse de déplacement et sa résistance magique. Rumble peut porter 2 harpons en même temps. Dans la Zone rouge, les dégâts et le pourcentage de ralentissement sont augmentés.",
    "image": "RumbleGrenade.png"
   },
   {
    "name": "Éradication",
    "description": "Rumble tire une bordée de roquettes, créant un mur de flammes qui blesse et ralentit les ennemis.",
    "image": "RumbleCarpetBomb.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Rumble de la jungle"
   },
   {
    "num": 2,
    "name": "Rumble de Bilgewater"
   },
   {
    "num": 3,
    "name": "Super Rumble intergalactique"
   },
   {
    "num": 4,
    "name": "Rumble baron des friches"
   },
   {
    "num": 13,
    "name": "Rumble astro-groove"
   },
   {
    "num": 23,
    "name": "Rumble Café Chouchous"
   }
  ]
 },
 {
  "id": "Ryze",
  "name": "Ryze",
  "title": "Mage runique",
  "partype": "Mana",
  "range": 550,
  "blurb": "Largement considéré comme l'un des plus puissants sorciers de Runeterra, Ryze est un archimage endurci par les ans qui porte un fardeau incommensurable sur ses épaules. Armé d'une constitution à toute épreuve et d'un vaste arsenal de connaissances...",
  "passive": {
   "name": "Maîtrise des arcanes",
   "description": "Les compétences de Ryze infligent des dégâts supplémentaires en fonction de son mana supplémentaire, et son mana max est augmenté d'un pourcentage en fonction de sa puissance.",
   "image": "Ryze_P.png"
  },
  "spells": [
   {
    "name": "Court-circuit",
    "description": "Passivement, les autres compétences de base de Ryze réinitialisent le délai de récupération de Court-circuit et chargent une rune. Lorsque Ryze lance Court-circuit avec deux runes chargées, il gagne un bref bonus en vitesse de déplacement. À l'activation, Ryze tire une décharge de pure énergie en ligne droite, infligeant des dégâts au premier ennemi touché. Si la cible est marquée par Flux, Court-circuit inflige des dégâts supplémentaires et rebondit vers les ennemis proches marqués par Flux.",
    "image": "RyzeQWrapper.png"
   },
   {
    "name": "Prison runique",
    "description": "Ryze piège une cible dans une prison de runes, lui infligeant des dégâts et ralentissant ses déplacements. Si la cible est marquée par Flux, elle est immobilisée au lieu d'être ralentie.",
    "image": "RyzeW.png"
   },
   {
    "name": "Flux envoûtant",
    "description": "Ryze projette un orbe de pure énergie magique qui blesse une cible et marque les ennemis proches de sa cible. Les compétences de Ryze ont des effets supplémentaires sur les ennemis marqués.",
    "image": "RyzeE.png"
   },
   {
    "name": "Portail transdimensionnel",
    "description": "Passivement, Court-circuit inflige des dégâts supplémentaires aux cibles marquées par Flux. À l'incantation, Ryze ouvre un portail menant à un endroit proche. Quelques secondes plus tard, tous les alliés près du portail sont transportés à l'endroit ciblé.",
    "image": "RyzeR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Ryze jeune"
   },
   {
    "num": 2,
    "name": "Ryze tribal"
   },
   {
    "num": 3,
    "name": "Oncle Ryze"
   },
   {
    "num": 4,
    "name": "Ryze triomphant"
   },
   {
    "num": 5,
    "name": "Ryze professeur"
   },
   {
    "num": 6,
    "name": "Ryze zombie"
   },
   {
    "num": 7,
    "name": "Ryze au cristal noir"
   },
   {
    "num": 8,
    "name": "Ryze pirate"
   },
   {
    "num": 9,
    "name": "Ryze barbe blanche"
   },
   {
    "num": 10,
    "name": "SKT T1 Ryze"
   },
   {
    "num": 11,
    "name": "Ryze des Worlds 2019"
   },
   {
    "num": 13,
    "name": "Ryze gardien des sables"
   },
   {
    "num": 20,
    "name": "Ryze des arcanes"
   },
   {
    "num": 29,
    "name": "Ryze lune de sang"
   }
  ]
 },
 {
  "id": "Samira",
  "name": "Samira",
  "title": "Rose du désert",
  "partype": "Mana",
  "range": 500,
  "blurb": "Toujours en quête de sensations fortes, Samira regarde la mort dans les yeux avec une confiance inébranlable. Après la destruction qui a frappé son foyer shurimien lorsqu'elle était enfant, Samira a trouvé sa véritable vocation à Noxus, où elle s'est...",
  "passive": {
   "name": "Élan téméraire",
   "description": "Samira fait des combos en enchaînant des attaques ou compétences différentes de la précédente. En mêlée, les attaques de Samira infligent des dégâts magiques supplémentaires. Les attaques de Samira contre les ennemis affectés par des effets immobilisants la font se ruer à portée d'attaque. Si l'ennemi est projeté dans les airs, elle le maintient brièvement dans les airs.",
   "image": "SamiraP.png"
  },
  "spells": [
   {
    "name": "Panache",
    "description": "Samira tire une balle ou donne un coup d'épée, infligeant des dégâts. Si cette compétence est lancée pendant Charge sauvage, Samira frappe tous les ennemis sur son chemin à la fin de la ruée.",
    "image": "SamiraQ.png"
   },
   {
    "name": "Tourbillon de lame",
    "description": "Samira donne un coup d'épée tourbillonnant, ce qui blesse les ennemis et détruit les projectiles ennemis.",
    "image": "SamiraW.png"
   },
   {
    "name": "Charge sauvage",
    "description": "Samira se rue à travers un ennemi (bâtiments inclus), tailladant les ennemis qu'elle traverse et gagnant de la vitesse d'attaque. Tuer un champion ennemi réinitialise le délai de récupération de cette compétence.",
    "image": "SamiraE.png"
   },
   {
    "name": "Gâchette infernale",
    "description": "Samira tire une pluie de balles sur tous les ennemis qui l'entourent.",
    "image": "SamiraR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Samira psychoguerrière"
   },
   {
    "num": 10,
    "name": "Samira astro-groove"
   },
   {
    "num": 20,
    "name": "Samira de l'Ouest"
   },
   {
    "num": 30,
    "name": "Samira combattante spirituelle"
   },
   {
    "num": 33,
    "name": "Samira bal masqué de la Rose noire"
   },
   {
    "num": 35,
    "name": "Professeure Samira de l'Académie"
   }
  ]
 },
 {
  "id": "Sejuani",
  "name": "Sejuani",
  "title": "Fureur du nord",
  "partype": "Mana",
  "range": 150,
  "blurb": "Sejuani est l'impitoyable chef de guerre sublimée de la Griffe hivernale, l'une des tribus les plus redoutées de Freljord. La survie de son peuple est une lutte constante et désespérée contre les éléments. Pour résister aux rigueurs de l'hiver, il doit...",
  "passive": {
   "name": "Fureur du nord",
   "description": "En dehors des combats, Sejuani gagne Armure de glace, qui augmente son armure et sa résistance magique et l'immunise contre les ralentissements. Armure de glace persiste un court instant après que Sejuani a subi des dégâts. Sejuani peut blesser un ennemi étourdi pour le fracasser, infligeant d'énormes dégâts magiques.",
   "image": "Sejuani_passive.png"
  },
  "spells": [
   {
    "name": "Assaut arctique",
    "description": "Sejuani charge droit devant elle, projetant les ennemis dans les airs. La charge s'arrête si elle touche un champion ennemi.",
    "image": "SejuaniQ.png"
   },
   {
    "name": "Colère de l'hiver",
    "description": "Sejuani donne deux coups de masse, infligeant des dégâts, ralentissant les ennemis et appliquant des effets Givre.",
    "image": "SejuaniW.png"
   },
   {
    "name": "Permafrost",
    "description": "Sejuani gèle et étourdit un champion ennemi qui porte le nombre max d'effets Givre.",
    "image": "SejuaniE.png"
   },
   {
    "name": "Prison de glace",
    "description": "Sejuani projette des bolas qui gèlent et étourdissent le premier champion touché, en plus de créer une tempête de glace qui ralentit les autres ennemis.",
    "image": "SejuaniR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Sejuani défenses acérées"
   },
   {
    "num": 2,
    "name": "Sejuani fatale"
   },
   {
    "num": 3,
    "name": "Sejuani classique"
   },
   {
    "num": 4,
    "name": "Sejuani cavalerie ursine"
   },
   {
    "num": 5,
    "name": "Sejuani chevaucheuse de Poro"
   },
   {
    "num": 6,
    "name": "Sejuani chasseuse de bêtes"
   },
   {
    "num": 7,
    "name": "Sejuani traqueuse de l'aube"
   },
   {
    "num": 8,
    "name": "Sejuani pyrotechnicienne"
   },
   {
    "num": 15,
    "name": "Sejuani Hextech"
   },
   {
    "num": 16,
    "name": "PROJET : Sejuani"
   },
   {
    "num": 26,
    "name": "Sejuani de l'éclipse solaire"
   },
   {
    "num": 36,
    "name": "Sejuani héroïne de guerre"
   },
   {
    "num": 48,
    "name": "Sejuani dresseuse de chien"
   }
  ]
 },
 {
  "id": "Senna",
  "name": "Senna",
  "title": "Rédemptrice",
  "partype": "Mana",
  "range": 600,
  "blurb": "Condamnée à être poursuivie par la Brume noire dès l'enfance, Senna rejoignit l'ordre sacré des Sentinelles de la lumière. Elle combattit avec ferveur, mais elle fut tuée et son âme fut emprisonnée dans une lanterne par l'odieux spectre Thresh. Ne...",
  "passive": {
   "name": "Absolution",
   "description": "Lorsque des unités meurent près de Senna, leurs âmes sont parfois prises au piège dans la Brume noire. Senna peut attaquer ces âmes pour les libérer et absorber la Brume qui les retenait. La Brume renforce son canon en pierre-relique en augmentant ses dégâts d'attaque, sa portée d'attaque et ses chances de coup critique. Les attaques du canon en pierre-relique de Senna tirent plus lentement, infligent des dégâts supplémentaires et lui confèrent brièvement une partie de la vitesse de déplacement de sa cible.",
   "image": "Senna_Passive.png"
  },
  "spells": [
   {
    "name": "Ombre perforante",
    "description": "Le canon en pierre-relique de Senna tire un rayon de lumière et d'ombre à travers sa cible. Ce rayon soigne les alliés et blesse les ennemis.",
    "image": "SennaQ.png"
   },
   {
    "name": "Dernière étreinte",
    "description": "Senna projette une vague de Brume noire. Si elle touche un ennemi, la Brume s'accroche à lui. La cible ainsi que tous les ennemis proches sont immobilisés après un court délai.",
    "image": "SennaW.png"
   },
   {
    "name": "Malédiction de la Brume noire",
    "description": "Senna relâche la Brume accumulée dans son arme pour créer une tempête autour d'elle, ce qui la transforme en spectre. Les alliés qui entrent dans cette zone sont camouflés et prennent l'apparence d'un spectre. Les spectres ne peuvent pas être identifiés, ne peuvent pas être sélectionnés et profitent d'un bonus en vitesse de déplacement.",
    "image": "SennaE.png"
   },
   {
    "name": "Ténèbres aveuglantes",
    "description": "Senna invoque les pierres-reliques de Sentinelles déchues, ouvrant son canon en pierre-relique pour former un éventail sacré d'ombre et de lumière. Elle tire alors un rayon à portée illimitée qui octroie un bouclier aux alliés touchés et inflige des dégâts aux ennemis pris dans son centre.",
    "image": "SennaR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "True Damage Senna"
   },
   {
    "num": 9,
    "name": "True Damage Senna prestige"
   },
   {
    "num": 10,
    "name": "Senna de l'Ouest"
   },
   {
    "num": 16,
    "name": "PROJET : Senna"
   },
   {
    "num": 26,
    "name": "Senna de l'éclipse lunaire"
   },
   {
    "num": 27,
    "name": "Senna de l'éclipse lunaire prestige"
   },
   {
    "num": 36,
    "name": "Senna sorcière"
   },
   {
    "num": 46,
    "name": "Senna gardienne des étoiles"
   },
   {
    "num": 56,
    "name": "Senna élue de l'hiver"
   },
   {
    "num": 63,
    "name": "Senna justice masquée"
   },
   {
    "num": 72,
    "name": "Senna limier de guerre"
   },
   {
    "num": 81,
    "name": "True Damage Know My Name Senna"
   }
  ]
 },
 {
  "id": "Seraphine",
  "name": "Séraphine",
  "title": "Chanteuse rêveuse",
  "partype": "Mana",
  "range": 525,
  "blurb": "Née à Piltover de parents zauniens, Séraphine peut entendre les âmes des autres. Le monde chante pour elle et elle chante pour le monde. Alors que ces sons l'accablaient dans sa jeunesse, elle s'en inspire aujourd'hui et transforme le chaos en symphonie...",
  "passive": {
   "name": "Présence sur scène",
   "description": "Toutes les trois compétences de base, Séraphine lance deux fois la compétence de base choisie. De plus, lancer des compétences près d'alliés permet à sa prochaine attaque de base d'avoir une plus grande portée et d'infliger des dégâts magiques supplémentaires.",
   "image": "Seraphine_Passive.png"
  },
  "spells": [
   {
    "name": "Note aiguë",
    "description": "Séraphine inflige des dégâts dans une zone.",
    "image": "SeraphineQ.png"
   },
   {
    "name": "Son ambiophonique",
    "description": "Séraphine octroie un effet de hâte et un bouclier aux alliés proches. Si elle dispose déjà d'un bouclier, elle soigne également les alliés proches.",
    "image": "SeraphineW.png"
   },
   {
    "name": "Battement",
    "description": "Séraphine inflige des dégâts aux ennemis placés sur une ligne et restreint leurs déplacements.",
    "image": "SeraphineE.png"
   },
   {
    "name": "Bis",
    "description": "Séraphine inflige des dégâts et charme les ennemis touchés. La portée est étendue à chaque champion allié ou ennemi touché.",
    "image": "SeraphineR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "K/DA ALL OUT Séraphine Indé"
   },
   {
    "num": 2,
    "name": "K/DA ALL OUT Séraphine Étoile montante"
   },
   {
    "num": 3,
    "name": "K/DA ALL OUT Séraphine Superstar"
   },
   {
    "num": 4,
    "name": "Séraphine phénix gracieux"
   },
   {
    "num": 14,
    "name": "Séraphine du Chant de l'océan"
   },
   {
    "num": 15,
    "name": "Séraphine du Chant de l'océan prestige"
   },
   {
    "num": 24,
    "name": "Séraphine de la cour féérique"
   },
   {
    "num": 34,
    "name": "Séraphine gardienne des étoiles"
   },
   {
    "num": 43,
    "name": "Séraphine colombe de combat"
   },
   {
    "num": 50,
    "name": "Séraphine ravioles adorées"
   },
   {
    "num": 59,
    "name": "Séraphine pyrotechnicienne"
   },
   {
    "num": 68,
    "name": "T1 Séraphine"
   },
   {
    "num": 69,
    "name": "Séraphine mélodie du cœur"
   }
  ]
 },
 {
  "id": "Sett",
  "name": "Sett",
  "title": "Patron",
  "partype": "Agressivité",
  "range": 125,
  "blurb": "Sett s'est imposé en tant que chef du monde criminel florissant d'Ionia après la guerre contre Noxus. Bien qu'il ait fait ses débuts de manière modeste dans les arènes de combat de Navori, il s'est rapidement fait une réputation pour sa force sauvage et...",
  "passive": {
   "name": "Roi de l'arène",
   "description": "Lors de ses attaques de base, Sett alterne son direct du gauche et son direct du droit. Le direct du droit est un peu plus puissant et rapide. De plus, Sett déteste perdre, ce qui augmente la régénération de ses PV selon ses PV manquants.",
   "image": "Sett_P.png"
  },
  "spells": [
   {
    "name": "Rogne",
    "description": "Les deux prochaines attaques de Sett infligent des dégâts supplémentaires en fonction des PV max de la cible. De plus, Sett augmente sa vitesse de déplacement quand il se dirige vers des champions ennemis.",
    "image": "SettQ.png"
   },
   {
    "name": "Coup cathartique",
    "description": "Passivement, Sett stocke une partie des dégâts qu'il subit sous forme d'agressivité. À l'activation, Sett dépense toute l'agressivité stockée pour gagner un bouclier et donner un coup de poing à effet de zone qui inflige des dégâts bruts au centre et des dégâts physiques sur les côtés.",
    "image": "SettW.png"
   },
   {
    "name": "Casse-tête",
    "description": "Sett attire les ennemis venant de deux directions opposées pour leur infliger des dégâts et les étourdir. S'il n'y avait des ennemis que dans une direction, ces ennemis sont ralentis au lieu d'être étourdis.",
    "image": "SettE.png"
   },
   {
    "name": "Le Clou du spectacle",
    "description": "Sett saisit un champion ennemi et l'emporte dans les airs avant de l'écraser au sol, infligeant des dégâts et ralentissant tous les ennemis près de son point d'atterrissage.",
    "image": "SettR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Sett du royaume des mechas"
   },
   {
    "num": 8,
    "name": "Sett dragon obsidienne"
   },
   {
    "num": 9,
    "name": "Sett dragon obsidienne prestige"
   },
   {
    "num": 10,
    "name": "Sett bronzette"
   },
   {
    "num": 19,
    "name": "Sett pyrotechnicien"
   },
   {
    "num": 38,
    "name": "Sett fleur spirituelle"
   },
   {
    "num": 45,
    "name": "Sett combattant spirituel"
   },
   {
    "num": 56,
    "name": "HEARTSTEEL Sett"
   },
   {
    "num": 66,
    "name": "Sett serpent radieux"
   },
   {
    "num": 67,
    "name": "Sett fleur spirituelle onsen"
   },
   {
    "num": 76,
    "name": "HEARTSTEEL Live My Life Sett prestige"
   }
  ]
 },
 {
  "id": "Shaco",
  "name": "Shaco",
  "title": "Bouffon des ténèbres",
  "partype": "Mana",
  "range": 125,
  "blurb": "Fabriqué il y a longtemps pour servir de jouet à un prince qui se sentait seul, Shaco est une marionnette enchantée qui se repaît désormais de meurtres et de chaos. Corrompu par la magie noire et la perte de sa chère mission, le pantin autrefois gentil...",
  "passive": {
   "name": "Traîtrise",
   "description": "Les attaques de base et la compétence Poison double de Shaco infligent des dégâts supplémentaires lorsqu'elles frappent dans le dos d'un ennemi.",
   "image": "Jester_CarefulStrikes.png"
  },
  "spells": [
   {
    "name": "Tromperie",
    "description": "Shaco devient invisible et se téléporte vers la position ciblée. Sa première attaque en étant invisible est renforcée : elle inflige des dégâts supplémentaires et, si Shaco frappe dans le dos d'un ennemi, un coup critique.",
    "image": "Deceive.png"
   },
   {
    "name": "Boîte surprise",
    "description": "Shaco pose une boîte cachée. Quand elle est déclenchée, elle effraie puis attaque les ennemis proches.",
    "image": "JackInTheBox.png"
   },
   {
    "name": "Poison double",
    "description": "Passivement, Shaco empoisonne les cibles qu'il touche, réduisant leur vitesse de déplacement. Shaco peut lancer son arme pour infliger des dégâts et empoisonner sa cible. Le poignard lancé inflige des dégâts supplémentaires si la cible a moins de 30% de ses PV.",
    "image": "TwoShivPoison.png"
   },
   {
    "name": "Hallucination",
    "description": "Shaco crée un double de lui-même à ses côtés qui peut attaquer les ennemis proches (inflige des dégâts réduits aux tourelles). En mourant, il explose, faisant apparaître trois mini-boîtes surprises et blessant les ennemis à portée.",
    "image": "HallucinateFull.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Shaco le fou"
   },
   {
    "num": 2,
    "name": "Shaco royal"
   },
   {
    "num": 3,
    "name": "Shac-noisettes"
   },
   {
    "num": 4,
    "name": "Shaco mécanique"
   },
   {
    "num": 5,
    "name": "Shaco aliéné"
   },
   {
    "num": 6,
    "name": "Shaco masqué"
   },
   {
    "num": 7,
    "name": "Shaco joker"
   },
   {
    "num": 8,
    "name": "Shaco du pulsar sombre"
   },
   {
    "num": 15,
    "name": "Shaco arcaniste"
   },
   {
    "num": 23,
    "name": "Shaco cauchemar criminel"
   },
   {
    "num": 33,
    "name": "Shaco élu de l'hiver"
   },
   {
    "num": 43,
    "name": "Shaco combattant spirituel"
   },
   {
    "num": 44,
    "name": "Shaco combattant spirituel prestige"
   },
   {
    "num": 54,
    "name": "Shaco Nuit d'effroi"
   },
   {
    "num": 64,
    "name": "Chatco"
   },
   {
    "num": 71,
    "name": "Shaco du Pandémonium prestige"
   }
  ]
 },
 {
  "id": "Shen",
  "name": "Shen",
  "title": "Œil du crépuscule",
  "partype": "Énergie",
  "range": 125,
  "blurb": "Shen, l'Œil du crépuscule, est le chef d'un groupe secret de guerriers ioniens connu sous le nom de Kinkou. Désireux d'échapper aux méfaits des émotions, des préjugés et de l'ego, il porte un regard désintéressé sur les choses en arpentant le chemin...",
  "passive": {
   "name": "Barrière de ki",
   "description": "Après avoir lancé une compétence, Shen gagne un bouclier. Affecter d'autres champions réduit le délai de récupération de cet effet.",
   "image": "Shen_Passive.png"
  },
  "spells": [
   {
    "name": "Assaut crépusculaire",
    "description": "Shen rappelle sa lame spirituelle pour attaquer avec elle, infligeant des dégâts basés sur les PV max de sa cible. Les attaques sont grandement renforcées si la lame touche un champion ennemi. Tous les ennemis touchés par la lame sont ralentis quand ils s'éloignent de Shen.",
    "image": "ShenQ.png"
   },
   {
    "name": "Refuge spirituel",
    "description": "Les attaques qui ciblent Shen ou ses alliés sont bloquées quand ils sont près de la lame spirituelle.",
    "image": "ShenW.png"
   },
   {
    "name": "Rush des ombres",
    "description": "Shen fonce dans une direction en provoquant les ennemis sur son passage.",
    "image": "ShenE.png"
   },
   {
    "name": "Soutien indéfectible",
    "description": "Shen offre un bouclier absorbant les dégâts à un champion allié, puis se téléporte jusqu'à lui.",
    "image": "ShenR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Shen glacé"
   },
   {
    "num": 2,
    "name": "Shen au manteau jaune"
   },
   {
    "num": 3,
    "name": "Shen chirurgien"
   },
   {
    "num": 4,
    "name": "Shen lune de sang"
   },
   {
    "num": 5,
    "name": "Samouraï Shen"
   },
   {
    "num": 6,
    "name": "TPA Shen"
   },
   {
    "num": 15,
    "name": "Shen Pulsefire"
   },
   {
    "num": 16,
    "name": "Shen infernal"
   },
   {
    "num": 22,
    "name": "Shen psychoguerrier"
   },
   {
    "num": 40,
    "name": "Shen électrolame"
   },
   {
    "num": 49,
    "name": "Shen gardien de cendres"
   },
   {
    "num": 51,
    "name": "Shen des Trois Honneurs"
   },
   {
    "num": 54,
    "name": "Shen de l'Alliance brisée"
   }
  ]
 },
 {
  "id": "Shyvana",
  "name": "Shyvana",
  "title": "Demi-dragon",
  "partype": "Fureur",
  "range": 150,
  "blurb": "Shyvana est une redoutable guerrière demi-dragon. Bien qu'elle prenne souvent une apparence humanoïde, elle règne également sur les cieux en tant que dragon, réduisant ses ennemis en cendres grâce à son souffle ardent. Depuis qu'elle a sauvé la vie du...",
  "passive": {
   "name": "Armure d'écailles",
   "description": "Les éliminations de champions ennemis, de grands sbires et de grands monstres confèrent à Shyvana des effets Armure d'écailles, améliorant ses résistances.",
   "image": "Shyvana_Passive.png"
  },
  "spells": [
   {
    "name": "Frappe enflammée",
    "description": "La prochaine attaque de Shyvana frappe à la fois la cible et la zone environnante. Cette compétence peut être réactivée. Lorsque Shyvana est en forme de dragon, la compétence bénéficie d'une réactivation supplémentaire, infligeant d'énormes dégâts à une cible unique.",
    "image": "ShyvanaQ.png"
   },
   {
    "name": "Égide de feu",
    "description": "Shyvana gagne un bouclier, de la vitesse de déplacement et, après un court délai, la zone autour d'elle explose. Lorsqu'elle est en forme de dragon, l'explosion lui octroie des soins si elle touche un champion ennemi.",
    "image": "ShyvanaW.png"
   },
   {
    "name": "Éruption",
    "description": "Shyvana lance une boule de feu qui explose en touchant un grand ennemi et le ralentit. En forme de dragon, la boule de feu traverse et explose au contact des grands ennemis, laissant derrière elle une traînée de feu.",
    "image": "ShyvanaE.png"
   },
   {
    "name": "Vol du dragon",
    "description": "Shyvana se transforme en dragon et bondit en avant, faisant fuir les ennemis sur son passage. Sous forme de dragon, elle devient plus grande et ses compétences de base sont renforcées.",
    "image": "ShyvanaR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Shyvana écailles de fer"
   },
   {
    "num": 2,
    "name": "Shyvana chamane"
   },
   {
    "num": 3,
    "name": "Shyvana aux flammes noires"
   },
   {
    "num": 4,
    "name": "Shyvana dragon de glace"
   },
   {
    "num": 5,
    "name": "Shyvana des Worlds 2014"
   },
   {
    "num": 6,
    "name": "Super Shyvana intergalactique"
   },
   {
    "num": 8,
    "name": "Shyvana déchue"
   },
   {
    "num": 17,
    "name": "Shyvana du Voyage immortel"
   }
  ]
 },
 {
  "id": "Singed",
  "name": "Singed",
  "title": "Chimiste fou",
  "partype": "Mana",
  "range": 125,
  "blurb": "Singed est un alchimiste brillant à la moralité douteuse dont les expériences retourneraient l'estomac du plus cruel des criminels. Vendant son savoir-faire au plus offrant, il n'a que faire de la façon dont ses concoctions nocives sont utilisées. Il...",
  "passive": {
   "name": "Sillage toxique",
   "description": "Singed bénéficie de l'aspiration des champions proches, gagnant un bref bonus en vitesse de déplacement quand il les dépasse.",
   "image": "Singed_Passive.png"
  },
  "spells": [
   {
    "name": "Piste empoisonnée",
    "description": "Singed laisse une piste empoisonnée derrière lui, infligeant des dégâts aux ennemis sur la route.",
    "image": "PoisonTrail.png"
   },
   {
    "name": "Attrape-mouche",
    "description": "Lance au sol une fiole contenant un puissant adhésif qui ralentit et rend inertes tous les ennemis passant dans la zone d'effet.",
    "image": "MegaAdhesive.png"
   },
   {
    "name": "Projection",
    "description": "Blesse l'ennemi et le projette derrière Singed. Si la cible projetée par Singed atterrit dans Attrape-mouche, elle est aussi immobilisée.",
    "image": "Fling.png"
   },
   {
    "name": "Potion de démence",
    "description": "Singed voit plusieurs de ses statistiques largement améliorées grâce à des produits chimiques, et Piste empoisonnée se met à appliquer un effet Hémorragie.",
    "image": "InsanityPotion.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Singed anti-émeutes"
   },
   {
    "num": 2,
    "name": "Singed Hextech"
   },
   {
    "num": 3,
    "name": "Singed surfeur"
   },
   {
    "num": 4,
    "name": "Singed savant fou"
   },
   {
    "num": 5,
    "name": "Singed techmaturgique"
   },
   {
    "num": 6,
    "name": "Singed des neiges"
   },
   {
    "num": 7,
    "name": "SSW Singed"
   },
   {
    "num": 8,
    "name": "Singed de la peste noire"
   },
   {
    "num": 9,
    "name": "Singed apiculteur"
   },
   {
    "num": 10,
    "name": "Singed résistant"
   },
   {
    "num": 19,
    "name": "Singed astronaute"
   },
   {
    "num": 28,
    "name": "Singed d'Arcane"
   }
  ]
 },
 {
  "id": "Sion",
  "name": "Sion",
  "title": "Colosse mort-vivant",
  "partype": "Mana",
  "range": 175,
  "blurb": "Guerrier sanguinaire d'une époque révolue, Sion était célébré comme un héros à Noxus, pour avoir étouffé un roi de Demacia de ses mains nues. Il était l'objet d'une telle dévotion qu'on lui refusa le repos éternel, en le ramenant à la vie pour continuer...",
  "passive": {
   "name": "Gloire posthume",
   "description": "Après avoir été tué, Sion revient temporairement à la vie, mais ses PV diminuent rapidement. Ses attaques deviennent très rapides, soignent Sion et infligent des dégâts supplémentaires en fonction des PV max de la cible.",
   "image": "Sion_Passive1.png"
  },
  "spells": [
   {
    "name": "Fracas meurtrier",
    "description": "Sion charge un coup puissant qui s'abattra dans une zone devant lui, infligeant des dégâts aux ennemis quand il relâche l'attaque. S'il charge assez longtemps, il projettera en l'air et étourdira les ennemis touchés.",
    "image": "SionQ.png"
   },
   {
    "name": "Feu intérieur",
    "description": "Sion s'entoure d'un bouclier et peut réactiver la compétence au bout de 3 sec pour infliger des dégâts magiques aux ennemis proches. Quand Sion tue des ennemis, ses PV max sont passivement augmentés.",
    "image": "SionW.png"
   },
   {
    "name": "Cri du tueur",
    "description": "Sion envoie une courte onde de choc qui blesse et ralentit le premier ennemi touché tout en réduisant son armure. Si l'onde de choc atteint un sbire ou un monstre, celui-ci est projeté vers l'arrière : tous les ennemis qu'il touche subissent des dégâts, sont ralentis et perdent de l'armure.",
    "image": "SionE.png"
   },
   {
    "name": "Assaut inarrêtable",
    "description": "Sion charge dans une direction, accélérant peu à peu. Il peut légèrement changer de trajectoire en déplaçant le curseur de la souris. Quand il percute un ennemi, il lui inflige des dégâts et le projette en l'air en fonction de la distance parcourue par sa charge.",
    "image": "SionR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Sion Hextech"
   },
   {
    "num": 2,
    "name": "Sion barbare"
   },
   {
    "num": 3,
    "name": "Sion bûcheron"
   },
   {
    "num": 4,
    "name": "Sion massacreur"
   },
   {
    "num": 5,
    "name": "Mecha Sion Zéro"
   },
   {
    "num": 14,
    "name": "Sion brise-monde"
   },
   {
    "num": 22,
    "name": "Sion des glaces noires"
   },
   {
    "num": 30,
    "name": "Sion de l'Ouest"
   },
   {
    "num": 40,
    "name": "Sion paladin cosmique"
   },
   {
    "num": 49,
    "name": "Sion arénaire"
   },
   {
    "num": 50,
    "name": "Sion pizzaiolo"
   }
  ]
 },
 {
  "id": "Sivir",
  "name": "Sivir",
  "title": "Mercenaire du désert",
  "partype": "Mana",
  "range": 500,
  "blurb": "Sivir est une célèbre chasseuse de trésors et capitaine de mercenaires œuvrant dans le désert de Shurima. Armée de sa légendaire lame en croix, elle a triomphé d'innombrables batailles pour les clients prêts à honorer ses tarifs exorbitants. Connue pour...",
  "passive": {
   "name": "Mille-pattes",
   "description": "Sivir gagne un bref bonus en vitesse de déplacement quand elle attaque un champion ennemi.",
   "image": "Sivir_Passive.png"
  },
  "spells": [
   {
    "name": "Lame boomerang",
    "description": "Sivir lance sa lame comme un boomerang, infligeant des dégâts à l'aller comme au retour.",
    "image": "SivirQ.png"
   },
   {
    "name": "Ricochet",
    "description": "Les prochaines attaques de base de Sivir gagneront de la vitesse d'attaque bonus et rebondiront sur des cibles proches. Les rebonds infligent des dégâts réduits.",
    "image": "SivirW.png"
   },
   {
    "name": "Bouclier magique",
    "description": "Sivir crée une barrière magique capable de bloquer une compétence ennemie. Elle récupère des PV et gagne un bref bonus en vitesse de déplacement si une compétence est bloquée.",
    "image": "SivirE.png"
   },
   {
    "name": "En chasse",
    "description": "Sivir mène ses alliés au combat, augmentant temporairement leur vitesse de déplacement. De plus, les attaques de Sivir réduisent les délais de récupération de ses compétences.",
    "image": "SivirR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Sivir princesse guerrière"
   },
   {
    "num": 2,
    "name": "Sivir spectaculaire"
   },
   {
    "num": 3,
    "name": "Sivir chasseresse"
   },
   {
    "num": 4,
    "name": "Sivir bandit"
   },
   {
    "num": 5,
    "name": "Sivir PAX"
   },
   {
    "num": 6,
    "name": "Sivir du blizzard"
   },
   {
    "num": 7,
    "name": "Sivir purificatrice"
   },
   {
    "num": 8,
    "name": "Sivir héroïne de guerre"
   },
   {
    "num": 9,
    "name": "Néo Sivir PAX"
   },
   {
    "num": 10,
    "name": "Sivir livreuse de pizza"
   },
   {
    "num": 16,
    "name": "Sivir lune de sang"
   },
   {
    "num": 25,
    "name": "Sivir de l'Odyssée"
   },
   {
    "num": 34,
    "name": "Sivir Café Chouchous"
   },
   {
    "num": 43,
    "name": "Sivir de l'éclipse solaire"
   },
   {
    "num": 50,
    "name": "Sivir mythificatrice"
   },
   {
    "num": 51,
    "name": "Sivir mythificatrice prestige"
   },
   {
    "num": 61,
    "name": "Sivir embuscade férale"
   },
   {
    "num": 70,
    "name": "Anni-Sivir-saire"
   },
   {
    "num": 72,
    "name": "PROJET : Sivir"
   }
  ]
 },
 {
  "id": "Skarner",
  "name": "Skarner",
  "title": "Souverain originel",
  "partype": "Mana",
  "range": 150,
  "blurb": "L'antique Brackern Skarner est vénéré à Ixtal comme l'un des membres fondateurs de la caste dirigeante, les Yun Tal. Il protège farouchement sa nation du reste du monde en écoutant les vibrations de la terre pour détecter de potentielles menaces depuis...",
  "passive": {
   "name": "Échos des vibrations",
   "description": "Les attaques de Skarner, Terre brisée, Soulèvement et Empalement appliquent Tectonique. Au maximum d'effets Tectonique cumulés, les ennemis subissent des dégâts magiques selon leurs PV max sur la durée.",
   "image": "Skarner_Passive.png"
  },
  "spells": [
   {
    "name": "Terre brisée/Soulèvement",
    "description": "Skarner arrache du sol un rocher qui renforce ses attaques et peut être lancé comme un puissant projectile.",
    "image": "SkarnerQ.png"
   },
   {
    "name": "Bastion sismique",
    "description": "Skarner gagne un bouclier et provoque un séisme dont l'onde de choc blesse et ralentit les ennemis.",
    "image": "SkarnerW.png"
   },
   {
    "name": "Impact d'Ixtal",
    "description": "Skarner charge vers l'avant en traversant les obstacles. S'il percute un champion ou un grand monstre, il l'écrase contre le prochain mur rencontré pour lui infliger des dégâts et l'étourdir.",
    "image": "SkarnerE.png"
   },
   {
    "name": "Empalement",
    "description": "Skarner frappe avec ses queues devant lui pour neutraliser des champions ennemis. Il peut ensuite se déplacer librement en traînant les ennemis ainsi neutralisés.",
    "image": "SkarnerR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Skarner fléau des sables"
   },
   {
    "num": 2,
    "name": "Skarner tellurique"
   },
   {
    "num": 3,
    "name": "Proto Skarner Alpha"
   },
   {
    "num": 4,
    "name": "Skarner gardien des sables"
   },
   {
    "num": 5,
    "name": "Skarner dard cosmique"
   },
   {
    "num": 14,
    "name": "Skarner du royaume des mechas"
   }
  ]
 },
 {
  "id": "Smolder",
  "name": "Smolder",
  "title": "Dragonnet flamboyant",
  "partype": "Mana",
  "range": 550,
  "blurb": "Caché dans les falaises escarpées de la frontière noxienne et attentivement surveillé par sa mère, un jeune dragon apprend ce que signifie être l'héritier de la lignée impériale des dragons camavoriens. Joueur et impatient de grandir, Smolder est prêt à...",
  "passive": {
   "name": "Dragon en herbe",
   "description": "Toucher des champions avec une compétence et éliminer des ennemis avec Boule de feu draconique octroie à Smolder un effet de Dragon en herbe. Les effets ainsi cumulés augmentent les dégâts des compétences de base de Smolder.",
   "image": "Icons_Smolder_Passive.png"
  },
  "spells": [
   {
    "name": "Boule de feu draconique",
    "description": "Smolder crache du feu sur un ennemi. Au fil des effets cumulés, cette compétence devient plus puissante.",
    "image": "SmolderQ.png"
   },
   {
    "name": "Atchoum !",
    "description": "Smolder laisse échapper un adorable éternuement enflammé qui explose s'il touche des champions ennemis.",
    "image": "SmolderW.png"
   },
   {
    "name": "Flap, flap, flap !",
    "description": "Smolder s'envole, ignorant les obstacles et bombardant l'ennemi qui a le moins de PV.",
    "image": "SmolderE.png"
   },
   {
    "name": "MAMAAAN !",
    "description": "Smolder fait appel à sa mère pour qu'elle crache du feu depuis les airs, infligeant des dégâts supplémentaires et ralentissant les ennemis au centre de son feu.",
    "image": "SmolderR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Smolder écailles célestes"
   },
   {
    "num": 11,
    "name": "Smolder le renne"
   }
  ]
 },
 {
  "id": "Sona",
  "name": "Sona",
  "title": "Virtuose de la harpe",
  "partype": "Mana",
  "range": 550,
  "blurb": "Sona est la plus grande virtuose de l'etwahl de Demacia, ne s'exprimant que par ses accords vibrants et gracieux. Ses manières distinguées lui valent d'être appréciée par l'aristocratie, bien que beaucoup soupçonnent ses mélodies envoûtantes de...",
  "passive": {
   "name": "Accord de puissance",
   "description": "Accelerando : les compétences de base de Sona octroient une accélération de compétence (hors ultime) lorsqu'elles sont correctement utilisées, jusqu'à un maximum. Au-delà de celui-ci, bien utiliser une compétence réduit le délai de récupération de l'ultime de Sona. Accord de puissance : après avoir lancé quelques compétences, la prochaine attaque de Sona inflige des dégâts magiques bonus et applique un effet supplémentaire selon la dernière compétence de base lancée.",
   "image": "Sona_Passive_Charged.png"
  },
  "spells": [
   {
    "name": "Hymne à la bravoure",
    "description": "Sona joue l'Hymne à la bravoure, dont les ondes sonores infligent des dégâts magiques à deux ennemis proches (priorité aux champions et aux monstres). Sona reçoit un halo temporaire qui confère aux alliés touchés par la zone un bonus aux dégâts de leur prochaine attaque contre un ennemi.",
    "image": "SonaQ.png"
   },
   {
    "name": "Aria de persévérance",
    "description": "Sona joue l'Aria de persévérance. Sa mélodie protectrice la soigne, ainsi qu'un allié blessé proche. Sona reçoit un halo temporaire qui confère aux alliés touchés par la zone un bouclier temporaire.",
    "image": "SonaW.png"
   },
   {
    "name": "Mélodie de vélocité",
    "description": "Sona joue la Mélodie de vélocité, ce qui confère aux alliés proches un bonus en vitesse de déplacement. Sona reçoit un halo temporaire qui permet aux champions alliés touchés par la zone d'augmenter leur vitesse de déplacement.",
    "image": "SonaE.png"
   },
   {
    "name": "Crescendo",
    "description": "Sona joue son accord ultime, étourdissant les champions ennemis, les forçant à danser et leur infligeant des dégâts magiques.",
    "image": "SonaR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Sona la muse"
   },
   {
    "num": 2,
    "name": "Sona Pentakill"
   },
   {
    "num": 3,
    "name": "Sona nocturne"
   },
   {
    "num": 4,
    "name": "Sona au guqin"
   },
   {
    "num": 5,
    "name": "Sona arcade"
   },
   {
    "num": 6,
    "name": "DJ Sona"
   },
   {
    "num": 7,
    "name": "Sona cœur tendre"
   },
   {
    "num": 9,
    "name": "Sona de l'Odyssée"
   },
   {
    "num": 17,
    "name": "Sona psychoguerrière"
   },
   {
    "num": 26,
    "name": "Sona Pentakill III : Lost Chapter"
   },
   {
    "num": 35,
    "name": "Sona gardienne des étoiles"
   },
   {
    "num": 45,
    "name": "Sona du Voyage immortel"
   },
   {
    "num": 46,
    "name": "Sona du Voyage immortel prestige"
   },
   {
    "num": 56,
    "name": "Sona héroïne de guerre"
   },
   {
    "num": 66,
    "name": "Sona fleur spirituelle onsen"
   },
   {
    "num": 75,
    "name": "Sona requiem prestige"
   },
   {
    "num": 77,
    "name": "DJ Sona remix ultime"
   }
  ]
 },
 {
  "id": "Soraka",
  "name": "Soraka",
  "title": "Enfant des étoiles",
  "partype": "Mana",
  "range": 550,
  "blurb": "Voyageuse originaire de dimensions célestes d'au-delà du Mont Targon, Soraka a abandonné son immortalité pour protéger les mortels de leurs instincts violents. Elle cherche à pousser tous ceux qu'elle rencontre à embrasser les vertus de la compassion et...",
  "passive": {
   "name": "Salut",
   "description": "Soraka court plus vite en direction des alliés affaiblis à proximité.",
   "image": "Soraka_Passive.png"
  },
  "spells": [
   {
    "name": "Appel de l'étoile",
    "description": "Une étoile s'abat à l'endroit ciblé, infligeant des dégâts magiques et ralentissant les ennemis. Si un champion ennemi est touché par Appel de l'étoile, Soraka récupère des PV.",
    "image": "SorakaQ.png"
   },
   {
    "name": "Infusion astrale",
    "description": "Soraka sacrifie une partie de ses PV pour soigner un autre champion allié.",
    "image": "SorakaW.png"
   },
   {
    "name": "Équinoxe",
    "description": "Crée une zone qui réduit au silence tous les ennemis s'y trouvant. Quand la zone disparaît, tous les ennemis qui s'y trouvent encore sont immobilisés.",
    "image": "SorakaE.png"
   },
   {
    "name": "Souhait",
    "description": "Soraka remplit ses alliés d'espoir, ce qui rend immédiatement des PV à tous les champions alliés et à elle-même.",
    "image": "SorakaR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Soraka dryade"
   },
   {
    "num": 2,
    "name": "Soraka divine"
   },
   {
    "num": 3,
    "name": "Soraka du temple"
   },
   {
    "num": 4,
    "name": "Soraka faucheuse"
   },
   {
    "num": 5,
    "name": "Soraka de l'Ordre des bananes"
   },
   {
    "num": 6,
    "name": "Programme Soraka"
   },
   {
    "num": 7,
    "name": "Soraka gardienne des étoiles"
   },
   {
    "num": 8,
    "name": "Soraka gardienne des pyjamas"
   },
   {
    "num": 9,
    "name": "Soraka merveille hivernale"
   },
   {
    "num": 15,
    "name": "Soraka héraut de l'aube"
   },
   {
    "num": 16,
    "name": "Soraka héraut de la nuit"
   },
   {
    "num": 17,
    "name": "Soraka gardienne des étoiles prestige"
   },
   {
    "num": 18,
    "name": "Soraka Café Chouchous"
   },
   {
    "num": 27,
    "name": "Soraka fleur spirituelle"
   },
   {
    "num": 37,
    "name": "Soraka du Voyage immortel"
   },
   {
    "num": 44,
    "name": "Soraka de la cour féérique"
   },
   {
    "num": 53,
    "name": "Soraka flora fatalis"
   },
   {
    "num": 63,
    "name": "Soraka du Chant de l'océan"
   }
  ]
 },
 {
  "id": "Swain",
  "name": "Swain",
  "title": "Grand général noxien",
  "partype": "Mana",
  "range": 525,
  "blurb": "Jericho Swain est le chef visionnaire de Noxus, une nation expansionniste qui ne respecte que la force. Bien que déchu et blessé pendant les guerres ioniennes, il a pris le contrôle de l'empire avec une féroce détermination… Et une nouvelle main...",
  "passive": {
   "name": "Nuée de corbeaux",
   "description": "Les corbeaux de Swain collectent des fragments d'âme qui lui rendent des PV et augmentent définitivement ses PV max.",
   "image": "Swain_P.png"
  },
  "spells": [
   {
    "name": "Poigne mortifère",
    "description": "Swain tire plusieurs projectiles surnaturels qui traversent les ennemis. Les dégâts que subissent les ennemis augmentent avec le nombre de projectiles qui les touchent.",
    "image": "SwainQ.png"
   },
   {
    "name": "Œil de l'empire",
    "description": "Swain ouvre un œil démoniaque qui blesse et ralentit les ennemis. Les champions touchés sont révélés et octroient un Fragment d'âme à Swain.",
    "image": "SwainW.png"
   },
   {
    "name": "Capture",
    "description": "Swain tire une vague d'énergie démoniaque. Celle-ci revient ensuite vers lui et immobilise les ennemis touchés. Swain peut ensuite choisir d'attirer vers lui tous les champions immobilisés. Cette compétence a un délai de récupération plus court pendant Incarnation démoniaque.",
    "image": "SwainE.png"
   },
   {
    "name": "Incarnation démoniaque",
    "description": "Swain se transforme en démon et draine les PV des champions ennemis, sbires ennemis et monstres neutres proches. Swain peut lancer Éruption démoniaque pour provoquer une explosion de feu spirituel qui décime et ralentit les ennemis proches. Cette forme perdure tant que Swain draine les PV de champions ennemis.",
    "image": "SwainR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Swain du front nord"
   },
   {
    "num": 2,
    "name": "Swain de Bilgewater"
   },
   {
    "num": 3,
    "name": "Swain tyran"
   },
   {
    "num": 4,
    "name": "Swain maître des dragons"
   },
   {
    "num": 11,
    "name": "Swain Hextech"
   },
   {
    "num": 12,
    "name": "Swain rose de cristal"
   },
   {
    "num": 21,
    "name": "Swain élu de l'hiver"
   },
   {
    "num": 32,
    "name": "Swain de la Chasse éternelle"
   },
   {
    "num": 33,
    "name": "Swain de la Chasse éternelle prestige"
   },
   {
    "num": 42,
    "name": "Swain roi du poulet frit"
   }
  ]
 },
 {
  "id": "Sylas",
  "name": "Sylas",
  "title": "Révolutionnaire déchaîné",
  "partype": "Mana",
  "range": 175,
  "blurb": "Élevé dans l'un des quartiers les plus pauvres de Demacia, Sylas de Liebourg est devenu le symbole du côté obscur de la Grande cité. Enfant, sa capacité à déceler la sorcellerie cachée attira l'attention des tristement célèbres traqueurs de mages, qui...",
  "passive": {
   "name": "Volée de pétricite",
   "description": "Après avoir lancé une compétence, Sylas stocke une charge de Volée de pétricite. Les attaques de base de Sylas dépensent une charge pour donner un coup de chaînes énergisé autour de lui, infligeant des dégâts magiques supplémentaires aux ennemis touchés. Tant que Sylas possède une charge de Volée de pétricite, sa vitesse d'attaque est augmentée.",
   "image": "SylasP.png"
  },
  "spells": [
   {
    "name": "Croix du forçat",
    "description": "Sylas donne un coup en croisant ses chaînes, infligeant des dégâts magiques à l'endroit ciblé et ralentissant les ennemis. Après un délai, une explosion d'énergie magique se produit à l'intersection des chaînes, infligeant des dégâts.",
    "image": "SylasQ.png"
   },
   {
    "name": "Régicide",
    "description": "Sylas se jette sur un ennemi pour infliger des dégâts et, contre des champions, récupérer des PV.",
    "image": "SylasW.png"
   },
   {
    "name": "Évasion / Enlèvement",
    "description": "Sylas se rue dans une direction. Sylas peut réactiver cette compétence pour lancer ses chaînes et se rapprocher de l'ennemi touché.",
    "image": "SylasE.png"
   },
   {
    "name": "Détournement",
    "description": "Sylas vole la compétence ultime de l'ennemi et peut la lancer librement.",
    "image": "SylasR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Sylas spectre lunaire"
   },
   {
    "num": 8,
    "name": "Sylas de Freljord"
   },
   {
    "num": 13,
    "name": "PROJET : Sylas"
   },
   {
    "num": 14,
    "name": "PROJET : Sylas prestige"
   },
   {
    "num": 24,
    "name": "Sylas loup de combat"
   },
   {
    "num": 34,
    "name": "Sylas tueur de cendres"
   },
   {
    "num": 36,
    "name": "Sylas élu de l'hiver"
   },
   {
    "num": 46,
    "name": "Sylas du pulsar sombre"
   },
   {
    "num": 53,
    "name": "T1 Sylas prestige"
   }
  ]
 },
 {
  "id": "Syndra",
  "name": "Syndra",
  "title": "Souveraine obscure",
  "partype": "Mana",
  "range": 550,
  "blurb": "Syndra est une effrayante magicienne originaire d'Ionia, aux pouvoirs impressionnants. Enfant, elle perturba les anciens de son village avec sa magie sauvage et incontrôlée. Elle fut confiée à un maître dans l'espoir qu'elle apprendrait à se contrôler...",
  "passive": {
   "name": "Transcendance",
   "description": "Syndra collecte des éclats de courroux quand elle gagne des niveaux et quand elle blesse des ennemis, ce qui améliore ses compétences. Sphère noire : Syndra peut stocker une charge supplémentaire. Force de la volonté : dégâts bruts supplémentaires. Dispersion des faibles : largeur augmentée et ralentit toutes les cibles. Déchaînement de puissance : exécute les cibles dont les PV sont bas.",
   "image": "SyndraPassive.png"
  },
  "spells": [
   {
    "name": "Sphère noire",
    "description": "Syndra invoque une sphère noire, infligeant des dégâts magiques. La sphère dure quelques secondes et peut être manipulée grâce aux autres compétences de Syndra.",
    "image": "SyndraQ.png"
   },
   {
    "name": "Force de la volonté",
    "description": "Syndra saisit et lance une sphère noire ou un sbire ennemi, infligeant des dégâts magiques et réduisant la vitesse de déplacement des ennemis.",
    "image": "SyndraW.png"
   },
   {
    "name": "Dispersion des faibles",
    "description": "Syndra repousse les ennemis et les sphères noires, infligeant des dégâts magiques. Les ennemis frappés par les sphères noires sont étourdis.",
    "image": "SyndraE.png"
   },
   {
    "name": "Déchaînement de puissance",
    "description": "Syndra bombarde un champion ennemi avec toutes ses sphères noires.",
    "image": "SyndraR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Syndra justicière"
   },
   {
    "num": 2,
    "name": "Syndra de l'Atlantide"
   },
   {
    "num": 3,
    "name": "Syndra dame de carreau"
   },
   {
    "num": 4,
    "name": "Syndra des neiges"
   },
   {
    "num": 5,
    "name": "SKT T1 Syndra"
   },
   {
    "num": 6,
    "name": "Syndra gardienne des étoiles"
   },
   {
    "num": 7,
    "name": "Syndra beach-volley"
   },
   {
    "num": 16,
    "name": "Syndra rose fanée"
   },
   {
    "num": 25,
    "name": "Syndra sorcière"
   },
   {
    "num": 34,
    "name": "Syndra gardienne des étoiles prestige"
   },
   {
    "num": 44,
    "name": "Syndra fleur spirituelle"
   },
   {
    "num": 54,
    "name": "Syndra de l'assemblée"
   },
   {
    "num": 65,
    "name": "Syndra ravioles adorées"
   }
  ]
 },
 {
  "id": "TahmKench",
  "name": "Tahm Kench",
  "title": "Roi des rivières",
  "partype": "Mana",
  "range": 175,
  "blurb": "Au fil du temps, on lui a donné de nombreux noms. Le démon Tahm Kench voyage dans les cours d'eau de Runeterra, nourrissant son insatiable appétit de la misère des autres. Bien qu'il puisse sembler particulièrement charmant et fier, il rôde dans le...",
  "passive": {
   "name": "Goût acquis",
   "description": "Tahm Kench met tout son poids dans ses attaques, permettant à ses PV totaux d'augmenter ses dégâts. Blesser des champions ennemis leur applique des effets Goût acquis. À 3 effets cumulés, Tahm Kench peut utiliser Dévoration sur un champion ennemi.",
   "image": "TahmKenchP.png"
  },
  "spells": [
   {
    "name": "Coup de langue",
    "description": "Tahm Kench donne un coup de fouet avec sa langue, blessant et ralentissant la première unité touchée et récupérant des PV s'il touche un champion ennemi. Cette compétence applique un effet Goût acquis sur les champions ennemis. Si le champion portait déjà 3 effets Goût acquis, il est étourdi et les effets sont consommés.",
    "image": "TahmKenchQ.png"
   },
   {
    "name": "Plongée abyssale",
    "description": "Tahm Kench plonge, puis réapparaît à l'endroit ciblé, blessant et projetant dans les airs tous les ennemis dans la zone.",
    "image": "TahmKenchW.png"
   },
   {
    "name": "Peau épaisse",
    "description": "Passive : Tahm Kench stocke un pourcentage des dégâts qu'il subit. En dehors des combats, il récupère des PV équivalents à une partie des dégâts stockés. Active : Tahm Kench convertit tous les dégâts stockés en bouclier temporaire.",
    "image": "TahmKenchE.png"
   },
   {
    "name": "Dévoration",
    "description": "Tahm Kench dévore un champion pendant quelques secondes, lui infligeant des dégâts magiques s'il s'agit d'un ennemi ou lui octroyant un bouclier s'il s'agit d'un allié.",
    "image": "TahmKenchRWrapper.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Tahm Kench cordon-bleu"
   },
   {
    "num": 2,
    "name": "Urf Kench"
   },
   {
    "num": 3,
    "name": "Tahm Kench numismate"
   },
   {
    "num": 11,
    "name": "Tahm Kench des arcanes"
   },
   {
    "num": 20,
    "name": "Tahm Kench de l'Ouest"
   },
   {
    "num": 30,
    "name": "Tahm Kench des rouleaux de Shan Hai"
   },
   {
    "num": 39,
    "name": "Tahm Crocc"
   }
  ]
 },
 {
  "id": "Taliyah",
  "name": "Taliyah",
  "title": "Tisseuse de pierres",
  "partype": "Mana",
  "range": 525,
  "blurb": "Taliyah est une mage issue des tribus nomades de Shurima, déchirée entre l'émerveillement de la jeunesse et les responsabilités des adultes. Elle a déjà traversé pratiquement tout Valoran pour découvrir la véritable nature de ses pouvoirs toujours plus...",
  "passive": {
   "name": "Surf tellurique",
   "description": "Taliyah augmente sa vitesse de déplacement lorsqu'elle est près des murs.",
   "image": "Taliyah_Passive.png"
  },
  "spells": [
   {
    "name": "Rafale filée",
    "description": "Taliyah lance une rafale de pierres dans une direction ciblée tout en se déplaçant librement. Cela crée un sol ouvragé sous ses pieds. Si Taliyah lance Rafale filée en se trouvant sur un sol ouvragé, elle consomme ce sol et lance un rocher plus puissant qui ralentit les ennemis.",
    "image": "TaliyahQ.png"
   },
   {
    "name": "Poussée sismique",
    "description": "Taliyah provoque l'éruption d'une zone du sol, ce qui projette les ennemis dans la direction de son choix.",
    "image": "TaliyahWVC.png"
   },
   {
    "name": "Défilage tellurique",
    "description": "Taliyah crée un champ de mines ralentissant. Si des ennemis effectuent une ruée ou sont projetés par-dessus, les mines explosent et les étourdissent.",
    "image": "TaliyahE.png"
   },
   {
    "name": "Mur de la tisseuse",
    "description": "Taliyah crée un très long mur et surfe ensuite dessus.",
    "image": "TaliyahR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Taliyah de Freljord"
   },
   {
    "num": 2,
    "name": "SSG Taliyah"
   },
   {
    "num": 3,
    "name": "Taliyah surfeuse"
   },
   {
    "num": 11,
    "name": "Taliyah gardienne des étoiles"
   },
   {
    "num": 21,
    "name": "Taliyah Crystalis"
   },
   {
    "num": 24,
    "name": "Taliyah héritage de Durand"
   }
  ]
 },
 {
  "id": "Talon",
  "name": "Talon",
  "title": "Lame des ténèbres",
  "partype": "Mana",
  "range": 125,
  "blurb": "Talon est la dague cachée dans l'ombre, un assassin impitoyable, capable de frapper sans prévenir et de fuir avant que l'alerte ne soit donnée. Il a acquis une dangereuse réputation dans les brutales rues de Noxus, où il a été contraint de se battre, de...",
  "passive": {
   "name": "Saignée fatale",
   "description": "Les compétences de Talon blessent les champions et les grands monstres (cumulable 3 fois). Quand Talon lance une attaque de base sur un champion portant 3 effets Blessure, ce champion se met à saigner et subit d'importants dégâts sur la durée.",
   "image": "TalonP.png"
  },
  "spells": [
   {
    "name": "Diplomatie noxienne",
    "description": "Talon poignarde l'unité ciblée. S'il est en mêlée, cette attaque inflige des dégâts critiques. S'il est à distance, Talon saute sur la cible avant de la poignarder. Talon regagne des PV et le délai de récupération est réduit si la compétence tue la cible.",
    "image": "TalonQ.png"
   },
   {
    "name": "Ratissage",
    "description": "Talon projette une volée de lames qui reviennent ensuite vers lui, infligeant des dégâts physiques à chaque fois qu'elles transpercent un ennemi. En revenant, les lames infligent des dégâts supplémentaires et ralentissent les unités touchées.",
    "image": "TalonW.png"
   },
   {
    "name": "Voie de l'assassin",
    "description": "Talon saute par-dessus n'importe quel terrain ou bâtiment, jusqu'à une distance maximale. Cette compétence a un court délai de récupération, mais le terrain franchi a un long délai de récupération.",
    "image": "TalonE.png"
   },
   {
    "name": "Assaut ténébreux",
    "description": "Talon projette des lames autour de lui et devient invisible, augmentant sa vitesse de déplacement. Quand Talon redevient visible, les lames reviennent vers lui. Chaque fois que les lames se déplacent, Assaut ténébreux inflige des dégâts physiques aux ennemis touchés par au moins une lame.",
    "image": "TalonR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Talon renégat"
   },
   {
    "num": 2,
    "name": "Talon Némésis"
   },
   {
    "num": 3,
    "name": "Talon lame du dragon"
   },
   {
    "num": 4,
    "name": "SSW Talon"
   },
   {
    "num": 5,
    "name": "Talon lune de sang"
   },
   {
    "num": 12,
    "name": "Talon à l'épée tenace"
   },
   {
    "num": 20,
    "name": "Talon Sylvenoir"
   },
   {
    "num": 29,
    "name": "Talon rose fanée"
   },
   {
    "num": 38,
    "name": "Talon de l'Ouest"
   },
   {
    "num": 39,
    "name": "Talon de l'Ouest prestige"
   },
   {
    "num": 49,
    "name": "Talon embuscade férale"
   },
   {
    "num": 59,
    "name": "Talon arénaire"
   }
  ]
 },
 {
  "id": "Taric",
  "name": "Taric",
  "title": "Bouclier de Valoran",
  "partype": "Mana",
  "range": 150,
  "blurb": "Taric est la Manifestation du Protecteur, doté d'un incroyable pouvoir en tant que gardien de la vie, de l'amour et de la beauté sur Runeterra. Couvert d'opprobre pour avoir abandonné son devoir et exilé de sa terre natale de Demacia, Taric a entrepris...",
  "passive": {
   "name": "Plastronneur",
   "description": "Lancer des compétences renforce les 2 prochaines attaques de base de Taric, leur permettant d'infliger des dégâts magiques supplémentaires, de réduire les délais de récupération de ses compétences et de s'enchaîner rapidement.",
   "image": "Taric_Passive.png"
  },
  "spells": [
   {
    "name": "Bénédiction stellaire",
    "description": "Rend des PV aux champions alliés proches en fonction du nombre de charges stockées. Les attaques renforcées par Plastronneur octroient une charge de Bénédiction stellaire.",
    "image": "TaricQ.png"
   },
   {
    "name": "Bastion",
    "description": "Augmente passivement l'armure de Taric et de tout champion allié affecté par Bastion. À l'activation, offre un bouclier à un allié et ce dernier bénéficie de l'effet Bastion aussi longtemps qu'il reste près de Taric. Les compétences de Taric se lancent également depuis l'allié affecté par Bastion.",
    "image": "TaricW.png"
   },
   {
    "name": "Éblouissement",
    "description": "Taric prépare un rayon de lumière stellaire qui, après un bref délai, inflige des dégâts magiques et étourdit les ennemis.",
    "image": "TaricE.png"
   },
   {
    "name": "Lumière cosmique",
    "description": "Après un délai, nimbe les champions alliés proches d'énergie cosmique, les rendant invulnérables pendant un court instant.",
    "image": "TaricR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Taric émeraude"
   },
   {
    "num": 2,
    "name": "Taric du cinquième âge"
   },
   {
    "num": 3,
    "name": "Taric hémolithe"
   },
   {
    "num": 4,
    "name": "Taric à Malibu"
   },
   {
    "num": 9,
    "name": "Taric Clair-Pavois"
   },
   {
    "num": 18,
    "name": "Taric astro-groove"
   },
   {
    "num": 27,
    "name": "Taric briseur de destins"
   }
  ]
 },
 {
  "id": "Teemo",
  "name": "Teemo",
  "title": "Éclaireur de Bandle",
  "partype": "Mana",
  "range": 500,
  "blurb": "N'ayant pas peur de braver les obstacles les plus dangereux, Teemo explore le monde avec un enthousiasme débordant et une bonne humeur contagieuse. Yordle au sens moral inflexible, il suit fièrement les préceptes du Code des éclaireurs de Bandle...",
  "passive": {
   "name": "Guérilla",
   "description": "Si Teemo reste immobile et sans agir pendant un court instant, il devient invisible indéfiniment. Dans les herbes hautes, Teemo peut activer et maintenir son invisibilité tout en se déplaçant. Quand il quitte son invisibilité, Teemo profite de l'Effet de surprise, augmentant sa vitesse d'attaque pendant quelques secondes.",
   "image": "TeemoPassive.png"
  },
  "spells": [
   {
    "name": "Fléchette aveuglante",
    "description": "Un puissant venin obscurcit la vue de l'ennemi, infligeant des dégâts à la cible et l'aveuglant pendant la durée de l'effet.",
    "image": "TeemoQ.png"
   },
   {
    "name": "Vélocité",
    "description": "La vitesse de déplacement de Teemo est passivement augmentée jusqu'à ce qu'il soit frappé par un champion ennemi ou une tourelle ennemie. Teemo peut sprinter pour gagner un bonus temporaire en vitesse de déplacement qui n'est pas annulé si Teemo est touché.",
    "image": "TeemoW.png"
   },
   {
    "name": "Tir toxique",
    "description": "Toutes les attaques de Teemo empoisonnent la cible, infligeant des dégâts %i:OnHit% à l'impact puis chaque seconde pendant 4 sec.",
    "image": "TeemoE.png"
   },
   {
    "name": "Piège nocif",
    "description": "Teemo se sert d'un des champignons stockés dans son sac à dos pour lancer un piège explosif. Si un ennemi marche sur le piège, un nuage empoisonné s'en échappe, ralentit les ennemis et leur inflige des dégâts sur la durée. Les champignons lancés sur d'autres champignons rebondissent et ont ainsi une plus grande portée.",
    "image": "TeemoR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Teemo l'elfe heureux"
   },
   {
    "num": 2,
    "name": "Teemo éclaireur"
   },
   {
    "num": 3,
    "name": "Teemo blaireau"
   },
   {
    "num": 4,
    "name": "Teemo astronaute"
   },
   {
    "num": 5,
    "name": "Teemo lapin"
   },
   {
    "num": 6,
    "name": "Super Teemo"
   },
   {
    "num": 7,
    "name": "Teemo panda"
   },
   {
    "num": 8,
    "name": "Teemo de la section Oméga"
   },
   {
    "num": 14,
    "name": "Teemo diablotin"
   },
   {
    "num": 18,
    "name": "Teemo abeille"
   },
   {
    "num": 25,
    "name": "Teemo fleur spirituelle"
   },
   {
    "num": 27,
    "name": "Teemo fleur spirituelle prestige"
   },
   {
    "num": 37,
    "name": "Teemo pyrotechnicien"
   },
   {
    "num": 47,
    "name": "Teemo astro-groove"
   },
   {
    "num": 54,
    "name": "Teemo fleur spirituelle onsen"
   }
  ]
 },
 {
  "id": "Thresh",
  "name": "Thresh",
  "title": "Garde aux chaînes",
  "partype": "Mana",
  "range": 450,
  "blurb": "Sadique mais rusé, Thresh est un ambitieux spectre des Îles obscures. Autrefois le gardien d'innombrables secrets des arcanes, il fut terrassé par un pouvoir plus grand que la vie ou la mort, et il s'alimente maintenant des souffrances et des tourments...",
  "passive": {
   "name": "Damnation",
   "description": "Thresh peut collecter les âmes des ennemis qui meurent près de lui, augmentant définitivement son armure et sa puissance.",
   "image": "Thresh_Passive.png"
  },
  "spells": [
   {
    "name": "Peine capitale",
    "description": "Thresh ligote un ennemi dans ses chaînes et l'attire vers lui. Activer cette compétence une deuxième fois attire Thresh vers l'ennemi.",
    "image": "ThreshQ.png"
   },
   {
    "name": "Lien des ténèbres",
    "description": "Thresh lance une lanterne qui protège les champions alliés proches contre les dégâts. Les alliés peuvent cliquer sur la lanterne pour se ruer vers Thresh.",
    "image": "ThreshW.png"
   },
   {
    "name": "Fauchage",
    "description": "Les attaques de Thresh se chargent, infligeant davantage de dégâts s'il attend plus entre les attaques. À l'activation, Thresh effectue un fauchage avec sa chaîne, envoyant tous les ennemis touchés dans la direction du coup.",
    "image": "ThreshE.png"
   },
   {
    "name": "La cage",
    "description": "Une prison dont les murs ralentissent et blessent les ennemis qui les brisent.",
    "image": "ThreshRPenta.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Thresh des profondeurs"
   },
   {
    "num": 2,
    "name": "Thresh des Worlds 2013"
   },
   {
    "num": 3,
    "name": "Thresh lune de sang"
   },
   {
    "num": 4,
    "name": "SSW Thresh"
   },
   {
    "num": 5,
    "name": "Thresh du pulsar sombre"
   },
   {
    "num": 6,
    "name": "Thresh de l'Ouest"
   },
   {
    "num": 13,
    "name": "Thresh Pulsefire"
   },
   {
    "num": 14,
    "name": "Thresh Pulsefire prestige"
   },
   {
    "num": 15,
    "name": "FPX Thresh"
   },
   {
    "num": 17,
    "name": "Thresh fleur spirituelle"
   },
   {
    "num": 27,
    "name": "Thresh libéré"
   },
   {
    "num": 28,
    "name": "Thresh dragon d'acier"
   },
   {
    "num": 38,
    "name": "Thresh Pulsefire prestige (2022)"
   },
   {
    "num": 39,
    "name": "Thresh empereur lunaire"
   },
   {
    "num": 49,
    "name": "Thresh élu de l'hiver"
   },
   {
    "num": 59,
    "name": "Thresh concierge"
   }
  ]
 },
 {
  "id": "Tristana",
  "name": "Tristana",
  "title": "Canonnière yordle",
  "partype": "Mana",
  "range": 550,
  "blurb": "Si bon nombre d'autres yordles utilisent leur énergie débordante pour explorer, découvrir, inventer ou plus simplement jouer de mauvais tours, Tristana a toujours puisé son inspiration dans les récits des grands guerriers. Elle avait beaucoup entendu...",
  "passive": {
   "name": "Tir de précision",
   "description": "Augmente la portée d'attaque de Tristana quand elle gagne un niveau.",
   "image": "Tristana_Passive.png"
  },
  "spells": [
   {
    "name": "Tir rapide",
    "description": "Tristana tire plus rapidement avec son arme ; sa vitesse d'attaque est augmentée temporairement.",
    "image": "TristanaQ.png"
   },
   {
    "name": "Saut roquette",
    "description": "Tristana pointe son arme vers le sol et tire pour se propulser jusqu'à une destination éloignée, infligeant des dégâts aux unités proches et les ralentissant pendant un court instant à l'atterrissage.",
    "image": "TristanaW.png"
   },
   {
    "name": "Charge explosive",
    "description": "Lorsque Tristana élimine une unité, ses projectiles explosent et infligent des dégâts aux ennemis proches. Peut être activé pour placer sur une cible ennemie une bombe qui explose après un court moment, infligeant des dégâts aux unités proches.",
    "image": "TristanaE.png"
   },
   {
    "name": "Tir à impact",
    "description": "Tristana charge un énorme boulet de canon dans son arme et tire sur une unité ennemie, ce qui inflige des dégâts magiques et repousse la cible. Si la cible porte une Charge explosive, le rayon de déflagration de la charge est doublé.",
    "image": "TristanaR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Tristana Riot Girl"
   },
   {
    "num": 2,
    "name": "Tristana l'elfe sérieuse"
   },
   {
    "num": 3,
    "name": "Tristana pompier"
   },
   {
    "num": 4,
    "name": "Tristana guérilla"
   },
   {
    "num": 5,
    "name": "Tristana pirate"
   },
   {
    "num": 6,
    "name": "Tristana à propulsion"
   },
   {
    "num": 10,
    "name": "Tristana dragonnière"
   },
   {
    "num": 11,
    "name": "Tristana sorcière"
   },
   {
    "num": 12,
    "name": "Tristana de la section Oméga"
   },
   {
    "num": 24,
    "name": "Tristana diablotin"
   },
   {
    "num": 33,
    "name": "Tristana cosplay Pengu"
   },
   {
    "num": 40,
    "name": "Tristana Hextech"
   },
   {
    "num": 41,
    "name": "Tristana pyrotechnicienne"
   },
   {
    "num": 51,
    "name": "Tristana fleur spirituelle"
   },
   {
    "num": 61,
    "name": "Tristana de la cour féérique"
   },
   {
    "num": 70,
    "name": "Tristana bergère de la pluie"
   },
   {
    "num": 79,
    "name": "Tristana légende transcendée"
   },
   {
    "num": 80,
    "name": "Tristana légende immortalisée"
   }
  ]
 },
 {
  "id": "Trundle",
  "name": "Trundle",
  "title": "Roi des trolls",
  "partype": "Mana",
  "range": 175,
  "blurb": "Trundle est un troll massif, sournois et malicieux. Il n'y a rien qu'il ne puisse soumettre à sa volonté avec son gourdin, pas même Freljord. Extrêmement territorial, Trundle traque tous ceux qui sont assez fous pour pénétrer sur ses terres. Ensuite...",
  "passive": {
   "name": "Tribut du roi",
   "description": "Quand une unité ennemie meurt près de Trundle, il récupère un pourcentage des PV max de celle-ci.",
   "image": "Trundle_Passive.png"
  },
  "spells": [
   {
    "name": "Morsure",
    "description": "Trundle mord un ennemi, lui infligeant des dégâts, le ralentissant un court instant et drainant ses dégâts d'attaque.",
    "image": "TrundleTrollSmash.png"
   },
   {
    "name": "Royaume gelé",
    "description": "Trundle s'approprie la zone cible, augmentant sa vitesse d'attaque, sa vitesse de déplacement et les soins qu'il reçoit de toutes les sources.",
    "image": "trundledesecrate.png"
   },
   {
    "name": "Montagne de glace",
    "description": "Trundle crée une montagne de glace sur la zone cible, ce qui bloque le passage et ralentit les unités ennemies proches.",
    "image": "TrundleCircle.png"
   },
   {
    "name": "Soumission",
    "description": "Trundle vole immédiatement un pourcentage des PV, de l'armure et de la résistance magique de sa cible. Ensuite, le nombre de PV, de points d'armure et de résistance magique volés double en 4 sec.",
    "image": "TrundlePain.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Trundle batteur"
   },
   {
    "num": 2,
    "name": "Trundle ferrailleur"
   },
   {
    "num": 3,
    "name": "Trundle classique"
   },
   {
    "num": 4,
    "name": "Constable Trundle"
   },
   {
    "num": 5,
    "name": "Trundle brise-monde"
   },
   {
    "num": 6,
    "name": "Trundle tueur de dragons"
   },
   {
    "num": 12,
    "name": "Trundle Nuit d'effroi"
   },
   {
    "num": 21,
    "name": "Trundle fan d'e-sport"
   }
  ]
 },
 {
  "id": "Tryndamere",
  "name": "Tryndamere",
  "title": "Roi barbare",
  "partype": "Fureur",
  "range": 175,
  "blurb": "Poussé par une rage infinie, Tryndamere traverse Freljord et parfait sa maîtrise du combat en défiant les plus grands guerriers du nord, pour se préparer aux jours sombres qui s'annoncent. Longtemps dominé par sa haine, il cherchait à se venger de...",
  "passive": {
   "name": "Vague de violence",
   "description": "Tryndamere gagne de la Fureur à chaque attaque, coup critique et coup de grâce qu'il inflige. La Fureur augmente passivement ses chances de coup critique et elle peut être utilisée par sa compétence Soif de sang.",
   "image": "Tryndamere_Passive.png"
  },
  "spells": [
   {
    "name": "Soif de sang",
    "description": "Tryndamere s'épanouit lors des combats, ce qui accroît ses dégâts d'attaque au fur et à mesure qu'il subit des blessures. Il peut lancer Soif de sang pour consommer sa Fureur et se soigner.",
    "image": "TryndamereQ.png"
   },
   {
    "name": "Moquerie",
    "description": "Tryndamere lance un hurlement, réduisant les dégâts d'attaque des champions proches. De plus, les ennemis ayant le dos tourné voient leur vitesse de déplacement être réduite.",
    "image": "TryndamereW.png"
   },
   {
    "name": "Balafre",
    "description": "Tryndamere lance un coup de taille vers une unité ciblée, infligeant des dégâts aux ennemis sur son chemin.",
    "image": "TryndamereE.png"
   },
   {
    "name": "Rage inépuisable",
    "description": "La soif de combattre de Tryndamere devient si puissante qu'il ne peut pas mourir, quelles que soient les blessures qu'il subit.",
    "image": "UndyingRage.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Tryndamere des Highlands"
   },
   {
    "num": 2,
    "name": "Roi Tryndamere"
   },
   {
    "num": 3,
    "name": "Tryndamere viking"
   },
   {
    "num": 4,
    "name": "Tryndamere possédé"
   },
   {
    "num": 5,
    "name": "Tryndamere sultan"
   },
   {
    "num": 6,
    "name": "Tryndamere du royaume en guerre"
   },
   {
    "num": 7,
    "name": "Tryndamere du cauchemar"
   },
   {
    "num": 8,
    "name": "Tryndamere chasseur de bêtes"
   },
   {
    "num": 9,
    "name": "Tryndamere techno-chimique"
   },
   {
    "num": 10,
    "name": "Tryndamere lune de sang"
   },
   {
    "num": 18,
    "name": "Tryndamere héraut de la nuit"
   },
   {
    "num": 27,
    "name": "Tryndamere héros de guerre"
   },
   {
    "num": 37,
    "name": "Tryndamere Darkin"
   }
  ]
 },
 {
  "id": "TwistedFate",
  "name": "Twisted Fate",
  "title": "Maître des cartes",
  "partype": "Mana",
  "range": 525,
  "blurb": "Twisted Fate est un virtuose des cartes à la réputation ambiguë qui a parcouru le monde entier pour l'éblouir de son charme et de ses talents, s'attirant l'admiration et la haine des riches comme des pigeons. Il prend rarement les choses au sérieux...",
  "passive": {
   "name": "Dé pipé",
   "description": "Quand il tue une unité, Twisted Fate lance son dé « porte-bonheur » et reçoit entre 1 et 6 PO supplémentaires.",
   "image": "Cardmaster_SealFate.png"
  },
  "spells": [
   {
    "name": "Atouts",
    "description": "Twisted Fate tire trois cartes qui infligent des dégâts à toutes les unités qu'elles transpercent.",
    "image": "WildCards.png"
   },
   {
    "name": "Bonne pioche",
    "description": "Twisted Fate choisit une carte dans son paquet et l'utilise pour l'attaque suivante, gagnant des effets supplémentaires.",
    "image": "PickACard.png"
   },
   {
    "name": "Paquet",
    "description": "Twisted Fate inflige des dégâts supplémentaires toutes les 4 attaques. En outre, sa vitesse d'attaque est augmentée.",
    "image": "CardmasterStack.png"
   },
   {
    "name": "Destinée",
    "description": "Twisted Fate prédit le destin de ses ennemis, révélant les champions ennemis et permettant d'utiliser Portail, ce qui téléporte Twisted Fate à un endroit de la carte en 1.5 sec.",
    "image": "Destiny.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Twisted Fate PAX"
   },
   {
    "num": 2,
    "name": "Twisted Fate valet de cœur"
   },
   {
    "num": 3,
    "name": "Twisted Fate le magnifique"
   },
   {
    "num": 4,
    "name": "Twisted Fate tango"
   },
   {
    "num": 5,
    "name": "Twisted Fate de l'Ouest"
   },
   {
    "num": 6,
    "name": "Twisted Fate mousquetaire"
   },
   {
    "num": 7,
    "name": "Twisted Fate des enfers"
   },
   {
    "num": 8,
    "name": "Twisted Fate carton rouge"
   },
   {
    "num": 9,
    "name": "Twisted Fate voleur à la tire"
   },
   {
    "num": 10,
    "name": "Twisted Fate lune de sang"
   },
   {
    "num": 11,
    "name": "Twisted Fate Pulsefire"
   },
   {
    "num": 13,
    "name": "Twisted Fate de l'Odyssée"
   },
   {
    "num": 23,
    "name": "DWG Twisted Fate"
   },
   {
    "num": 25,
    "name": "Twisted Fate cauchemar criminel"
   },
   {
    "num": 36,
    "name": "Twisted Fate astro-groove"
   },
   {
    "num": 45,
    "name": "Twisted Fate héros de guerre"
   }
  ]
 },
 {
  "id": "Twitch",
  "name": "Twitch",
  "title": "Semeur de peste",
  "partype": "Mana",
  "range": 550,
  "blurb": "Rat de Zaun, pesteux de naissance, connaisseur en saleté par passion, Twitch n'a pas peur de se salir les pattes. Armé d'une arbalète chimique qu'il pointe droit sur le cœur de Piltover, Twitch s'est juré de montrer aux gens de la surface à quel point...",
  "passive": {
   "name": "Venin mortel",
   "description": "Les attaques de base de Twitch contaminent sa cible %i:OnHit% à l'impact, lui infligeant des dégâts bruts chaque seconde.",
   "image": "Twitch_Passive.png"
  },
  "spells": [
   {
    "name": "Embuscade",
    "description": "Twitch se camoufle pendant un court instant et sa vitesse de déplacement est augmentée. Quand il quitte son camouflage, sa vitesse d'attaque est augmentée pendant un court instant. Quand un champion ennemi affecté par Venin mortel meurt, le délai de récupération d'Embuscade prend fin.",
    "image": "TwitchHideInShadows.png"
   },
   {
    "name": "Dose de venin",
    "description": "Twitch projette une dose de venin qui explose sur une zone, ralentissant les cibles et leur infligeant Venin mortel.",
    "image": "TwitchVenomCask.png"
   },
   {
    "name": "Contamination",
    "description": "Twitch contamine encore plus les ennemis empoisonnés avec de terribles maladies.",
    "image": "TwitchExpunge.png"
   },
   {
    "name": "Panique",
    "description": "Twitch libère toute la puissance de son arbalète, tirant des carreaux à longue portée qui transpercent tous les ennemis touchés.",
    "image": "TwitchFullAutomatic.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Twitch le boss"
   },
   {
    "num": 2,
    "name": "Twitch de Whistler"
   },
   {
    "num": 3,
    "name": "Twitch médiéval"
   },
   {
    "num": 4,
    "name": "Twitch gangster"
   },
   {
    "num": 5,
    "name": "Twitch Vandale"
   },
   {
    "num": 6,
    "name": "Twitch pickpocket"
   },
   {
    "num": 7,
    "name": "SSW Twitch"
   },
   {
    "num": 8,
    "name": "Twitch de la section Oméga"
   },
   {
    "num": 12,
    "name": "Twitch roi des glaces"
   },
   {
    "num": 27,
    "name": "Twitch Sombrepas"
   },
   {
    "num": 36,
    "name": "Twitch tueur de dragons"
   },
   {
    "num": 45,
    "name": "Twitch de l'Ouest"
   },
   {
    "num": 55,
    "name": "Twitch au fromage"
   },
   {
    "num": 64,
    "name": "Twitch arbalète à eau"
   }
  ]
 },
 {
  "id": "Udyr",
  "name": "Udyr",
  "title": "Gardien des esprits",
  "partype": "Mana",
  "range": 125,
  "blurb": "Udyr est le plus puissant des Gardiens des esprits, il communie avec l'ensemble des esprits qui habitent Freljord. Il comprend leurs besoins avec empathie et il est capable de canaliser et de transformer leur énergie éthérée pour alimenter son propre...",
  "passive": {
   "name": "Canalisation des esprits",
   "description": "Udyr possède quatre compétences de base qu'il peut utiliser pour changer de posture. Réactiver une compétence renouvelle ses effets et en ajoute d'autres. De plus, après avoir utilisé une compétence, les deux prochaines attaques d'Udyr gagnent de la vitesse d'attaque.",
   "image": "Udyr_P.png"
  },
  "spells": [
   {
    "name": "Griffe sauvage",
    "description": "Udyr gagne de la vitesse d'attaque et ses deux prochaines attaques infligent des dégâts physiques supplémentaires. Réactivation : Udyr gagne encore plus de vitesse d'attaque et ses deux prochaines attaques font tomber la foudre sur la cible.",
    "image": "UdyrQ.png"
   },
   {
    "name": "Cape de fer",
    "description": "Udyr gagne un bouclier et ses deux prochaines attaques lui rendent des PV. Réactivation : Udyr gagne un bouclier encore plus puissant et récupère des PV selon ses PV max en quelques secondes.",
    "image": "UdyrW.png"
   },
   {
    "name": "Piétinement flamboyant",
    "description": "Udyr gagne de la vitesse de déplacement et sa première attaque contre chaque cible étourdit celle-ci. Réactivation : Udyr gagne encore plus de vitesse de déplacement et devient immunisé contre les effets immobilisants pendant quelques secondes.",
    "image": "UdyrE.png"
   },
   {
    "name": "Tempête spirituelle",
    "description": "Udyr s'entoure d'une tempête glaciale, blessant et ralentissant les ennemis proches. Réactivation : Udyr renforce et libère la tempête. Elle suit alors les ennemis et inflige des dégâts supplémentaires.",
    "image": "UdyrR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Udyr ceinture noire"
   },
   {
    "num": 2,
    "name": "Udyr primitif"
   },
   {
    "num": 3,
    "name": "Udyr gardien des esprits"
   },
   {
    "num": 4,
    "name": "Udyr incognito"
   },
   {
    "num": 5,
    "name": "Udyr oracle draconique"
   },
   {
    "num": 6,
    "name": "Udyr maître de l'encre"
   }
  ]
 },
 {
  "id": "Urgot",
  "name": "Urgot",
  "title": "Broyeur",
  "partype": "Mana",
  "range": 350,
  "blurb": "Autrefois, Urgot était un puissant bourreau noxien. Il fut trahi par l'empire pour lequel il avait tant tué. Ceint de chaînes de fer, il fut contraint d'apprendre le vrai sens de la force dans les Oubliettes, une mine de forçats située dans les...",
  "passive": {
   "name": "Flammes purificatrices",
   "description": "Les attaques de base et Géhenne d'Urgot font jaillir des jets de flammes de ses jambes, infligeant des dégâts physiques.",
   "image": "Urgot_Passive.png"
  },
  "spells": [
   {
    "name": "Torpille corrosive",
    "description": "Tire une torpille dans la zone ciblée. L'explosion inflige des dégâts physiques aux ennemis et les ralentit.",
    "image": "UrgotQ.png"
   },
   {
    "name": "Géhenne",
    "description": "Urgot ralentit tout en déchargeant son arme sur les ennemis proches. Il vise en priorité les champions ennemis qu'il a récemment frappés avec d'autres compétences et il déclenche Flammes purificatrices.",
    "image": "UrgotW.png"
   },
   {
    "name": "Mépris",
    "description": "Urgot fonce dans une direction, s'entoure d'un bouclier et piétine les ennemis sur son passage (hors champions). S'il percute un champion ennemi, il s'arrête et le projette hors de son chemin.",
    "image": "UrgotE.png"
   },
   {
    "name": "Règne de la terreur",
    "description": "Urgot tire un trépan qui empale le premier champion ennemi touché. Si ce champion tombe sous un certain seuil de PV, Urgot considère qu'il est trop faible et peut l'exécuter.",
    "image": "UrgotR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Crabgot ennemi géant"
   },
   {
    "num": 2,
    "name": "Urgot le boucher"
   },
   {
    "num": 3,
    "name": "Proto Urgot"
   },
   {
    "num": 9,
    "name": "Urgot de l'Ouest"
   },
   {
    "num": 15,
    "name": "Urgot cosplay Gardien des pyjamas"
   },
   {
    "num": 23,
    "name": "Urgot Nuit d'effroi"
   },
   {
    "num": 32,
    "name": "Urgot plombier de l'extrême"
   },
   {
    "num": 41,
    "name": "Urgot dieu ancien"
   }
  ]
 },
 {
  "id": "Varus",
  "name": "Varus",
  "title": "Flèche de la vengeance",
  "partype": "Mana",
  "range": 575,
  "blurb": "Membre de la race antique des Darkin, Varus était en son temps un assassin cruel qui aimait torturer ses ennemis, les conduisant jusqu'aux portes de la folie avant de les achever d'une flèche. À la fin de la Guerre des Darkin, il fut emprisonné. Des...",
  "passive": {
   "name": "Vengeance incarnée",
   "description": "Quand il tue un ennemi ou quand il réussit une assistance, Varus gagne temporairement des dégâts d'attaque et de la puissance. Ce bonus est plus important si l'ennemi tué est un champion.",
   "image": "VarusPassive.png"
  },
  "spells": [
   {
    "name": "Flèche perforante",
    "description": "Varus effectue un tir puissant dont les dégâts et la portée augmentent avec la durée de la charge.",
    "image": "VarusQ.png"
   },
   {
    "name": "Carquois meurtri",
    "description": "Passive : les attaques de base de Varus infligent des dégâts magiques supplémentaires ainsi que Meurtrissure. Les autres compétences de Varus déclenchent Meurtrissure, infligeant des dégâts magiques en fonction des PV max de la cible. Active : Varus renforce sa prochaine Flèche perforante.",
    "image": "VarusW.png"
   },
   {
    "name": "Pluie de flèches",
    "description": "Varus tire une pluie de flèches qui inflige des dégâts physiques et souille le sol. Le sol souillé réduit la vitesse de déplacement des ennemis et réduit les soins qu'ils reçoivent et leur régénération.",
    "image": "VarusE.png"
   },
   {
    "name": "Chaîne corruptrice",
    "description": "Varus lance une vrille de corruption qui blesse et immobilise le premier champion ennemi touché et qui se propage ensuite vers les champions non infectés proches, les immobilisant eux aussi en les touchant.",
    "image": "VarusR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Varus au cristal impur"
   },
   {
    "num": 2,
    "name": "Varus à l'arc pur"
   },
   {
    "num": 3,
    "name": "Varus arctique"
   },
   {
    "num": 4,
    "name": "Varus cœur-de-cible"
   },
   {
    "num": 5,
    "name": "Varus rôdeur"
   },
   {
    "num": 6,
    "name": "Varus du pulsar sombre"
   },
   {
    "num": 7,
    "name": "Varus conquérant"
   },
   {
    "num": 9,
    "name": "Varus infernal"
   },
   {
    "num": 16,
    "name": "PROJET : Varus"
   },
   {
    "num": 17,
    "name": "Varus chasseur cosmique"
   },
   {
    "num": 34,
    "name": "Varus de l'Ouest"
   },
   {
    "num": 44,
    "name": "Varus lune de neige"
   },
   {
    "num": 53,
    "name": "Varus empyréen"
   },
   {
    "num": 60,
    "name": "Varus fleur spirituelle"
   },
   {
    "num": 69,
    "name": "T1 Varus"
   }
  ]
 },
 {
  "id": "Vayne",
  "name": "Vayne",
  "title": "Chasseresse nocturne",
  "partype": "Mana",
  "range": 550,
  "blurb": "Shauna Vayne est une chasseuse de monstres mortelle et sans scrupule. Originaire de Demacia, elle voue sa vie à la destruction du démon qui a assassiné sa famille. Armée d'une arbalète montée sur son poignet et dotée d'un cœur rongé par le désir de...",
  "passive": {
   "name": "Chasseresse nocturne",
   "description": "Vayne traque sans relâche les êtres malfaisants, gagnant de la vitesse de déplacement vers les champions ennemis proches.",
   "image": "Vayne_NightHunter.png"
  },
  "spells": [
   {
    "name": "Roulade",
    "description": "Vayne fait une roulade et se positionne pour mieux viser. Sa prochaine attaque inflige des dégâts supplémentaires.",
    "image": "VayneTumble.png"
   },
   {
    "name": "Carreaux d'argent",
    "description": "Vayne trempe ses carreaux dans de l'argent, un métal nocif pour les êtres maléfiques. La troisième attaque ou compétence consécutive contre une même cible inflige un pourcentage des PV max de la cible sous forme de dégâts bruts supplémentaires.",
    "image": "VayneSilveredBolts.png"
   },
   {
    "name": "Condamnation",
    "description": "Vayne prend l'arbalète qu'elle porte sur le dos et tire un carreau gigantesque sur sa cible, lui infligeant des dégâts et la projetant en arrière. Si la cible percute le décor, elle est empalée, ce qui lui inflige des dégâts supplémentaires et l'étourdit.",
    "image": "VayneCondemn.png"
   },
   {
    "name": "Combat ultime",
    "description": "Vayne se prépare à un combat épique ; ses dégâts d'attaque augmentent, elle devient invisible pendant Roulade, le délai de récupération de Roulade est réduit et le bonus de vitesse de Chasseresse nocturne est augmenté.",
    "image": "VayneInquisition.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Vayne justicière"
   },
   {
    "num": 2,
    "name": "Vayne aristocrate"
   },
   {
    "num": 3,
    "name": "Vayne tueuse de dragons"
   },
   {
    "num": 4,
    "name": "Vayne cœur-de-cible"
   },
   {
    "num": 5,
    "name": "SKT T1 Vayne"
   },
   {
    "num": 6,
    "name": "Vayne à l'arbalète pure"
   },
   {
    "num": 10,
    "name": "Vayne voleuse d'âmes"
   },
   {
    "num": 11,
    "name": "PROJET : Vayne"
   },
   {
    "num": 12,
    "name": "Vayne pyrotechnicienne"
   },
   {
    "num": 13,
    "name": "Vayne pyrotechnicienne prestige"
   },
   {
    "num": 14,
    "name": "Vayne fleur spirituelle"
   },
   {
    "num": 15,
    "name": "FPX Vayne"
   },
   {
    "num": 25,
    "name": "Vayne Sentinelle"
   },
   {
    "num": 32,
    "name": "Vayne chauve-souris de combat"
   },
   {
    "num": 33,
    "name": "Vayne pyrotechnicienne prestige (2022)"
   },
   {
    "num": 44,
    "name": "Vayne héraut de l'aube"
   },
   {
    "num": 55,
    "name": "Vayne dracomancienne"
   },
   {
    "num": 64,
    "name": "Vayne légende transcendée"
   },
   {
    "num": 67,
    "name": "Vayne malédiction démoniaque"
   }
  ]
 },
 {
  "id": "Veigar",
  "name": "Veigar",
  "title": "Seigneur des maléfices",
  "partype": "Mana",
  "range": 550,
  "blurb": "Maître enthousiaste de la magie noire, Veigar s'est approprié des pouvoirs que peu de mortels osent approcher. Habitant de Bandle à l'esprit libre, il veut repousser les limites de la magie yordle et se tourner vers les textes arcaniques qui sont restés...",
  "passive": {
   "name": "Pouvoir maléfique phénoménal",
   "description": "Veigar est le plus grand mal qui ait jamais frappé Runeterra, et son pouvoir est encore en pleine croissance ! Frapper un champion ennemi avec une compétence, tuer un champion ou effectuer une assistance octroie à Veigar un bonus permanent en puissance.",
   "image": "VeigarEntropy.png"
  },
  "spells": [
   {
    "name": "Coup malin",
    "description": "Veigar lance une boule d'énergie des ténèbres, infligeant des dégâts magiques aux deux premiers ennemis touchés. Les unités tuées par cette compétence confèrent à Veigar un gain de puissance permanent.",
    "image": "VeigarBalefulStrike.png"
   },
   {
    "name": "Matière noire",
    "description": "Veigar fait tomber de la matière noire pour infliger des dégâts magiques à ses adversaires. Les effets Pouvoir maléfique phénoménal cumulés réduisent le délai de récupération de Matière noire.",
    "image": "VeigarDarkMatter.png"
   },
   {
    "name": "Profanation",
    "description": "Veigar distord l'espace dans la zone ciblée, créant une cage qui étourdit les ennemis qui la traversent.",
    "image": "VeigarEventHorizon.png"
   },
   {
    "name": "Explosion primordiale",
    "description": "Lance de l'énergie explosive sur le champion ennemi ciblé, infligeant d'importants dégâts magiques qui augmentent avec les PV manquants de la cible.",
    "image": "VeigarR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Veigar le mage blanc"
   },
   {
    "num": 2,
    "name": "Veigar curling"
   },
   {
    "num": 3,
    "name": "Veigar barbe grise"
   },
   {
    "num": 4,
    "name": "Veigar lutin"
   },
   {
    "num": 5,
    "name": "Baron von Veigar"
   },
   {
    "num": 6,
    "name": "Veigar classieux"
   },
   {
    "num": 7,
    "name": "Maléfique père Veigar"
   },
   {
    "num": 8,
    "name": "Veigar boss de fin"
   },
   {
    "num": 9,
    "name": "Veigar de la section Oméga"
   },
   {
    "num": 13,
    "name": "Veigar sylvestre"
   },
   {
    "num": 23,
    "name": "Veigar cosplay Corgnon"
   },
   {
    "num": 32,
    "name": "Veigar astronaute"
   },
   {
    "num": 41,
    "name": "Veigar dresseur de monstres"
   },
   {
    "num": 51,
    "name": "Veigar abeille"
   },
   {
    "num": 60,
    "name": "Veigar Nuit d'effroi"
   },
   {
    "num": 67,
    "name": "Veigar chambre magmatique prestige"
   }
  ]
 },
 {
  "id": "Velkoz",
  "name": "Vel'Koz",
  "title": "Œil du Néant",
  "partype": "Mana",
  "range": 525,
  "blurb": "On ne sait pas trop si Vel'Koz fut le premier monstre du Néant à émerger à Runeterra, mais il est certain qu'aucun autre n'a jamais égalé la froideur calculatrice de sa cruauté. Alors que ses semblables dévorent ou profanent tout ce qui les entoure, il...",
  "passive": {
   "name": "Décomposition organique",
   "description": "Les compétences de Vel'Koz appliquent des effets Décomposition organique aux ennemis touchés. À 3 effets cumulés, l'ennemi subit une explosion de dégâts bruts.",
   "image": "VelKoz_Passive.png"
  },
  "spells": [
   {
    "name": "Fission du plasma",
    "description": "Vel'Koz tire un projectile de plasma qui se divise en deux quand il touche un ennemi ou quand la compétence est réactivée. Le projectile ralentit et blesse à l'impact.",
    "image": "VelkozQ.png"
   },
   {
    "name": "Ouverture de faille",
    "description": "Vel'Koz ouvre une faille vers le Néant, infligeant des dégâts initiaux. Après un court délai, la faille explose et inflige des dégâts secondaires.",
    "image": "VelkozW.png"
   },
   {
    "name": "Dislocation tectonique",
    "description": "Vel'Koz provoque une explosion dans une zone, projetant les ennemis dans les airs et repoussant légèrement les ennemis proches.",
    "image": "VelkozE.png"
   },
   {
    "name": "Désintégrateur de formes de vie",
    "description": "Vel'Koz tire un rayon canalisé qui suit le curseur pendant 2.5 sec et inflige des dégâts magiques. Les champions ennemis qui sont des sujets d'étude (affectés par Décomposition organique) subissent à la place des dégâts bruts.",
    "image": "VelkozR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Proto Vel'Koz"
   },
   {
    "num": 2,
    "name": "Vel'Koz aux rayons purs"
   },
   {
    "num": 3,
    "name": "Vel'Koz incognito"
   },
   {
    "num": 4,
    "name": "Vel'Koz infernal"
   },
   {
    "num": 11,
    "name": "Vel'Koz des glaces noires"
   },
   {
    "num": 20,
    "name": "Vel'Koz abeille"
   },
   {
    "num": 29,
    "name": "Vel'Koz spaghetti"
   }
  ]
 },
 {
  "id": "Vex",
  "name": "Vex",
  "title": "Ombre du désespoir",
  "partype": "Mana",
  "range": 550,
  "blurb": "Au cœur des terribles Îles obscures et de leur brume spectrale, une yordle solitaire se complaît dans son malheur. Vex se protège de la gaieté, de l'excitation et des gens « normaux » dont le monde extérieur regorge grâce à une dose inépuisable...",
  "passive": {
   "name": "Malheur et Désespoir",
   "description": "Vex est régulièrement renforcée, ce qui permet à sa prochaine compétence de base d'effrayer les ennemis et d'interrompre les ruées. Chaque fois qu'un ennemi proche fait une ruée, Vex applique une marque qui, si elle est consommée, inflige des dégâts supplémentaires et réduit le délai de récupération du renforcement.",
   "image": "Icons_Vex_Passive.png"
  },
  "spells": [
   {
    "name": "Mistral perdant",
    "description": "Vex lance un projectile qui inflige des dégâts et qui accélère pendant son vol.",
    "image": "VexQ.png"
   },
   {
    "name": "Lâchez-moi !",
    "description": "Vex gagne un bouclier et blesse les ennemis proches.",
    "image": "VexW.png"
   },
   {
    "name": "Ténèbres imminentes",
    "description": "Vex invoque une zone qui blesse et ralentit les ennemis en plus d'appliquer Désespoir sur eux.",
    "image": "VexE.png"
   },
   {
    "name": "Déferlement d'Ombre",
    "description": "Vex tire un projectile qui marque un champion ennemi. Elle peut réactiver cette compétence pour se ruer sur cet ennemi et lui infliger des dégâts.",
    "image": "VexR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Vex héraut de l'aube"
   },
   {
    "num": 10,
    "name": "Vex empyréenne"
   },
   {
    "num": 20,
    "name": "Vex visionnaire"
   },
   {
    "num": 29,
    "name": "Vex clown triste"
   }
  ]
 },
 {
  "id": "Vi",
  "name": "Vi",
  "title": "Pacifieuse de Piltover",
  "partype": "Mana",
  "range": 125,
  "blurb": "Élevée dans les quartiers louches de Zaun, Vi est une femme sans peur, mais pas sans reproche, au tempérament bouillant, impulsif, qui n'a qu'un respect mesuré pour l'autorité. Elle a toujours été une survivante astucieuse, que ce soit lorsqu'elle...",
  "passive": {
   "name": "Bouclier antichoc",
   "description": "Vi charge un bouclier sur la durée. Le bouclier peut être activé en frappant un ennemi avec une compétence.",
   "image": "ViPassive.png"
  },
  "spells": [
   {
    "name": "Brise-coffre",
    "description": "Vi charge ses gants et balance un coup de poing destructeur qui l'entraîne vers l'avant. Les ennemis touchés sont repoussés et subissent un effet Coups fracassants.",
    "image": "ViQ.png"
   },
   {
    "name": "Coups fracassants",
    "description": "Les coups de poing de Vi brisent l'armure de son adversaire, infligeant des dégâts supplémentaires et augmentant sa vitesse d'attaque.",
    "image": "ViW.png"
   },
   {
    "name": "Force implacable",
    "description": "La prochaine attaque de Vi traversera sa cible, infligeant des dégâts aux ennemis qui se trouvent derrière.",
    "image": "ViE.png"
   },
   {
    "name": "Mise en demeure",
    "description": "Vi fonce sur un ennemi, écartant ceux qui sont sur son passage. Quand elle atteint sa cible, elle la projette dans les airs, saute par-dessus et la renvoie au sol.",
    "image": "ViR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Vi de l'unité Néon"
   },
   {
    "num": 2,
    "name": "Agent Vi"
   },
   {
    "num": 3,
    "name": "Vi séductrice"
   },
   {
    "num": 4,
    "name": "Vi démoniaque"
   },
   {
    "num": 5,
    "name": "Vi du royaume en guerre"
   },
   {
    "num": 11,
    "name": "PROJET : Vi"
   },
   {
    "num": 12,
    "name": "Vi bourreau des cœurs"
   },
   {
    "num": 20,
    "name": "Vi psychoguerrière"
   },
   {
    "num": 29,
    "name": "Vi de la basse-ville d'Arcane"
   },
   {
    "num": 30,
    "name": "Vi cœur brisé"
   },
   {
    "num": 39,
    "name": "Vi embuscade férale"
   },
   {
    "num": 48,
    "name": "Vi bagarreuse d'Arcane"
   },
   {
    "num": 49,
    "name": "T1 Vi"
   }
  ]
 },
 {
  "id": "Viego",
  "name": "Viego",
  "title": "Roi déchu",
  "partype": "Aucune",
  "range": 200,
  "blurb": "Autrefois souverain d'un royaume perdu depuis longtemps, Viego mourut il y a plus de mille ans lorsqu'il tenta de ramener sa femme d'entre les morts. Cela causa la catastrophe magique connue sous le nom de la Ruine. Devenu un puissant spectre torturé...",
  "passive": {
   "name": "Assujettissement",
   "description": "Les ennemis qui meurent devant Viego deviennent des spectres. Quand il attaque un spectre, Viego prend temporairement le contrôle du corps de l'ennemi mort, récupérant un pourcentage des PV max de la cible et gagnant l'accès à ses compétences de base et à ses objets. Viego ne gagne pas l'accès à l'ultime de la cible, mais peut lancer son propre ultime gratuitement.",
   "image": "Viego_Passive.png"
  },
  "spells": [
   {
    "name": "Lame du roi déchu",
    "description": "La lame spectrale de Viego inflige passivement un pourcentage des PV actuels de la cible en dégâts supplémentaires à l'impact et frappe deux fois les ennemis qu'il a récemment touchés avec une compétence, leur volant au passage des PV. Viego peut activer cette compétence pour donner un coup d'estoc, empalant ainsi les ennemis devant lui.",
    "image": "ViegoQ.png"
   },
   {
    "name": "Gueule spectrale",
    "description": "Viego charge son attaque avant de se ruer vers l'avant, projetant une boule de Brume noire concentrée qui étourdit le premier ennemi touché.",
    "image": "ViegoW.png"
   },
   {
    "name": "Chemin tourmenté",
    "description": "Viego ordonne à la Brume noire de hanter et entourer un élément de terrain. Viego peut se cacher dans la Brume sous forme de spectre, ce qui le camoufle et augmente ses vitesses de déplacement et d'attaque.",
    "image": "ViegoE.png"
   },
   {
    "name": "Cœur brisé",
    "description": "Viego se téléporte à un endroit proche et exécute un champion ennemi à l'arrivée, lui transperçant le cœur et provoquant une onde de choc destructrice qui repousse les alliés de cet ennemi.",
    "image": "ViegoR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Viego bête lunaire"
   },
   {
    "num": 10,
    "name": "Viego Dissonance de Pentakill"
   },
   {
    "num": 19,
    "name": "EDG Viego"
   },
   {
    "num": 21,
    "name": "Roi Viego"
   },
   {
    "num": 30,
    "name": "Viego combattant spirituel"
   },
   {
    "num": 37,
    "name": "Viego des Worlds 2024"
   },
   {
    "num": 43,
    "name": "Viego roi revenant"
   }
  ]
 },
 {
  "id": "Viktor",
  "name": "Viktor",
  "title": "Héraut de l'arcane",
  "partype": "Mana",
  "range": 525,
  "blurb": "Passant d'être humain maladif à un être entièrement biomécanique, Viktor a adopté sa glorieuse évolution et est devenu une sorte de messie pour ses adeptes. Il a sacrifié sa propre humanité, convaincu qu'éliminer ses émotions éliminerait ses souffrances...",
  "passive": {
   "name": "Glorieuse évolution",
   "description": "Viktor gagne des fragments Hextech chaque fois qu'il tue un ennemi. Tous les 100 fragments Hextech, Viktor améliore définitivement une de ses compétences actives. Après avoir amélioré toutes ses compétences de base, il peut récupérer 100 fragments Hextech pour améliorer sa compétence ultime.",
   "image": "Viktor_Passive.png"
  },
  "spells": [
   {
    "name": "Siphonnage",
    "description": "Viktor inflige des dégâts magiques à une unité ennemie, obtient un bouclier et renforce sa prochaine attaque de base. Amélioration : le bouclier de Siphonnage est augmenté de 60% et Viktor gagne de la vitesse de déplacement bonus après le lancement.",
    "image": "ViktorQ.png"
   },
   {
    "name": "Champ gravitationnel",
    "description": "Viktor crée un champ gravitationnel qui ralentit les ennemis dans son rayon d'action. Les ennemis qui restent trop longtemps dans le champ sont étourdis. Amélioration : les compétences de Viktor ralentissent les ennemis touchés.",
    "image": "ViktorW.png"
   },
   {
    "name": "Rayon Hextech",
    "description": "Viktor utilise son bras biomécanique pour tirer un rayon Hextech en ligne droite, infligeant des dégâts à tous les ennemis sur son passage. Amélioration : le rayon Hextech provoque une explosion dans son sillage, infligeant des dégâts magiques.",
    "image": "ViktorE.png"
   },
   {
    "name": "Tempête arcanique",
    "description": "Viktor crée une tempête arcanique dans une zone, infligeant des dégâts magiques et interrompant les canalisations ennemies. La tempête inflige périodiquement des dégâts magiques à tous les ennemis proches et peut être redirigée par Viktor. Amélioration : la tempête arcanique se déplace 25% plus vite. Quand un champion meurt après qu'elle lui a infligé des dégâts, elle grandit et sa durée est augmentée.",
    "image": "ViktorR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Viktor ex machina"
   },
   {
    "num": 2,
    "name": "Viktor prototype"
   },
   {
    "num": 3,
    "name": "Viktor créateur"
   },
   {
    "num": 4,
    "name": "Viktor thanatophore"
   },
   {
    "num": 5,
    "name": "Viktor psychoguerrier"
   },
   {
    "num": 14,
    "name": "Viktor de l'Ouest"
   },
   {
    "num": 24,
    "name": "Viktor sauveur d'Arcane"
   },
   {
    "num": 25,
    "name": "Viktor héraut des machines"
   }
  ]
 },
 {
  "id": "Vladimir",
  "name": "Vladimir",
  "title": "Saigneur pourpre",
  "partype": "Afflux sanguin",
  "range": 450,
  "blurb": "Assoiffé de sang humain, Vladimir influe sur la politique de Noxus depuis les premiers jours de l'empire. En plus d'allonger surnaturellement sa vie, sa maîtrise de l'hémomancie lui permet de contrôler les esprits et les corps des autres aussi aisément...",
  "passive": {
   "name": "Pacte de sang",
   "description": "Vladimir gagne 1 pt de puissance tous les 30 PV bonus, et 1.6 PV bonus tous les 1 pt de puissance (ces effets ne se cumulent pas entre eux).",
   "image": "VladimirP.png"
  },
  "spells": [
   {
    "name": "Transfusion",
    "description": "Vladimir vole les PV de l'ennemi ciblé. Quand la jauge de ressource de Vladimir est pleine, Transfusion infligera beaucoup plus de dégâts et rendra beaucoup plus de PV pendant un court instant.",
    "image": "VladimirQ.png"
   },
   {
    "name": "Bain de sang",
    "description": "Vladimir plonge dans une flaque de sang, devenant impossible à cibler pendant 2 sec. Les ennemis dans la flaque sont ralentis et Vladimir peut aspirer leur vie.",
    "image": "VladimirSanguinePool.png"
   },
   {
    "name": "Vagues de sang",
    "description": "Vladimir dépense ses propres PV pour charger un orbe de sang qui, une fois lâché, infligera des dégâts de zone autour de lui. Les Vagues de sang peuvent être bloquées par les unités ennemies.",
    "image": "VladimirE.png"
   },
   {
    "name": "Peste sanguine",
    "description": "Vladimir contamine une zone avec une peste virulente. Les ennemis infectés subissent plus de dégâts pendant la durée de la compétence. Après quelques secondes, Peste sanguine inflige des dégâts magiques aux ennemis infectés et rend des PV à Vladimir pour chaque champion ennemi touché.",
    "image": "VladimirHemoplague.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Comte Vladimir"
   },
   {
    "num": 2,
    "name": "Marquis Vladimir"
   },
   {
    "num": 3,
    "name": "Vladimir nosferatu"
   },
   {
    "num": 4,
    "name": "Vladimir biker"
   },
   {
    "num": 5,
    "name": "Vladimir sanguinaire"
   },
   {
    "num": 6,
    "name": "Vladimir voleur d'âmes"
   },
   {
    "num": 7,
    "name": "Vladiplômé"
   },
   {
    "num": 8,
    "name": "Vladimir des eaux sombres"
   },
   {
    "num": 14,
    "name": "Vladimir héraut de la nuit"
   },
   {
    "num": 21,
    "name": "Vladimir dévoreur cosmique"
   },
   {
    "num": 30,
    "name": "Vladimir Café Chouchous"
   },
   {
    "num": 39,
    "name": "Vladimir de l'Alliance brisée"
   },
   {
    "num": 48,
    "name": "Vladimir bal masqué de la Rose noire"
   },
   {
    "num": 49,
    "name": "Vladimir psychoguerrier"
   }
  ]
 },
 {
  "id": "Volibear",
  "name": "Volibear",
  "title": "Tempête impitoyable",
  "partype": "Mana",
  "range": 150,
  "blurb": "Pour ceux qui le vénèrent encore, Volibear est l'incarnation de la tempête. Destructeur, sauvage et déterminé, il existait bien avant que les mortels n'arpentent la toundra de Freljord ; désormais, il défend férocement les terres qu'il a créées avec sa...",
  "passive": {
   "name": "Tempête impitoyable",
   "description": "Les attaques et les compétences de Volibear augmentent sa vitesse d'attaque. Au bout d'un moment, ses attaques infligent des dégâts magiques supplémentaires aux ennemis proches.",
   "image": "Volibear_Icon_P.png"
  },
  "spells": [
   {
    "name": "Coup fulgurant",
    "description": "Volibear gagne de la vitesse en direction des ennemis, étourdissant et blessant le premier qu'il attaque.",
    "image": "VolibearQ.png"
   },
   {
    "name": "Folie mutilatrice",
    "description": "Volibear blesse grièvement un ennemi, appliquant ses effets à l'impact et le marquant. Relancer cette compétence sur la même cible inflige des dégâts supplémentaires et soigne Volibear.",
    "image": "VolibearW.png"
   },
   {
    "name": "Foudroiement",
    "description": "Volibear fait tomber la foudre à l'endroit ciblé, blessant et ralentissant les ennemis tout en obtenant un bouclier s'il est dans le rayon de l'explosion.",
    "image": "VolibearE.png"
   },
   {
    "name": "Tempête incarnée",
    "description": "Volibear bondit vers l'endroit ciblé, ralentissant et blessant les ennemis sous lui tout en gagnant des PV supplémentaires. Les tourelles ennemies proches de son point d'atterrissage sont temporairement désactivées.",
    "image": "VolibearR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Fulguro Volibear"
   },
   {
    "num": 2,
    "name": "Volibear nordique"
   },
   {
    "num": 3,
    "name": "Volibear runique"
   },
   {
    "num": 4,
    "name": "Capitaine Volibear"
   },
   {
    "num": 5,
    "name": "Volibear El Rayo"
   },
   {
    "num": 6,
    "name": "Volibear aux mille piques"
   },
   {
    "num": 7,
    "name": "Volibear dragon de la dualité"
   },
   {
    "num": 9,
    "name": "Volibear dragon de la dualité prestige"
   },
   {
    "num": 19,
    "name": "Volibear esprit d'encre"
   },
   {
    "num": 29,
    "name": "Volibear fleur spirituelle onsen"
   },
   {
    "num": 38,
    "name": "Volibear des neiges"
   }
  ]
 },
 {
  "id": "Warwick",
  "name": "Warwick",
  "title": "Fureur déchaînée de Zaun",
  "partype": "Mana",
  "range": 125,
  "blurb": "Warwick est un monstre qui chasse dans les allées grises de Zaun. Métamorphosé à l'issue d'expériences incroyablement douloureuses, son corps est désormais fusionné avec un système complexe de chambres et de pompes, une machinerie qui distille dans ses...",
  "passive": {
   "name": "Soif inextinguible",
   "description": "Les attaques de base de Warwick infligent des dégâts magiques supplémentaires. Si Warwick a moins de 50% de ses PV, il récupère des PV équivalents à ces dégâts. Si Warwick a moins de 25% de ses PV, le montant rendu est triplé.",
   "image": "WarwickP.png"
  },
  "spells": [
   {
    "name": "Dents de la bête",
    "description": "Warwick se jette en avant et mord sa cible, infligeant des dégâts en fonction des PV max de cette cible et récupérant des PV équivalents à une partie des dégâts infligés.",
    "image": "WarwickQ.png"
   },
   {
    "name": "Traque sanguinaire",
    "description": "Warwick repère les ennemis qui ont moins de 50% de leurs PV et obtient contre eux des bonus en vitesse de déplacement et en vitesse d'attaque. Contre les ennemis qui ont moins de 25% de leurs PV, ces bonus sont triplés.",
    "image": "WarwickW.png"
   },
   {
    "name": "Hurlement bestial",
    "description": "Warwick gagne de la réduction des dégâts pendant 2.5 sec. À la fin, ou si la compétence est réactivée, il hurle, ce qui fait fuir les ennemis proches pendant 1 sec.",
    "image": "WarwickE.png"
   },
   {
    "name": "Contrainte infinie",
    "description": "Warwick bondit dans une direction (la distance augmente avec sa vitesse de déplacement bonus), neutralisant le premier champion touché pendant 1.5 sec.",
    "image": "WarwickR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Warwick gris"
   },
   {
    "num": 2,
    "name": "Urf le lamantin"
   },
   {
    "num": 3,
    "name": "Grand méchant Warwick"
   },
   {
    "num": 4,
    "name": "Warwick de la toundra"
   },
   {
    "num": 5,
    "name": "Warwick sauvage"
   },
   {
    "num": 6,
    "name": "Warwick de feu"
   },
   {
    "num": 7,
    "name": "Warwick hyène"
   },
   {
    "num": 8,
    "name": "Warwick maraudeur"
   },
   {
    "num": 9,
    "name": "Urfwick"
   },
   {
    "num": 10,
    "name": "Warwick gardien lunaire"
   },
   {
    "num": 16,
    "name": "PROJET : Warwick"
   },
   {
    "num": 35,
    "name": "Warwick dieu ancien"
   },
   {
    "num": 45,
    "name": "Warwick élu de l'hiver"
   },
   {
    "num": 46,
    "name": "Warwick élu de l'hiver prestige"
   },
   {
    "num": 56,
    "name": "Warwick Vander d'Arcane"
   },
   {
    "num": 58,
    "name": "Warwick limier de guerre"
   }
  ]
 },
 {
  "id": "Xayah",
  "name": "Xayah",
  "title": "Rebelle",
  "partype": "Mana",
  "range": 525,
  "blurb": "Précise et meurtrière, Xayah est une révolutionnaire vastaya menant une guerre personnelle dans le but de sauver son peuple. Elle se sert de sa célérité, de sa ruse et de ses plumes tranchantes comme des rasoirs pour terrasser tous ceux qui se dressent...",
  "passive": {
   "name": "Plumes perçantes",
   "description": "Après avoir utilisé une compétence, les prochaines attaques de base de Xayah frapperont toutes les cibles sur leur passage et laisseront une plume.",
   "image": "XayahPassive.png"
  },
  "spells": [
   {
    "name": "Dagues jumelles",
    "description": "Xayah jette deux dagues qui infligent des dégâts et qui laissent des plumes qu'elle peut rappeler.",
    "image": "XayahQ.png"
   },
   {
    "name": "Plumage mortel",
    "description": "Xayah crée une tempête de lames qui augmente sa vitesse d'attaque et ses dégâts, tout en augmentant sa vitesse de déplacement si elle attaque un champion.",
    "image": "XayahW.png"
   },
   {
    "name": "Appel des lames",
    "description": "Xayah rappelle toutes les plumes qu'elle a posées, infligeant des dégâts et immobilisant les ennemis.",
    "image": "XayahE.png"
   },
   {
    "name": "Rafale de plumes",
    "description": "Xayah bondit dans les airs, devenant impossible à cibler et lançant des dagues qui laissent des plumes qu'elle peut rappeler.",
    "image": "XayahR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Xayah du crépuscule cosmique"
   },
   {
    "num": 2,
    "name": "Xayah cœur tendre"
   },
   {
    "num": 3,
    "name": "SSG Xayah"
   },
   {
    "num": 4,
    "name": "Xayah gardienne des étoiles"
   },
   {
    "num": 8,
    "name": "Xayah sylvestre"
   },
   {
    "num": 17,
    "name": "Xayah phénix courageux"
   },
   {
    "num": 26,
    "name": "Xayah phénix courageux prestige"
   },
   {
    "num": 28,
    "name": "Xayah des arcanes"
   },
   {
    "num": 37,
    "name": "Xayah de l'Alliance brisée"
   },
   {
    "num": 38,
    "name": "Xayah gardienne des étoiles repentie"
   },
   {
    "num": 47,
    "name": "Xayah chauve-souris de combat"
   },
   {
    "num": 57,
    "name": "Xayah de l'Académie du combat"
   }
  ]
 },
 {
  "id": "Xerath",
  "name": "Xerath",
  "title": "Mage suprême",
  "partype": "Mana",
  "range": 525,
  "blurb": "Xerath est un mage transfiguré de la Shurima antique, un être d'énergie arcanique habitant les fragments détruits d'un sarcophage magique. Pendant des millénaires, il est resté prisonnier des sables du désert, mais le retour de Shurima l'a libéré de sa...",
  "passive": {
   "name": "Afflux de mana",
   "description": "Les attaques de base de Xerath restaurent régulièrement du mana. À chaque fois que Xerath tue une unité, ce délai de récupération est réduit.",
   "image": "Xerath_Passive1.png"
  },
  "spells": [
   {
    "name": "Rayon arcanique",
    "description": "Tire un rayon d'énergie à longue portée, infligeant des dégâts magiques à toutes les cibles touchées.",
    "image": "XerathArcanopulseChargeUp.png"
   },
   {
    "name": "Œil de la destruction",
    "description": "Fait tomber un barrage d'énergie arcanique, infligeant des dégâts magiques et ralentissant tous les ennemis dans la zone. Les cibles au centre de la zone d'effet subissent des dégâts supplémentaires et sont ralenties davantage.",
    "image": "XerathArcaneBarrage2.png"
   },
   {
    "name": "Orbe d'électrocution",
    "description": "Étourdit un ennemi et lui inflige des dégâts magiques.",
    "image": "XerathMageSpear.png"
   },
   {
    "name": "Rite arcanique",
    "description": "Xerath s'immobilise et obtient plusieurs tirs de barrage à longue portée.",
    "image": "XerathLocusOfPower2.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Xerath runique"
   },
   {
    "num": 2,
    "name": "Proto Xerath"
   },
   {
    "num": 3,
    "name": "Xerath de la terre brûlée"
   },
   {
    "num": 4,
    "name": "Xerath gardien des sables"
   },
   {
    "num": 5,
    "name": "Xerath du pulsar sombre"
   },
   {
    "num": 12,
    "name": "Xerath des arcanes"
   },
   {
    "num": 21,
    "name": "Xerath astronaute"
   },
   {
    "num": 30,
    "name": "Xerath Crystalis Indomitus"
   },
   {
    "num": 32,
    "name": "Xerath de pétricite corrompu"
   }
  ]
 },
 {
  "id": "XinZhao",
  "name": "Xin Zhao",
  "title": "Sénéchal de Demacia",
  "partype": "Mana",
  "range": 175,
  "blurb": "Xin Zhao est un guerrier résolu qui sert fidèlement la dynastie régnante des Lightshield. Naguère condamné à se battre dans les arènes de combat de Noxus, il survécut à d'innombrables rencontres de gladiateurs. Mais après avoir été libéré par les forces...",
  "passive": {
   "name": "Détermination",
   "description": "Toutes les 3 attaques, Xin Zhao inflige des dégâts supplémentaires et récupère des PV.",
   "image": "XinZhaoReworkP.png"
  },
  "spells": [
   {
    "name": "Frappe des trois serres",
    "description": "Les 3 prochaines attaques de base de Xin Zhao infligeront plus de dégâts et la 3e attaque projettera la cible dans les airs.",
    "image": "XinZhaoQ.png"
   },
   {
    "name": "Vent et foudre",
    "description": "Xin Zhao donne un coup de taille devant lui avec sa lance, puis donne un coup d'estoc, ralentissant les ennemis affectés et les marquant comme défiés.",
    "image": "XinZhaoW.png"
   },
   {
    "name": "Charge audacieuse",
    "description": "Xin Zhao charge un ennemi, augmentant sa vitesse d'attaque, infligeant des dégâts à tous les ennemis dans la zone et les ralentissant brièvement. La portée de cette compétence est augmentée contre les ennemis défiés.",
    "image": "XinZhaoE.png"
   },
   {
    "name": "Garde circulaire",
    "description": "Xin Zhao défie passivement un ennemi qu'il a récemment blessé. Lorsque la compétence est activée, Xin Zhao inflige des dégâts aux ennemis proches en fonction de leurs PV actuels et repousse les cibles non défiées. Il est ensuite immunisé contre les dégâts infligés par les champions hors du cercle créé.",
    "image": "XinZhaoR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Xin Zhao commando"
   },
   {
    "num": 2,
    "name": "Xin Zhao impérial"
   },
   {
    "num": 3,
    "name": "Xin Zhao Viscero"
   },
   {
    "num": 4,
    "name": "Xin Zhao hussard ailé"
   },
   {
    "num": 5,
    "name": "Xin Zhao du royaume en guerre"
   },
   {
    "num": 6,
    "name": "Xin Zhao agent secret"
   },
   {
    "num": 13,
    "name": "Xin Zhao tueur de dragons"
   },
   {
    "num": 20,
    "name": "Xin Zhao défenseur cosmique"
   },
   {
    "num": 27,
    "name": "Xin Zhao maraudeur"
   },
   {
    "num": 36,
    "name": "Xin Zhao pyrotechnicien"
   },
   {
    "num": 47,
    "name": "Xin Zhao des Épreuves du crépuscule"
   },
   {
    "num": 53,
    "name": "T1 Xin Zhao"
   }
  ]
 },
 {
  "id": "Yasuo",
  "name": "Yasuo",
  "title": "Disgracié",
  "partype": "Impulsion",
  "range": 175,
  "blurb": "L'Ionien Yasuo est un épéiste agile et résolu, capable de déchaîner contre ses ennemis la puissance de l'air. Alors qu'il était encore un jeune homme fier, il fut accusé à tort d'avoir assassiné son maître. Incapable de prouver son innocence, il dut...",
  "passive": {
   "name": "Voie du vagabond",
   "description": "Les chances de coup critique de Yasuo sont augmentées. De plus, Yasuo génère un bouclier quand il se déplace. Le bouclier se déclenche quand un champion ou un monstre lui inflige des dégâts.",
   "image": "Yasuo_Passive.png"
  },
  "spells": [
   {
    "name": "Tempête d'acier",
    "description": "Donne un coup d'estoc, blessant tous les ennemis sur une ligne. À l'impact, octroie un effet Tempête menaçante pendant quelques secondes. Après avoir cumulé 2 effets, Tempête d'acier crée une tornade qui projette dans les airs. Tempête d'acier est considérée comme une attaque de base et est donc renforcée par les mêmes choses.",
    "image": "YasuoQ1Wrapper.png"
   },
   {
    "name": "Mur de vent",
    "description": "Crée un mur mobile qui bloque tous les projectiles ennemis pendant 4 sec.",
    "image": "YasuoW.png"
   },
   {
    "name": "Cercle tranchant",
    "description": "Yasuo se rue à travers l'ennemi ciblé, infligeant des dégâts magiques. Chaque utilisation augmente les dégâts de la ruée suivante jusqu'à un montant max. Ne peut pas être réutilisé sur le même ennemi pendant quelques secondes. Si Tempête d'acier est lancée pendant cette ruée, elle donne un coup circulaire.",
    "image": "YasuoE.png"
   },
   {
    "name": "Dernier soupir",
    "description": "Bondit sur un champion ennemi projeté dans les airs et lui inflige des dégâts physiques. En outre, tous les ennemis qui étaient projetés dans les airs dans la zone sont maintenus en l'air. Remplit totalement l'Impulsion mais réinitialise tous les effets cumulés de Tempête menaçante. Ensuite, pendant une durée modérée, les coups critiques de Yasuo ont une pénétration du bonus d'armure significativement augmentée.",
    "image": "YasuoR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Yasuo de l'Ouest"
   },
   {
    "num": 2,
    "name": "PROJET : Yasuo"
   },
   {
    "num": 3,
    "name": "Yasuo lune de sang"
   },
   {
    "num": 9,
    "name": "Yasuo héraut de la nuit"
   },
   {
    "num": 10,
    "name": "Yasuo de l'Odyssée"
   },
   {
    "num": 17,
    "name": "Yasuo boss de combat"
   },
   {
    "num": 18,
    "name": "True Damage Yasuo"
   },
   {
    "num": 35,
    "name": "True Damage Yasuo prestige"
   },
   {
    "num": 36,
    "name": "Yasuo fleur spirituelle"
   },
   {
    "num": 45,
    "name": "Yasuo loup de mer"
   },
   {
    "num": 54,
    "name": "Yasuo dragon de la vérité"
   },
   {
    "num": 55,
    "name": "Yasuo dragon des rêves"
   },
   {
    "num": 56,
    "name": "Yasuo guerrier d'encre"
   },
   {
    "num": 57,
    "name": "Yasuo guerrier d'encre prestige"
   },
   {
    "num": 68,
    "name": "Yasuo de la prédiction"
   },
   {
    "num": 77,
    "name": "Yasuo loup de combat"
   },
   {
    "num": 87,
    "name": "Yasuo héraut de la nuit genèse"
   },
   {
    "num": 88,
    "name": "Yasuo pétales de printemps"
   },
   {
    "num": 97,
    "name": "True Damage Know My Name Yasuo"
   }
  ]
 },
 {
  "id": "Yone",
  "name": "Yone",
  "title": "Inoublié",
  "partype": "Impulsion",
  "range": 175,
  "blurb": "Au cours de sa vie, Yone fut le demi-frère de Yasuo et un disciple renommé de l'école d'armes de son village. Mais après avoir été tué par son propre frère, il se retrouva hanté par une entité malveillante dans le royaume spirituel. Il dut la tuer avec...",
  "passive": {
   "name": "Voie du chasseur",
   "description": "Une attaque de Yone sur deux inflige des dégâts magiques. De plus, ses chances de coup critique sont augmentées.",
   "image": "YonePassive.png"
  },
  "spells": [
   {
    "name": "Acier mortel",
    "description": "Yone donne un coup d'estoc devant lui, blessant tous les ennemis sur une ligne. À l'impact, cela lui octroie un effet Tempête menaçante pendant quelques secondes. À 2 effets cumulés, Acier mortel permet à Yone de se ruer vers l'avant dans une rafale de vent qui projette les ennemis dans les airs.",
    "image": "YoneQ.png"
   },
   {
    "name": "Fendoir spirituel",
    "description": "Yone frappe devant lui en blessant tous les ennemis dans une zone conique. Yone obtient un bouclier dont les PV augmentent avec le nombre de champions touchés. Les délais de récupération et d'incantation de Fendoir spirituel sont réduits par la vitesse d'attaque.",
    "image": "YoneW.png"
   },
   {
    "name": "Libération spirituelle",
    "description": "L'esprit de Yone quitte son corps et gagne en vitesse de déplacement. Quand cette compétence prend fin, Yone est renvoyé de force dans son corps et une partie des dégâts qu'il a infligés sous forme d'esprit est répétée.",
    "image": "YoneE.png"
   },
   {
    "name": "Destin scellé",
    "description": "Yone se téléporte derrière le dernier champion sur une ligne en donnant un coup si puissant qu'il attire vers lui tous les ennemis touchés.",
    "image": "YoneR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Yone fleur spirituelle"
   },
   {
    "num": 10,
    "name": "Yone de l'Académie du combat"
   },
   {
    "num": 19,
    "name": "Yone héraut de l'aube"
   },
   {
    "num": 26,
    "name": "Yone du Chant de l'océan"
   },
   {
    "num": 35,
    "name": "Yone guerrier d'encre"
   },
   {
    "num": 45,
    "name": "HEARTSTEEL Yone"
   },
   {
    "num": 46,
    "name": "HEARTSTEEL Yone prestige"
   },
   {
    "num": 55,
    "name": "Yone de l'Ouest"
   },
   {
    "num": 58,
    "name": "Yone de l'Ouest pacificateur"
   },
   {
    "num": 65,
    "name": "Yone justice masquée"
   },
   {
    "num": 74,
    "name": "T1 Yone"
   },
   {
    "num": 77,
    "name": "HEARTSTEEL Live My Life Yone"
   }
  ]
 },
 {
  "id": "Yorick",
  "name": "Yorick",
  "title": "Berger des âmes",
  "partype": "Mana",
  "range": 175,
  "blurb": "Yorick est le dernier survivant d'un ordre religieux disparu depuis longtemps et son pouvoir sur les morts est à la fois une bénédiction et une malédiction. Prisonnier des Îles obscures, il n'a pour compagnons que les cadavres pourrissants et les...",
  "passive": {
   "name": "Berger des âmes",
   "description": "Horde maudite : Yorick peut invoquer des Goules de Brume pour attaquer les ennemis proches.",
   "image": "Yorick_P.png"
  },
  "spells": [
   {
    "name": "Derniers sacrements",
    "description": "La prochaine attaque de Yorick infligera des dégâts supplémentaires et le soignera. Si la cible est un champion, un grand monstre ou si elle meurt, cela crée une tombe.",
    "image": "YorickQ.png"
   },
   {
    "name": "Sombre cortège",
    "description": "Yorick invoque à l'endroit ciblé un mur destructible qui bloque les déplacements des ennemis.",
    "image": "YorickW.png"
   },
   {
    "name": "Brume endeuillée",
    "description": "Yorick lance un globe de Brume noire qui réduit l'armure, blesse, ralentit et marque les ennemis. Les unités invoquées gagnent de la vitesse de déplacement lorsqu'elles avancent vers les cibles marquées.",
    "image": "YorickE.png"
   },
   {
    "name": "Élégie des Îles",
    "description": "Yorick invoque la Vierge de la Brume. Les attaques de Yorick contre la cible de la Vierge infligent des dégâts supplémentaires. La Vierge transforme automatiquement les ennemis morts en Goules de Brume.",
    "image": "YorickR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Yorick ensevelisseur"
   },
   {
    "num": 2,
    "name": "Yorick Pentakill"
   },
   {
    "num": 3,
    "name": "Yorick à la pelle pure"
   },
   {
    "num": 4,
    "name": "Miaourick"
   },
   {
    "num": 12,
    "name": "Yorick résistant"
   },
   {
    "num": 21,
    "name": "Yorick Pentakill III : Lost Chapter"
   },
   {
    "num": 30,
    "name": "Yorick fleur spirituelle"
   },
   {
    "num": 40,
    "name": "Yorick du pulsar sombre"
   },
   {
    "num": 50,
    "name": "Yorick de l'Ouest"
   },
   {
    "num": 59,
    "name": "Père Yorick"
   }
  ]
 },
 {
  "id": "Yunara",
  "name": "Yunara",
  "title": "Foi inébranlable",
  "partype": "Mana",
  "range": 575,
  "blurb": "Par son dévouement inébranlable envers Ionia, Yunara a passé des siècles retirée dans le royaume spirituel pour perfectionner sa maîtrise des Aion Er'na, une relique légendaire du Kinkou. Malgré tous les sacrifices qu'elle a accomplis, Yunara a su...",
  "passive": {
   "name": "Serment aux Terres premières",
   "description": "Les coups critiques de Yunara infligent des dégâts magiques bonus.",
   "image": "Yunara_Passive.png"
  },
  "spells": [
   {
    "name": "Déchaînement spirituel",
    "description": "Yunara gagne de la vitesse d'attaque, des dégâts bonus à l'impact et ses attaques rebondissent sur les ennemis proches.",
    "image": "YunaraQ.png"
   },
   {
    "name": "Arc du jugement | Arc de la ruine",
    "description": "Yunara lance un grain de chapelet virevoltant qui inflige des dégâts et ralentit les ennemis. En transe, elle tire à la place un rayon qui inflige des dégâts et ralentit les ennemis.",
    "image": "YunaraW.png"
   },
   {
    "name": "Célérité des kanmei | Ombres ineffables",
    "description": "Yunara gagne de la vitesse de déplacement et devient fantomatique. Si elle est en état de transe, elle fait une ruée à la place.",
    "image": "YunaraE.png"
   },
   {
    "name": "Transe",
    "description": "Yunara entre dans une transe qui améliore ses compétences de base.",
    "image": "YunaraR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Yunara fleur spirituelle onsen"
   },
   {
    "num": 10,
    "name": "T1 Yunara"
   }
  ]
 },
 {
  "id": "Yuumi",
  "name": "Yuumi",
  "title": "Gardienne du Grimoire",
  "partype": "Mana",
  "range": 425,
  "blurb": "Originaire de Bandle, Yuumi est un familier magique dont la maîtresse, une enchanteresse yordle du nom de Norra, a mystérieusement disparu. Yuumi est désormais la gardienne du Grimoire des Seuils que possédait Norra, un livre permettant de franchir des...",
  "passive": {
   "name": "Chat-maraderie",
   "description": "Périodiquement, quand Yuumi frappe un champion avec une attaque ou une compétence, elle récupère des PV et soigne le prochain allié auquel elle s'attache. Lorsque Yuumi est attachée à un allié, elle génère un lien spécial avec lui. L'allié avec lequel son lien est le plus fort renforce les compétences de Yuumi quand elle est attachée à lui.",
   "image": "YuumiP2.png"
  },
  "spells": [
   {
    "name": "Tête chat-sseuse",
    "description": "Yuumi lance un projectile qui blesse et ralentit le premier ennemi touché. Si le projectile vole au moins 1.35 sec avant d'atteindre un ennemi, il inflige des dégâts supplémentaires et un ralentissement renforcé. Lorsque Yuumi est attachée à son meilleur ami, le ralentissement est toujours renforcé et elle octroie des dégâts à l'impact supplémentaires à son allié. Lorsque Yuumi est attachée à un allié, le projectile peut être brièvement dirigé avec votre curseur.",
    "image": "YuumiQ.png"
   },
   {
    "name": "Félin pour l'autre !",
    "description": "Yuumi se rue vers l'allié ciblé. Dans cet état, seules les tourelles peuvent la cibler. Lorsqu'elle est attachée à son meilleur ami, elle gagne de l'efficacité des soins et boucliers et elle octroie des soins à l'impact à son allié.",
    "image": "YuumiW.png"
   },
   {
    "name": "Zouuu !",
    "description": "Yuumi gagne un bouclier et augmente ses vitesses de déplacement et d'attaque. Si elle est attachée à un allié, seul cet allié bénéficie des effets de la compétence.",
    "image": "YuumiE.png"
   },
   {
    "name": "Chat-pitre final",
    "description": "Yuumi canalise cinq vagues qui blessent les ennemis et soignent les alliés. Pendant la canalisation, Yuumi peut se déplacer, s'attacher aux champions alliés et lancer Zouuu ! Lorsque Yuumi est attachée à son meilleur ami, cette compétence suit aussi le curseur de la souris.",
    "image": "YuumiR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Proviseur Yuumi de l'Académie"
   },
   {
    "num": 11,
    "name": "Yuumi cœur-de-cible"
   },
   {
    "num": 19,
    "name": "Yuumi abeille"
   },
   {
    "num": 28,
    "name": "Yuumi sorcière"
   },
   {
    "num": 37,
    "name": "EDG Yuumi"
   },
   {
    "num": 39,
    "name": "Shiba Yuumi"
   },
   {
    "num": 49,
    "name": "Yuumi cyber-chat"
   },
   {
    "num": 50,
    "name": "Yuumi cyber-chat prestige"
   },
   {
    "num": 61,
    "name": "Yuumi héraut de la nuit"
   },
   {
    "num": 70,
    "name": "Yuumi pyrotechnicienne"
   }
  ]
 },
 {
  "id": "Zaahen",
  "name": "Zaahen",
  "title": "Incorruptible",
  "partype": "Mana",
  "range": 175,
  "blurb": "Dieu déchu maniant à la fois le divin et l'impie, Zaahen traque ses frères et sœurs Darkin tout en résistant à la corruption qui menace de le consumer. Autrefois scellé volontairement dans son glaive pour ne pas succomber à la folie, il est désormais...",
  "passive": {
   "name": "Guerrier immortel",
   "description": "Les attaques et compétences de Zaahen qui touchent un champion ennemi lui octroient des effets de Détermination. Chaque effet lui octroie des dégâts d'attaque bonus. Au maximum d'effets cumulés, Zaahen gagne des dégâts d'attaque et peut revenir à la vie.",
   "image": "ZaahenP.png"
  },
  "spells": [
   {
    "name": "Glaive des Darkin",
    "description": "Lors de sa prochaine attaque, Zaahen taillade deux fois sa cible, infligeant des dégâts bonus et récupérant des PV. Zaahen peut relancer cette compétence pour que sa prochaine attaque inflige des dégâts bonus et projette sa cible dans les airs.",
    "image": "ZaahenQ.png"
   },
   {
    "name": "Retour redoutable",
    "description": "Zaahen donne un coup d'estoc dans une direction, infligeant des dégâts aux ennemis touchés et les attirant vers lui.",
    "image": "ZaahenW.png"
   },
   {
    "name": "Incursion dorée",
    "description": "Zaahen se rue dans une direction et lance une taillade autour de lui.",
    "image": "ZaahenE.png"
   },
   {
    "name": "Libération inexorable",
    "description": "Zaahen s'élève dans les airs, puis redescend en piqué, infligeant des dégâts aux ennemis et se soignant d'une partie des dégâts infligés.",
    "image": "ZaahenR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Zaahen du Voyage immortel"
   }
  ]
 },
 {
  "id": "Zac",
  "name": "Zac",
  "title": "Arme secrète",
  "partype": "Aucune",
  "range": 175,
  "blurb": "Zac est le produit d'une fuite toxique qui, dégoulinant par une veine techno-chimique, se transforma en bassin dans une profonde caverne du Puisard de Zaun. En dépit de ses humbles origines, Zac a évolué pour passer du stade de dépôt primordial à celui...",
  "passive": {
   "name": "Division cellulaire",
   "description": "À chaque fois que Zac frappe un ennemi avec une compétence, il perd un bout de lui-même qu'il peut absorber pour récupérer des PV. S'il subit des dégâts mortels, Zac se divise en 4 blobs qui tentent de se recombiner. S'il reste des blobs, Zac revient à la vie avec un nombre de PV qui dépend des PV des blobs survivants. Chaque blob a un pourcentage des PV max, de l'armure et de la résistance magique de Zac. Cette compétence a un délai de récupération de 5 minutes.",
   "image": "ZacPassive.png"
  },
  "spells": [
   {
    "name": "Étirements",
    "description": "Zac étend un bras et attrape un ennemi. S'il attaque ensuite un ennemi différent, il envoie les deux cibles l'une contre l'autre.",
    "image": "ZacQ.png"
   },
   {
    "name": "Matière instable",
    "description": "Zac explose en direction des ennemis proches, leur infligeant des dégâts magiques équivalents à un pourcentage de leurs PV max.",
    "image": "ZacW.png"
   },
   {
    "name": "Fronde",
    "description": "Zac fixe ses bras au sol et prend de l'élan pour se projeter vers l'avant.",
    "image": "ZacE.png"
   },
   {
    "name": "Boing !",
    "description": "Zac rebondit quatre fois, projetant en l'air les ennemis touchés et les ralentissant.",
    "image": "ZacR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Zac arme spéciale"
   },
   {
    "num": 2,
    "name": "Zaquatique"
   },
   {
    "num": 6,
    "name": "SKT T1 Zac"
   },
   {
    "num": 7,
    "name": "Proto Zac"
   },
   {
    "num": 14,
    "name": "Zac empyréen"
   },
   {
    "num": 24,
    "name": "Zac nachos"
   },
   {
    "num": 33,
    "name": "Zac astro-groove"
   }
  ]
 },
 {
  "id": "Zed",
  "name": "Zed",
  "title": "Maître des ombres",
  "partype": "Énergie",
  "range": 125,
  "blurb": "L'impitoyable Zed est le maître de l'Ordre de l'ombre, une organisation qu'il a créée dans l'intention de militariser la tradition des arts martiaux d'Ionia et de chasser enfin les envahisseurs noxiens. Pendant la guerre, le désespoir le conduisit à...",
  "passive": {
   "name": "Mépris des faibles",
   "description": "Les attaques de base de Zed infligent des dégâts magiques supplémentaires aux cibles dont les PV sont faibles. Cet effet ne peut se déclencher sur un même champion ennemi qu'une fois toutes les quelques secondes.",
   "image": "ZedP.png"
  },
  "spells": [
   {
    "name": "Shuriken-rasoir",
    "description": "Zed et ses ombres lancent leurs shurikens. Chaque shuriken blesse tous les ennemis touchés.",
    "image": "ZedQ.png"
   },
   {
    "name": "Ombre vivante",
    "description": "Passive : Zed regagne de l'énergie quand ses ombres et lui frappent un ennemi avec la même compétence. L'énergie ne peut être récupérée qu'une fois par utilisation d'une compétence. Active : l'ombre de Zed fonce vers l'avant et reste sur place pendant quelques secondes. Réactiver Ombre vivante permet à Zed de changer de position avec cette ombre.",
    "image": "ZedW.png"
   },
   {
    "name": "Taillade des ombres",
    "description": "Zed et ses ombres donnent un coup de taille et blessent les ennemis proches. Les ennemis touchés par la taillade d'une ombre sont ralentis.",
    "image": "ZedE.png"
   },
   {
    "name": "Marque de la mort",
    "description": "Zed devient impossible à cibler et fonce sur un champion ennemi pour le marquer. Au bout de 3 sec, la marque explose, infligeant de nouveau un pourcentage de tous les dégâts infligés par Zed pendant la durée de la marque.",
    "image": "ZedR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Zed électrolame"
   },
   {
    "num": 2,
    "name": "SKT T1 Zed"
   },
   {
    "num": 3,
    "name": "PROJET : Zed"
   },
   {
    "num": 10,
    "name": "Zed des Worlds 2016"
   },
   {
    "num": 11,
    "name": "Zed thanatophore"
   },
   {
    "num": 13,
    "name": "Zed fléau galactique"
   },
   {
    "num": 15,
    "name": "Zed psychoguerrier"
   },
   {
    "num": 30,
    "name": "PROJET : Zed prestige"
   },
   {
    "num": 31,
    "name": "Zed séducteur"
   },
   {
    "num": 38,
    "name": "Zed empyréen"
   },
   {
    "num": 49,
    "name": "Zed du Voyage immortel"
   },
   {
    "num": 58,
    "name": "Zed lune de sang"
   },
   {
    "num": 68,
    "name": "Zed fléau galactique quantique"
   },
   {
    "num": 69,
    "name": "Zed fleur spirituelle prestige"
   }
  ]
 },
 {
  "id": "Zeri",
  "name": "Zeri",
  "title": "Étincelle de Zaun",
  "partype": "Mana",
  "range": 550,
  "blurb": "Zeri est une jeune femme vive et téméraire originaire des quartiers défavorisés de Zaun. Elle canalise son électricité intérieure afin de la charger dans un fusil conçu spécialement pour elle. Son pouvoir magique est le reflet de ses émotions, et ses...",
  "passive": {
   "name": "Batterie vivante",
   "description": "Les attaques de Zeri infligent des dégâts magiques et sont traitées comme des compétences. Se déplacer et lancer Rafale stocke de l'énergie dans le Paquetage ionique de Zeri. Lorsqu'elle est chargée à bloc, sa prochaine attaque inflige des dégâts supplémentaires.",
   "image": "ZeriP.png"
  },
  "spells": [
   {
    "name": "Rafale",
    "description": "Rafale tire 7 balles qui infligent les dégâts d'attaque de Zeri au premier ennemi touché. Cette compétence est traitée comme une attaque.",
    "image": "ZeriQ.png"
   },
   {
    "name": "Laser électrocuteur",
    "description": "Zeri lance une impulsion électrique qui ralentit et blesse le premier ennemi touché. Si l'impulsion touche un mur, elle se transforme en laser à longue portée.",
    "image": "ZeriW.png"
   },
   {
    "name": "Charge ionique",
    "description": "Zeri effectue une courte ruée et renforce Rafale, qui devient perforante. Elle bondit par-dessus tous les obstacles qu'elle touche.",
    "image": "ZeriE.png"
   },
   {
    "name": "Éruption électrique",
    "description": "Zeri provoque une nova d'électricité et se surcharge : elle inflige plus de dégâts et gagne un bonus cumulable en vitesse d'attaque qui s'actualise et augmente à chaque fois qu'elle touche un champion ennemi. Lorsque Zeri est surchargée, Rafale devient un triple tir plus rapide qui crée une chaîne d'éclairs entre les ennemis.",
    "image": "ZeriR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Zeri rose fanée"
   },
   {
    "num": 10,
    "name": "Zeri du Chant de l'océan"
   },
   {
    "num": 19,
    "name": "Zeri du Voyage immortel"
   },
   {
    "num": 28,
    "name": "Zeri Nuit d'effroi"
   },
   {
    "num": 29,
    "name": "Zeri Nuit d'effroi prestige"
   },
   {
    "num": 40,
    "name": "Zeri merveille hivernale"
   }
  ]
 },
 {
  "id": "Ziggs",
  "name": "Ziggs",
  "title": "Expert des Hexplosifs",
  "partype": "Mana",
  "range": 550,
  "blurb": "Amoureux des grosses bombes et des mèches courtes, le yordle Ziggs est une force de la nature explosive. Assistant d'un inventeur de Piltover, il finit par se lasser de sa vie routinière et devint l'ami d'une jeune fille imprévisible et portée sur les...",
  "passive": {
   "name": "Mèche courte",
   "description": "Périodiquement, la prochaine attaque de base de Ziggs inflige des dégâts magiques supplémentaires. Ce délai est réduit quand Ziggs utilise une compétence.",
   "image": "ZiggsPassiveReady.png"
  },
  "spells": [
   {
    "name": "Bombe rebondissante",
    "description": "Ziggs lance une bombe rebondissante qui inflige des dégâts magiques.",
    "image": "ZiggsQ.png"
   },
   {
    "name": "Charge explosive",
    "description": "Ziggs jette une charge explosive qui explose après un délai, ou quand vous réactivez cette compétence. L'explosion inflige des dégâts magiques aux ennemis et les repousse. Ziggs aussi est repoussé mais il ne subit aucun dégât. Ziggs peut utiliser cette charge pour hexploser les tourelles ennemies vulnérables.",
    "image": "ZiggsW.png"
   },
   {
    "name": "Mines Hexplosives",
    "description": "Ziggs disperse des mines de proximité qui explosent au contact des ennemis, leur infligeant des dégâts magiques et les ralentissant. Quand un ennemi déclenche une mine, les mines supplémentaires lui infligent des dégâts réduits.",
    "image": "ZiggsE.png"
   },
   {
    "name": "Méga bombe infernale",
    "description": "Ziggs déploie sa création ultime, la Méga bombe infernale, et la lance de très loin. Les ennemis dans la zone d'impact principale subissent plus de dégâts que les ennemis plus éloignés.",
    "image": "ZiggsR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Ziggs savant fou"
   },
   {
    "num": 2,
    "name": "Commandant Ziggs"
   },
   {
    "num": 3,
    "name": "Ziggs bombe à eau"
   },
   {
    "num": 4,
    "name": "Ziggs des neiges"
   },
   {
    "num": 5,
    "name": "Ziggs maître arcaniste"
   },
   {
    "num": 6,
    "name": "Ziggs boss de combat"
   },
   {
    "num": 7,
    "name": "Ziggs de l'Odyssée"
   },
   {
    "num": 14,
    "name": "Ziggs folie sucrée"
   },
   {
    "num": 23,
    "name": "Ziggs Hextech"
   },
   {
    "num": 24,
    "name": "Ziggs abeille"
   },
   {
    "num": 33,
    "name": "Ziggs La Ilusión"
   },
   {
    "num": 43,
    "name": "Ziggs pyrotechnicien"
   }
  ]
 },
 {
  "id": "Zilean",
  "name": "Zilean",
  "title": "Gardien du Temps",
  "partype": "Mana",
  "range": 550,
  "blurb": "Naguère puissant mage d'Icathia, Zilean devint obsédé par le passage du temps après avoir assisté à la destruction de sa terre natale par le Néant. Refusant de perdre une minute à pleurer sur les décombres, il fit appel à une antique force magique...",
  "passive": {
   "name": "Temps dans une bouteille",
   "description": "Zilean stocke du temps sous forme d'expérience et peut l'offrir à ses alliés. Quand il a suffisamment d'expérience pour augmenter le niveau d'un allié, il peut la lui offrir en lui cliquant dessus avec le bouton droit. Zilean reçoit autant d'expérience qu'il en donne.",
   "image": "Zilean_Passive.png"
  },
  "spells": [
   {
    "name": "Bombe à retardement",
    "description": "Lance une bombe dans une zone. La bombe se colle sur une unité qui s'en approche (en priorité les champions) et explose après 3 secondes, infligeant des dégâts de zone. Si une Bombe à retardement explose prématurément à cause d'une autre Bombe à retardement, les ennemis sont également étourdis.",
    "image": "ZileanQ.png"
   },
   {
    "name": "Retour rapide",
    "description": "Zilean se prépare à de futures confrontations, réduisant le délai de récupération de ses autres compétences.",
    "image": "ZileanW.png"
   },
   {
    "name": "Distorsion temporelle",
    "description": "Zilean distord le temps autour d'une unité, réduisant la vitesse de déplacement d'un ennemi ou augmentant celle d'un allié pendant un court moment.",
    "image": "TimeWarp.png"
   },
   {
    "name": "Retour temporel",
    "description": "Zilean place une rune temporelle sur un champion allié, le renvoyant dans le passé s'il subit des dégâts mortels.",
    "image": "ChronoShift.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Vieux saint Zilean"
   },
   {
    "num": 2,
    "name": "Zilean groovy"
   },
   {
    "num": 3,
    "name": "Zilean du désert de Shurima"
   },
   {
    "num": 4,
    "name": "Zilean voyageur du temps"
   },
   {
    "num": 5,
    "name": "Zilean lune de sang"
   },
   {
    "num": 6,
    "name": "Zilean folie sucrée"
   },
   {
    "num": 14,
    "name": "Zilean élu de l'hiver"
   },
   {
    "num": 24,
    "name": "Zilean des arcanes"
   }
  ]
 },
 {
  "id": "Zoe",
  "name": "Zoé",
  "title": "Manifestation du Crépuscule",
  "partype": "Mana",
  "range": 550,
  "blurb": "Incarnation de l'espièglerie, de l'imagination et de l'inconstance, Zoé est une messagère cosmique de Targon, annonciatrice des grands événements qui chamboulent les mondes. Sa simple présence distord les règles mathématiques qui gouvernent dans l'ombre...",
  "passive": {
   "name": "Plus d'étincelles !",
   "description": "Après avoir lancé une compétence, la prochaine attaque de base de Zoé inflige des dégâts magiques supplémentaires.",
   "image": "Zoe_P.png"
  },
  "spells": [
   {
    "name": "Astro-pong !",
    "description": "Zoé lance un projectile qu'elle peut rediriger en vol. Les dégâts augmentent avec la distance parcourue en ligne droite.",
    "image": "ZoeQ.png"
   },
   {
    "name": "Voleuse de sorts",
    "description": "Zoé peut ramasser les vestiges des sorts d'invocateur et des propriétés actives d'objets utilisés par les ennemis, puis les utiliser elle-même. Quand Zoé utilise un sort d'invocateur, elle tire aussi trois projectiles sur l'ennemi le plus proche.",
    "image": "ZoeW.png"
   },
   {
    "name": "Bulle soporifique",
    "description": "La cible devient somnolente, puis s'endort. Tant que la cible dort, sa résistance magique est réduite. Les dégâts qui réveillent la cible sont doublés, jusqu'à un montant max.",
    "image": "ZoeE.png"
   },
   {
    "name": "Bond dimensionnel",
    "description": "Téléporte Zoé à un endroit proche pendant 1 sec, avant de la faire revenir à son point de départ.",
    "image": "ZoeR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Zoé cyberpop"
   },
   {
    "num": 2,
    "name": "Zoé du petit bain"
   },
   {
    "num": 9,
    "name": "Zoé gardienne des étoiles"
   },
   {
    "num": 18,
    "name": "Zoé arcaniste"
   },
   {
    "num": 19,
    "name": "Zoé arcaniste prestige"
   },
   {
    "num": 20,
    "name": "EDG Zoé"
   },
   {
    "num": 22,
    "name": "Zoé élue de l'hiver"
   },
   {
    "num": 33,
    "name": "Zoé du pulsar sombre"
   },
   {
    "num": 43,
    "name": "Zoé manifestation éternelle prestige"
   },
   {
    "num": 45,
    "name": "Zoé Café Chouchous"
   }
  ]
 },
 {
  "id": "Zyra",
  "name": "Zyra",
  "title": "Dame aux ronces",
  "partype": "Mana",
  "range": 575,
  "blurb": "Née au cours d'une ancienne catastrophe magique, Zyra est la colère de la nature incarnée : mélange de plante et d'humain, faisant émerger de nouvelles pousses à chaque pas. Elle considère les nombreux mortels de Valoran comme de simples proies pour sa...",
  "passive": {
   "name": "Jardin de ronces",
   "description": "Des graines apparaissent régulièrement autour de Zyra, de plus en plus souvent au fur et à mesure qu'elle gagne des niveaux. Zyra peut lancer Épines funestes ou Racines fixatrices près des graines pour faire pousser des plantes qui combattront pour elle.",
   "image": "ZyraP.png"
  },
  "spells": [
   {
    "name": "Épines funestes",
    "description": "Des ronces se répandent dans le sol et provoquent une explosion d'épines, infligeant des dégâts magiques aux ennemis dans la zone. Si le sort est lancé près d'une graine, Épines funestes fait pousser une Cracheuse de ronces qui tire sur les ennemis de loin.",
    "image": "ZyraQ.png"
   },
   {
    "name": "Croissance incontrôlée",
    "description": "Zyra plante une graine qui dure jusqu'à 60 sec. Lancer Épines funestes ou Racines fixatrices près des graines les change en plantes qui combattront pour Zyra. Zyra peut stocker plusieurs graines. Tuer des ennemis réduit le délai de rechargement de Croissance incontrôlée.",
    "image": "ZyraW.png"
   },
   {
    "name": "Racines fixatrices",
    "description": "Zyra lance des racines à travers le sol pour capturer sa cible, infligeant des dégâts et immobilisant les ennemis qu'elles touchent. Si le sort est lancé près d'une graine, Racines fixatrices fait pousser une Plante flagellante dont les attaques à courte portée réduisent la vitesse de déplacement des ennemis.",
    "image": "ZyraE.png"
   },
   {
    "name": "Ronces étrangleuses",
    "description": "Zyra invoque des ronces malfaisantes dans la zone ciblée, infligeant des dégâts aux ennemis en s'étendant avant de les projeter en l'air. Les plantes dans les ronces deviennent enragées.",
    "image": "ZyraR.png"
   }
  ],
  "skins": [
   {
    "num": 0,
    "name": "Classique"
   },
   {
    "num": 1,
    "name": "Zyra magmatique"
   },
   {
    "num": 2,
    "name": "Zyra hantée"
   },
   {
    "num": 3,
    "name": "SKT T1 Zyra"
   },
   {
    "num": 4,
    "name": "Zyra sorcière draconique"
   },
   {
    "num": 5,
    "name": "Zyra de l'assemblée"
   },
   {
    "num": 6,
    "name": "Zyra de l'assemblée prestige"
   },
   {
    "num": 7,
    "name": "Zyra rose de cristal"
   },
   {
    "num": 16,
    "name": "Zyra cauchemar criminel"
   },
   {
    "num": 36,
    "name": "Zyra mythificatrice"
   },
   {
    "num": 46,
    "name": "Zyra ville démoniaque"
   },
   {
    "num": 55,
    "name": "Zyra lune de sang"
   },
   {
    "num": 64,
    "name": "Zyra fleur spirituelle"
   }
  ]
 }
];
